import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="pb-10 pt-6 text-center text-xs text-muted">
      <p>
        {new Date().getFullYear()} {profile.name}. Crafted with Next.js, Tailwind CSS, and Framer Motion.
      </p>
    </footer>
  );
}
