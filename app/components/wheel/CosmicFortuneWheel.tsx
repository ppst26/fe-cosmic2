"use client";

import React, { useId } from "react";
import type { WheelSegment } from "@/app/types/reward";
import type { WheelTheme } from "@/app/types/wheelTheme";
import {
  resolveWheelTheme,
  safeCssColor,
  safeImageUrl,
  segmentFill,
  wheelThemeCssVars,
} from "@/lib/domain/wheelTheme";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/I18nProvider";

interface CosmicFortuneWheelProps {
  segments: WheelSegment[];
  rotationDeg: number;
  spinning: boolean;
  onCenterClick?: () => void;
  centerDisabled?: boolean;
  /** ธีมจาก API (GET /api/wheel -> theme) — ไม่ส่ง = ดีไซน์เริ่มต้น */
  theme?: WheelTheme;
}

function roundSvgCoord(value: number) {
  return Math.round(value * 1000) / 1000;
}

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return {
    x: roundSvgCoord(cx + r * Math.cos(rad)),
    y: roundSvgCoord(cy + r * Math.sin(rad)),
  };
}

function wedgePath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const start = polar(cx, cy, r, startDeg);
  const end = polar(cx, cy, r, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${large} 1 ${end.x} ${end.y} Z`;
}

export function CosmicFortuneWheel({
  segments,
  rotationDeg,
  spinning,
  onCenterClick,
  centerDisabled,
  theme,
}: CosmicFortuneWheelProps) {
  const tr = useT("rewards");
  const uid = useId().replace(/:/g, "");
  const hubGradId = `wheelHub-${uid}`;
  const cx = 200;
  const cy = 200;
  const r = 168;

  const th = resolveWheelTheme(theme);
  const slices = segments.slice(0, 16);
  const segmentDeg = 360 / Math.max(slices.length, 1);
  const hasIcons = slices.some((segment) => safeImageUrl(segment.iconUrl));

  return (
    <div
      className={cn(
        "lucky-wheel__stage",
        th.lightAnimation !== "none" && `lucky-wheel__stage--lights-${th.lightAnimation}`,
        spinning && th.fastLightsWhileSpinning && "lucky-wheel__stage--lights-fast",
      )}
      style={wheelThemeCssVars(theme)}
    >
      {th.pointerImageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- remote image from API
        <img src={th.pointerImageUrl} alt="" className="lucky-wheel__pointer-img" draggable={false} />
      ) : (
        <div className="lucky-wheel__pointer" aria-hidden="true" />
      )}
      <div
        className="lucky-wheel__disc"
        style={{
          transform: `rotate(${rotationDeg}deg)`,
          transition: spinning
            ? `transform ${th.spinDurationMs}ms cubic-bezier(0.12, 0.85, 0.18, 1)`
            : "none",
        }}
      >
        <svg viewBox="0 0 400 400" className="lucky-wheel__svg" aria-hidden="true">
          <defs>
            <radialGradient id={hubGradId} cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="var(--surface-selected)" />
              <stop offset="100%" stopColor="var(--surface-mid)" />
            </radialGradient>
          </defs>

          <circle cx={cx} cy={cy} r={r + 10} className="lucky-wheel__rim-band" strokeWidth={14} fill="none" />

          <circle
            cx={cx}
            cy={cy}
            r={r + 12}
            fill="none"
            className="lucky-wheel__rim"
            strokeWidth={th.rimWidth}
          />

          {Array.from({ length: th.lightCount }).map((_, i) => {
            const dot = polar(cx, cy, r + 10, (360 / th.lightCount) * i);
            return (
              <circle
                key={`dot-${i}`}
                cx={dot.x}
                cy={dot.y}
                r={th.lightSize}
                className={cn("lucky-wheel__rim-dot", i % 2 === 1 && "lucky-wheel__rim-dot--odd")}
                style={
                  th.lightAnimation === "chase"
                    ? ({ "--wheel-light-index": i, "--wheel-light-count": th.lightCount } as React.CSSProperties)
                    : undefined
                }
              />
            );
          })}

          {slices.map((segment, index) => {
            const start = index * segmentDeg;
            const end = start + segmentDeg;
            const mid = start + segmentDeg / 2;
            const iconUrl = safeImageUrl(segment.iconUrl);
            const labelPos = polar(cx, cy, r * (hasIcons ? 0.56 : 0.64), mid);
            const iconPos = polar(cx, cy, r * 0.8, mid);
            const fill = segmentFill(index, segment, th.segmentColors);
            const labelColor = safeCssColor(segment.labelColor);

            return (
              <g key={segment.id}>
                <path
                  d={wedgePath(cx, cy, r, start, end)}
                  className={cn(
                    "lucky-wheel__slice",
                    !fill && (index % 2 === 0 ? "lucky-wheel__slice--a" : "lucky-wheel__slice--b"),
                  )}
                  style={{
                    ...(fill ? { fill } : null),
                    ...(th.segmentBorderWidth !== undefined ? { strokeWidth: th.segmentBorderWidth } : null),
                  }}
                />
                {iconUrl ? (
                  <image
                    href={iconUrl}
                    x={iconPos.x - th.iconSize / 2}
                    y={iconPos.y - th.iconSize / 2}
                    width={th.iconSize}
                    height={th.iconSize}
                    preserveAspectRatio="xMidYMid meet"
                    transform={`rotate(${roundSvgCoord(mid)} ${iconPos.x} ${iconPos.y})`}
                    className="lucky-wheel__slice-icon"
                  />
                ) : null}
                <g transform={`translate(${labelPos.x} ${labelPos.y}) rotate(${roundSvgCoord(mid)})`}>
                  <text
                    y={4}
                    textAnchor="middle"
                    className="lucky-wheel__slice-label"
                    style={{
                      ...(labelColor ? { fill: labelColor } : null),
                      ...(th.labelSize ? { fontSize: th.labelSize } : null),
                    }}
                  >
                    {segment.label}
                  </text>
                </g>
              </g>
            );
          })}

          <circle cx={cx} cy={cy} r={36} fill={`url(#${hubGradId})`} className="lucky-wheel__hub-ring" />
        </svg>
      </div>

      {th.frameImageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- remote image from API
        <img src={th.frameImageUrl} alt="" className="lucky-wheel__frame-img" draggable={false} />
      ) : null}

      <button
        type="button"
        className="lucky-wheel__hub-btn"
        disabled={centerDisabled || spinning}
        onClick={onCenterClick}
        aria-label={tr("wheel.spinAria")}
        style={/[^\x20-\x7e]/.test(th.hubLabel) ? { letterSpacing: 0 } : undefined}
      >
        {th.hubLogoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- remote image from API
          <img src={th.hubLogoUrl} alt="" className="lucky-wheel__hub-logo" draggable={false} />
        ) : (
          th.hubLabel
        )}
      </button>
    </div>
  );
}
