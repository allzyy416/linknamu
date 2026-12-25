import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-md px-5 pb-12 pt-4">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <main className="mt-4 flex flex-col gap-10">
        <Profile {...profile} />
        <LinkList links={links} />
      </main>
    </div>
  );
}
