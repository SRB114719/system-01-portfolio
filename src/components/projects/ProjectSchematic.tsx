type ProjectSchematicProps = {
  slug: string;
  activeStageIndex?: number;
  compact?: boolean;
};

export function ProjectSchematic({
  slug,
  activeStageIndex,
  compact = false,
}: ProjectSchematicProps) {
  const heightClass = compact ? "h-24" : "h-32 sm:h-40";

  if (slug === "checkoutguard") {
    const nodes = [
      { x: 18, label: "CART", idx: 0 },
      { x: 102, label: "API", idx: 1 },
      { x: 186, label: "E2E", idx: 2 },
    ];
    const gateActive = activeStageIndex === 3;

    return (
      <div aria-hidden="true" className="overflow-hidden">
        <svg
          viewBox="0 0 320 96"
          fill="none"
          className={`${heightClass} w-full`}
          role="img"
        >
          <line
            x1="12"
            y1="48"
            x2="308"
            y2="48"
            stroke="var(--border-subtle)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Highlighted pipeline links up to active stage */}
          {[
            { x1: 66, x2: 102, stage: 1 },
            { x1: 150, x2: 186, stage: 2 },
            { x1: 234, x2: 270, stage: 3 },
          ].map((seg) => {
            const lit =
              activeStageIndex === undefined || activeStageIndex >= seg.stage;
            return (
              <line
                key={seg.stage}
                x1={seg.x1}
                y1="48"
                x2={seg.x2}
                y2="48"
                stroke={lit ? "var(--accent-primary)" : "var(--border-subtle)"}
                strokeWidth={lit ? "1.4" : "1"}
              />
            );
          })}

          {nodes.map((node) => {
            const isSelected = activeStageIndex === node.idx;
            return (
              <g key={node.label}>
                <rect
                  x={node.x}
                  y="30"
                  width="48"
                  height="36"
                  stroke={
                    isSelected
                      ? "var(--accent-primary)"
                      : "var(--border-subtle)"
                  }
                  fill={isSelected ? "var(--bg-elevated)" : "var(--bg-surface)"}
                  strokeWidth={isSelected ? "1.6" : "1"}
                />
                <circle
                  cx={node.x + 24}
                  cy="41"
                  r={isSelected ? "3.2" : "2.4"}
                  fill={
                    isSelected
                      ? "var(--accent-primary)"
                      : "var(--accent-secondary)"
                  }
                />
                <text
                  x={node.x + 24}
                  y="58"
                  textAnchor="middle"
                  fill={
                    isSelected ? "var(--accent-primary)" : "var(--text-muted)"
                  }
                  fontSize="7"
                  fontFamily="monospace"
                  letterSpacing="1"
                >
                  {node.label}
                </text>
              </g>
            );
          })}

          {/* Release Gate Diamond */}
          <polygon
            points="286,32 302,48 286,64 270,48"
            stroke={
              gateActive || activeStageIndex === undefined
                ? "var(--accent-primary)"
                : "var(--border-subtle)"
            }
            fill={gateActive ? "var(--bg-elevated)" : "var(--bg-surface)"}
            strokeWidth={gateActive ? "1.6" : "1.1"}
          />
          <circle
            cx="286"
            cy="48"
            r={gateActive ? "3.2" : "2.4"}
            fill="var(--accent-primary)"
          />
          <text
            x="286"
            y="82"
            textAnchor="middle"
            fill={
              gateActive ? "var(--accent-primary)" : "var(--accent-secondary)"
            }
            fontSize="7"
            fontFamily="monospace"
            letterSpacing="1"
          >
            GATE_OK
          </text>
        </svg>
      </div>
    );
  }

  if (slug === "dzap-forensics") {
    return (
      <div aria-hidden="true" className="overflow-hidden">
        <svg
          viewBox="0 0 320 96"
          fill="none"
          className={`${heightClass} w-full`}
          role="img"
        >
          {[0, 1, 2, 3, 4, 5].map((col) =>
            [0, 1, 2].map((row) => {
              const isScanHighlight = activeStageIndex === 0 && col < 2;
              const isRecoverHighlight =
                activeStageIndex === 1 && col >= 2 && col < 4;
              const isWipeHighlight = activeStageIndex === 2 && col >= 4;
              const active =
                isScanHighlight ||
                isRecoverHighlight ||
                isWipeHighlight ||
                (activeStageIndex === undefined && (col + row) % 3 === 0);
              const purged = col >= 4;

              return (
                <rect
                  key={`${col}-${row}`}
                  x={24 + col * 28}
                  y={18 + row * 22}
                  width="20"
                  height="14"
                  stroke={
                    active
                      ? "var(--accent-primary)"
                      : purged
                        ? "var(--accent-secondary)"
                        : "var(--border-subtle)"
                  }
                  strokeDasharray={purged ? "2 2" : undefined}
                  fill={active ? "var(--bg-elevated)" : "transparent"}
                  strokeWidth={active ? "1.4" : "1"}
                />
              );
            })
          )}

          <line
            x1="204"
            y1="48"
            x2="236"
            y2="48"
            stroke="var(--accent-primary)"
            strokeWidth={activeStageIndex === 2 ? "1.6" : "1.1"}
          />
          <rect
            x="238"
            y="24"
            width="62"
            height="48"
            stroke={
              activeStageIndex === 2 || activeStageIndex === undefined
                ? "var(--accent-primary)"
                : "var(--border-subtle)"
            }
            fill={
              activeStageIndex === 2 ? "var(--bg-elevated)" : "var(--bg-surface)"
            }
            strokeWidth={activeStageIndex === 2 ? "1.6" : "1"}
          />
          <text
            x="269"
            y="45"
            textAnchor="middle"
            fill="var(--accent-primary)"
            fontSize="7.5"
            fontFamily="monospace"
            letterSpacing="1"
          >
            NIST
          </text>
          <text
            x="269"
            y="59"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="7"
            fontFamily="monospace"
            letterSpacing="1"
          >
            800-88
          </text>
        </svg>
      </div>
    );
  }

  if (slug === "quarantinecare-ops") {
    const nurseActive = activeStageIndex === 0;
    const doctorActive = activeStageIndex === 1;
    const adminActive = activeStageIndex === 2;

    return (
      <div aria-hidden="true" className="overflow-hidden">
        <svg
          viewBox="0 0 320 96"
          fill="none"
          className={`${heightClass} w-full`}
          role="img"
        >
          <path
            d="M 88 48 L 132 26 M 88 48 L 132 70 M 196 26 L 236 48 M 196 70 L 236 48"
            stroke="var(--border-subtle)"
            strokeWidth="1"
          />
          <line
            x1="88"
            y1="48"
            x2="236"
            y2="48"
            stroke="var(--accent-primary)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* NURSE */}
          <rect
            x="20"
            y="34"
            width="68"
            height="28"
            stroke={
              nurseActive || activeStageIndex === undefined
                ? "var(--accent-primary)"
                : "var(--border-subtle)"
            }
            fill={nurseActive ? "var(--bg-elevated)" : "var(--bg-surface)"}
            strokeWidth={nurseActive ? "1.6" : "1"}
          />
          <text
            x="54"
            y="51"
            textAnchor="middle"
            fill={nurseActive ? "var(--accent-primary)" : "var(--text-primary)"}
            fontSize="7.5"
            fontFamily="monospace"
            letterSpacing="1"
          >
            NURSE
          </text>

          {/* DOCTOR */}
          <rect
            x="132"
            y="14"
            width="64"
            height="24"
            stroke={
              doctorActive ? "var(--accent-primary)" : "var(--border-subtle)"
            }
            fill={doctorActive ? "var(--bg-elevated)" : "var(--bg-surface)"}
            strokeWidth={doctorActive ? "1.6" : "1"}
          />
          <text
            x="164"
            y="29"
            textAnchor="middle"
            fill={
              doctorActive ? "var(--accent-primary)" : "var(--text-primary)"
            }
            fontSize="7"
            fontFamily="monospace"
            letterSpacing="1"
          >
            DOCTOR
          </text>

          {/* TRIAGE */}
          <rect
            x="132"
            y="58"
            width="64"
            height="24"
            stroke={
              doctorActive ? "var(--accent-secondary)" : "var(--border-subtle)"
            }
            fill="var(--bg-surface)"
            strokeWidth="1"
          />
          <text
            x="164"
            y="73"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="7"
            fontFamily="monospace"
            letterSpacing="1"
          >
            TRIAGE
          </text>

          {/* ADMIN */}
          <rect
            x="236"
            y="34"
            width="64"
            height="28"
            stroke={
              adminActive
                ? "var(--accent-primary)"
                : "var(--accent-secondary)"
            }
            fill={adminActive ? "var(--bg-elevated)" : "var(--bg-surface)"}
            strokeWidth={adminActive ? "1.6" : "1"}
          />
          <text
            x="268"
            y="51"
            textAnchor="middle"
            fill={
              adminActive ? "var(--accent-primary)" : "var(--accent-secondary)"
            }
            fontSize="7.5"
            fontFamily="monospace"
            letterSpacing="1"
          >
            ADMIN
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="overflow-hidden">
      <svg
        viewBox="0 0 320 96"
        fill="none"
        className={`${heightClass} w-full`}
        role="img"
      >
        <rect
          x="120"
          y="24"
          width="80"
          height="48"
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />
        <circle
          cx="160"
          cy="48"
          r="14"
          stroke="var(--accent-primary)"
          strokeWidth="1"
        />
        <line
          x1="40"
          y1="48"
          x2="280"
          y2="48"
          stroke="var(--border-subtle)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      </svg>
    </div>
  );
}
