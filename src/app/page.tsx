import Profile from "@/components/Profile";
import LinkList from "@/components/LinkList";
import DarkModeToggle from "@/components/DarkModeToggle";
import { profile, links } from "@/lib/profile";
import { getClickCounts } from "@/lib/clicks";

export default async function Home() {
  const counts = await getClickCounts();

  return (
    <main className="flex min-h-screen justify-center px-5 py-16 sm:px-8 sm:py-20">
      <div className="relative w-full max-w-md">
        <div className="absolute -top-8 right-0 sm:-top-10">
          <DarkModeToggle />
        </div>
        <div className="flex flex-col items-center gap-10 pt-8">
          <Profile name={profile.name} bio={profile.bio} avatarUrl={profile.avatarUrl} />
          <LinkList links={links} counts={counts} />
        </div>
      </div>
    </main>
  );
}
