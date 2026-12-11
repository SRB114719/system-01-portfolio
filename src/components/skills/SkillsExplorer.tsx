"use client";

import { useState } from "react";
import { Cpu } from "lucide-react";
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
    <div className="space-y-8">
      {/* Live Skill Context Inspector */}
      <div className="border border-border-subtle bg-elevated p-5 sm:p-6">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="inline-flex items-center gap-2 text-accent">
            <Cpu className="h-4 w-4" />
            SKILL_INSPECTOR
          </span>
          {selected && (
            <span className="border border-border-subtle bg-background px-2.5 py-0.5 text-[11px] text-accent-warm">
              {selected.category}
            </span>
          )}
        </div>

        {selected ? (
          <div className="space-y-1.5">
            <h2 className="font-mono text-lg font-semibold text-foreground">
              {selected.item.name}
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {selected.item.notes}
            </p>
          </div>
        ) : (
          <p className="font-mono text-xs text-muted">
            Hover or click any skill below to inspect practical usage context.
          </p>
        )}
      </div>

      {/* Organized Category Panels */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {groups.map((group) => (
          <section
            key={group.id}
            className="flex flex-col justify-between border border-border-subtle bg-surface p-6"
          >
            <div>
              <div className="mb-2 flex items-center justify-between gap-2 font-mono text-xs">
                <span className="text-accent-warm">
                  {group.code} {"//"} {group.category.toUpperCase()}
                </span>
                <span className="text-muted">
                  {group.skills.length} skills
                </span>
              </div>

              <p className="mb-5 text-sm leading-relaxed text-muted">
                {group.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const isSelected =
                    selected?.item.name === skill.name &&
                    selected?.category === group.category;

                  return (
                    <button
                      key={skill.name}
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
                      className={`border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isSelected
                          ? "border-accent bg-elevated text-accent"
                          : "border-border-subtle bg-background text-foreground hover:border-accent/60 hover:text-accent"
                      }`}
                    >
                      {skill.name}
                    </button>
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
