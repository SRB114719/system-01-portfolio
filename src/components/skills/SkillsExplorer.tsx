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
      <div className="rounded-lg border border-[#22332E] bg-[#16221F] p-5 sm:p-6">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="inline-flex items-center gap-2 text-[#7FE3B3]">
            <Cpu className="h-4 w-4" />
            SKILL_INSPECTOR
          </span>
          {selected && (
            <span className="rounded border border-[#22332E] bg-[#0B0F0E] px-2.5 py-0.5 text-[11px] text-[#F5B041]">
              {selected.category}
            </span>
          )}
        </div>

        {selected ? (
          <div className="space-y-1.5">
            <h2 className="font-mono text-lg font-semibold text-[#E6F0EC]">
              {selected.item.name}
            </h2>
            <p className="text-sm leading-relaxed text-[#8FA69E] sm:text-base">
              {selected.item.notes}
            </p>
          </div>
        ) : (
          <p className="font-mono text-xs text-[#8FA69E]">
            Hover or click any skill below to inspect practical usage context.
          </p>
        )}
      </div>

      {/* Organized Category Panels */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {groups.map((group) => (
          <section
            key={group.id}
            className="flex flex-col justify-between rounded-lg border border-[#22332E] bg-[#111917] p-6"
          >
            <div>
              <div className="mb-2 flex items-center justify-between gap-2 font-mono text-xs">
                <span className="text-[#F5B041]">
                  {group.code} {"//"} {group.category.toUpperCase()}
                </span>
                <span className="text-[#8FA69E]">
                  {group.skills.length} skills
                </span>
              </div>

              <p className="mb-5 text-sm leading-relaxed text-[#8FA69E]">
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
                      className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3] ${
                        isSelected
                          ? "border-[#7FE3B3] bg-[#16221F] text-[#7FE3B3]"
                          : "border-[#22332E] bg-[#0B0F0E] text-[#E6F0EC] hover:border-[#7FE3B3]/60 hover:text-[#7FE3B3]"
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
