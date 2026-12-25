import LinkList from "@/components/LinkList";
import NeuralBackground from "@/components/NeuralBackground";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-md px-7 pb-16 pt-6 sm:pt-10">
      <NeuralBackground />
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <main className="mt-6 flex flex-col gap-12">
        <Profile {...profile} />
        <LinkList links={links} />
      </main>
    </div>
  );
}
