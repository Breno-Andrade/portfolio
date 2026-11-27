import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="label-mono mx-auto max-w-5xl px-6 py-10 text-center text-muted">
        © {new Date().getFullYear()} {profile.name}
      </div>
    </footer>
  );
}
