import { profile } from "@/data/profile";

// Temporary placeholder: replaced by the hero in roadmap step 3.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="font-display text-6xl uppercase tracking-tight sm:text-8xl">
        {profile.name}
      </h1>
      <p className="font-mono text-sm text-accent">{profile.headline.en}</p>
    </main>
  );
}
