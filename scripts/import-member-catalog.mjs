// Local, manual import of public category data. No staging credentials or network calls.
import { createServer } from "node:http";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const file = new URL("../lib/api/memberCatalog.json", import.meta.url);
const catalog = existsSync(file) ? JSON.parse(readFileSync(file,"utf8")) : {};
const origin = "http://127.0.0.1:3293";
const form = '<meta charset=utf-8><form method=post><label>Catalog JSON<textarea name="rows"></textarea></label><button>Import</button></form><form method=post><button name="finish" value="1">Finish</button></form>';
const server = createServer(async (req,res) => {
  res.setHeader("Content-Type","text/html; charset=utf-8");
  res.setHeader("Content-Security-Policy","default-src 'none'; form-action 'self'; frame-ancestors 'none'");
  if(req.headers.host !== "127.0.0.1:3293" || req.url !== "/") return res.writeHead(404).end();
  if(req.method === "GET") return res.end(form);
  if(req.method !== "POST" || req.headers.origin !== origin || !(Number(req.headers["content-length"]) <= 6000000)) return res.writeHead(403).end();
  try {
    let body="";
    req.setEncoding("utf8");
    for await (const chunk of req) {
      body+=chunk;
      if(body.length>6000000) throw Error("size");
    }
    const fields = new URLSearchParams(body);
    if(fields.get("finish")==="1") {
      res.end("Finished");
      server.close();
      return;
    }
    const input=JSON.parse(fields.get("rows"));
    const next={...catalog};
    for(const [path, rows] of Object.entries(input)){
      if(!/^\/(slots|casino|sport|cards|fishing)\/[a-z0-9_-]+$/.test(path) || !Array.isArray(rows) || rows.length>5000) throw Error("path");
      if(rows.some(row=>!Array.isArray(row)||row.length!==4||row.some(field=>typeof field!=="string"||!field.trim()||field.length>300||/[\x00-\x1f]/.test(field)))) throw Error("row");
      next[path]=rows;
    }
    writeFileSync(file, JSON.stringify(Object.fromEntries(Object.entries(next).sort()), null, 1)+"\n");
    Object.assign(catalog,next);
    res.end(form+"Saved "+Object.keys(catalog).length+" providers, "+Object.values(catalog).flat().length+" games");
  } catch {res.writeHead(400).end(form+"Invalid catalog");}
});
server.listen(3293,"127.0.0.1",()=>console.log(origin));
setTimeout(()=>server.close(), 45*60000).unref();
