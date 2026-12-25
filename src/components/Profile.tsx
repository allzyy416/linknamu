import Image from "next/image";

type ProfileProps = { name: string; bio: string; image: string };

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={160}
        height={160}
        priority
        unoptimized={image.startsWith("https://")}
        className="h-40 w-40 rounded-full object-cover"
      />
      <h1 className="mt-6 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-stone-600 dark:text-stone-400">{bio}</p>
    </header>
  );
}
