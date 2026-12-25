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
        className="photo h-40 w-40 rounded-full object-cover"
      />
      <h1 className="mt-8 text-[1.75rem] font-bold leading-tight tracking-tight">{name}</h1>
      <p className="mt-3 leading-relaxed text-muted">{bio}</p>
    </header>
  );
}
