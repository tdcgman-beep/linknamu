import Avatar from "./Avatar";

type ProfileProps = {
  name: string;
  bio: string;
  avatarUrl?: string;
};

export default function Profile({ name, bio, avatarUrl }: ProfileProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <Avatar name={name} avatarUrl={avatarUrl} />
      <h1 className="text-xl font-bold text-foreground">{name}</h1>
      <p className="text-sm text-neutral-500 dark:text-neutral-400">{bio}</p>
    </div>
  );
}
