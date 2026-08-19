import Avatar from "./Avatar";

type ProfileProps = {
  name: string;
  bio: string;
  avatarUrl?: string;
};

export default function Profile({ name, bio, avatarUrl }: ProfileProps) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <Avatar name={name} avatarUrl={avatarUrl} />
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {name}
        </h1>
        <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          {bio}
        </p>
      </div>
    </div>
  );
}
