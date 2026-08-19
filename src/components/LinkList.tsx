import type { LinkItem } from "@/lib/profile";
import LinkCard from "./LinkCard";

type LinkListProps = {
  links: LinkItem[];
  counts: Record<string, number>;
};

export default function LinkList({ links, counts }: LinkListProps) {
  return (
    <div className="flex w-full flex-col gap-3">
      {links.map((link) => (
        <LinkCard key={link.id} link={link} initialCount={counts[link.id] ?? 0} />
      ))}
    </div>
  );
}
