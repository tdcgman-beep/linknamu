import Image from "next/image";

type AvatarProps = {
  name: string;
  avatarUrl?: string;
};

export default function Avatar({ name, avatarUrl }: AvatarProps) {
  if (avatarUrl) {
    return (
      <Image
        src={avatarUrl}
        alt={`${name} 프로필 사진`}
        width={96}
        height={96}
        className="h-24 w-24 rounded-full object-cover"
        priority
      />
    );
  }

  return (
    <div
      className="flex h-24 w-24 items-center justify-center rounded-full bg-neutral-200 text-3xl font-semibold text-neutral-600 dark:bg-neutral-700 dark:text-neutral-200"
      aria-label={`${name} 프로필 사진`}
    >
      {name.charAt(0)}
    </div>
  );
}
