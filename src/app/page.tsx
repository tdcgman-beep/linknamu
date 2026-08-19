import Profile from "@/components/Profile";
import LinkList from "@/components/LinkList";
import DarkModeToggle from "@/components/DarkModeToggle";
import { profile, links } from "@/lib/profile";
import { getClickCounts } from "@/lib/clicks";

export default async function Home() {
  const counts = await getClickCounts();

  return (
    <main className="flex min-h-screen justify-center bg-neutral-50 px-4 py-10 dark:bg-neutral-900">
      <div className="relative w-full max-w-md rounded-3xl border border-neutral-200 bg-background px-6 py-10 dark:border-neutral-700">
        <div className="absolute right-4 top-4">
          <DarkModeToggle />
        </div>
        <div className="flex flex-col items-center gap-8">
          <Profile name={profile.name} bio={profile.bio} avatarUrl={profile.avatarUrl} />
          <LinkList links={links} counts={counts} />
        </div>
      </div>
    </main>
  );
}
