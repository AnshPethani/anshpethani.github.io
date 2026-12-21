import Section from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";
import { skillGroups } from "@/lib/data";

/**
 * Two flowing columns on wide screens (CSS columns rather than a grid, so a
 * long group does not leave a gap beside a short one).
 */
export function SkillsSection() {
  return (
    <Section id="skills" heading="Skills and tools" width="content">
      <dl className="gap-x-12 rounded-card border border-line bg-surface p-6 shadow-soft sm:p-8 lg:columns-2">
        {skillGroups.map((group) => (
          <div key={group.category} className="mb-5 break-inside-avoid last:mb-0">
            <dt className="text-sm font-semibold text-ink">{group.category}</dt>
            <dd className="mt-2">
              <TagList items={group.items} size="xs" className="gap-1" />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export default SkillsSection;
