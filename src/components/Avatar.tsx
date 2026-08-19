import Image from "next/image";

type AvatarProps = {
  name: string;
  avatarUrl?: string;
};

export default function Avatar({ name, avatarUrl }: AvatarProps) {
  if (avatarUrl) {
    return (
      <div className="relative">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-orange-200/60 to-white/10 blur-lg dark:from-orange-500/20 dark:to-white/0"
        />
        <Image
          src={avatarUrl}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          className="h-28 w-28 rounded-full border-4 border-white object-cover shadow-[0_12px_28px_-8px_rgba(194,120,60,0.45)] dark:border-neutral-800/80"
          priority
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-neutral-200 text-3xl font-semibold text-neutral-600 shadow-[0_12px_28px_-8px_rgba(194,120,60,0.45)] dark:border-neutral-800/80 dark:bg-neutral-700 dark:text-neutral-200"
      aria-label={`${name} 프로필 사진`}
    >
      {name.charAt(0)}
    </div>
  );
}
