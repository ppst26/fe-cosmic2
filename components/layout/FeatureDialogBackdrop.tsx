"use client";

import React from "react";
import { loadLobbyContent, type LobbyContent } from "@/lib/api/lobby";
import { LobbyShell } from "./LobbyShell";

/** A direct URL has no previous page to keep behind the dialog. */
export default function FeatureDialogBackdrop() {
  const [content, setContent] = React.useState<LobbyContent | null>(null);
  React.useEffect(() => {
    let active = true;
    void loadLobbyContent().then((data) => {
      if (active) setContent(data);
    }).catch(() => {
      // The background is optional. A lobby outage must not block the dialog.
    });
    return () => { active = false; };
  }, []);

  return (
    <div inert aria-hidden="true" className="fixed inset-0 overflow-hidden page">
      {content && <LobbyShell content={content} backdrop>{null}</LobbyShell>}
    </div>
  );
}
