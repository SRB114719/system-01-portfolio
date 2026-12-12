type ProjectSchematicProps = {
  slug: string;
};

export function ProjectSchematic({ slug }: ProjectSchematicProps) {
  if (slug === "checkoutguard") {
    return (
      <div
        aria-hidden="true"
        className="mb-4 overflow-hidden border-b border-border-subtle/70 pb-3"
      >
        <svg
          viewBox="0 0 320 96"
          fill="none"
          className="h-24 w-full"
          role="img"
        >
          {/* Subtle architectural baseline */}
          <line
            x1="12"
            y1="48"
            x2="308"
            y2="48"
            stroke="var(--border-subtle)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          {/* Pipeline links */}
          <line
            x1="64"
            y1="48"
            x2="112"
            y2="48"
            stroke="var(--accent-primary)"
            strokeWidth="1.2"
          />
          <line
            x1="156"
            y1="48"
            x2="204"
            y2="48"
            stroke="var(--accent-primary)"
            strokeWidth="1.2"
          />
          <line
            x1="248"
            y1="48"
            x2="278"
            y2="48"
            stroke="var(--accent-primary)"
            strokeWidth="1.2"
          />

          {/* Nodes: CART -> API -> PYTEST -> GATE */}
          {[
            { x: 20, label: "CART" },
            { x: 112, label: "API" },
            { x: 204, label: "QA" },
          ].map((node) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y="32"
                width="44"
                height="32"
                stroke="var(--border-subtle)"
                fill="var(--bg-surface)"
                strokeWidth="1"
              />
              <circle
                cx={node.x + 22}
                cy="42"
                r="2.5"
                fill="var(--accent-primary)"
              />
              <text
                x={node.x + 22}
                y="57"
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="7"
                fontFamily="monospace"
                letterSpacing="1"
              >
                {node.label}
              </text>
            </g>
          ))}

          {/* Release Gate Diamond */}
          <polygon
            points="292,34 306,48 292,62 278,48"
            stroke="var(--accent-primary)"
            fill="var(--bg-surface)"
            strokeWidth="1.2"
          />
          <circle cx="292" cy="48" r="2.5" fill="var(--accent-primary)" />
          <text
            x="292"
            y="80"
            textAnchor="middle"
            fill="var(--accent-secondary)"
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
      <div
        aria-hidden="true"
        className="mb-4 overflow-hidden border-b border-border-subtle/70 pb-3"
      >
        <svg
          viewBox="0 0 320 96"
          fill="none"
          className="h-24 w-full"
          role="img"
        >
          {/* Sector Recovery & NIST Wipe Grid */}
          {[0, 1, 2, 3, 4, 5].map((col) =>
            [0, 1, 2].map((row) => {
              const active = (col + row) % 3 === 0;
              const purged = col >= 4;
              return (
                <rect
                  key={`${col}-${row}`}
                  x={24 + col * 28}
                  y={18 + row * 22}
                  width="20"
                  height="14"
                  stroke={
                    purged
                      ? "var(--accent-primary)"
                      : active
                        ? "var(--accent-secondary)"
                        : "var(--border-subtle)"
                  }
                  strokeDasharray={purged ? "2 2" : undefined}
                  fill={active ? "var(--bg-elevated)" : "transparent"}
                  strokeWidth="1"
                />
              );
            })
          )}

          {/* Wipe Pass Indicator */}
          <line
            x1="204"
            y1="48"
            x2="236"
            y2="48"
            stroke="var(--accent-primary)"
            strokeWidth="1.2"
          />
          <rect
            x="238"
            y="26"
            width="62"
            height="44"
            stroke="var(--accent-primary)"
            fill="var(--bg-surface)"
            strokeWidth="1"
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
            y="58"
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
    return (
      <div
        aria-hidden="true"
        className="mb-4 overflow-hidden border-b border-border-subtle/70 pb-3"
      >
        <svg
          viewBox="0 0 320 96"
          fill="none"
          className="h-24 w-full"
          role="img"
        >
          {/* Role-Based Triage Flow */}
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
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* NURSE */}
          <rect
            x="20"
            y="34"
            width="68"
            height="28"
            stroke="var(--accent-primary)"
            fill="var(--bg-surface)"
            strokeWidth="1"
          />
          <text
            x="54"
            y="51"
            textAnchor="middle"
            fill="var(--accent-primary)"
            fontSize="7.5"
            fontFamily="monospace"
            letterSpacing="1"
          >
            NURSE
          </text>

          {/* DOCTOR + VITALS */}
          <rect
            x="132"
            y="14"
            width="64"
            height="24"
            stroke="var(--border-subtle)"
            fill="var(--bg-surface)"
            strokeWidth="1"
          />
          <text
            x="164"
            y="29"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="7"
            fontFamily="monospace"
            letterSpacing="1"
          >
            DOCTOR
          </text>

          <rect
            x="132"
            y="58"
            width="64"
            height="24"
            stroke="var(--border-subtle)"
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
            stroke="var(--accent-secondary)"
            fill="var(--bg-surface)"
            strokeWidth="1"
          />
          <text
            x="268"
            y="51"
            textAnchor="middle"
            fill="var(--accent-secondary)"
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
    <div
      aria-hidden="true"
      className="mb-4 overflow-hidden border-b border-border-subtle/70 pb-3"
    >
      <svg viewBox="0 0 320 96" fill="none" className="h-24 w-full" role="img">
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
