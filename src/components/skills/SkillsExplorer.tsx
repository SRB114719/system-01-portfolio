"use client";

import { Fragment, useState } from "react";
import type { SkillGroup, SkillItem } from "@/data/skills";

type SelectedSkill = {
  category: string;
  item: SkillItem;
};

type SkillsExplorerProps = {
  groups: SkillGroup[];
};

export function SkillsExplorer({ groups }: SkillsExplorerProps) {
  const firstGroup = groups[0];
  const firstSkill = firstGroup?.skills[0];

  const [selected, setSelected] = useState<SelectedSkill | null>(
    firstGroup && firstSkill
      ? { category: firstGroup.category, item: firstSkill }
      : null
  );

  return (
    <div className="space-y-10">
      {/* Open-Hairline Live Skill Context Inspector */}
      <div className="border-y border-border-subtle bg-surface/50 py-6 sm:px-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.18em]">
          <span className="text-accent">● SKILL_INSPECTOR</span>
          {selected && (
            <span className="text-accent-warm uppercase">
              {selected.category}
            </span>
          )}
        </div>

        {selected ? (
          <div className="space-y-1.5">
            <h2 className="font-pixel text-2xl font-semibold text-foreground">
              {selected.item.name}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
              {selected.item.notes}
            </p>
          </div>
        ) : (
          <p className="font-mono text-xs text-muted">
            Hover or click any skill below to inspect practical usage context.
          </p>
        )}
      </div>

      {/* Open Architectural Category Plates */}
      <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
        {groups.map((group) => (
          <section
            key={group.id}
            className="flex flex-col justify-between border-t border-border-subtle pt-5"
          >
            <div>
              <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.18em]">
                <span className="text-accent-warm">
                  {group.code} {"//"} {group.category.toUpperCase()}
                </span>
                <span className="text-muted">[{group.skills.length}]</span>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-muted">
                {group.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 font-mono text-xs">
                {group.skills.map((skill, idx) => {
                  const isSelected =
                    selected?.item.name === skill.name &&
                    selected?.category === group.category;

                  return (
                    <Fragment key={skill.name}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-border-subtle">
                          ·
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setSelected({ category: group.category, item: skill })
                        }
                        onMouseEnter={() =>
                          setSelected({ category: group.category, item: skill })
                        }
                        onFocus={() =>
                          setSelected({ category: group.category, item: skill })
                        }
                        aria-pressed={isSelected}
                        className={`relative pb-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          isSelected
                            ? "font-semibold text-accent"
                            : "text-foreground/90 hover:text-accent"
                        }`}
                      >
                        {skill.name}
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-px bg-accent"
                          />
                        )}
                      </button>
                    </Fragment>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
