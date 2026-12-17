import { siGithub, siFacebook, siInstagram, siIndeed } from "simple-icons";
import { Mail, Briefcase } from "lucide-react";
import type { SocialIcon as IconName } from "@/data/profile";

function Brand({ path, className }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

function LinkedIn({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.7 2 2 2.7 2 3.55v16.9C2 21.3 2.7 22 3.55 22h16.9c.85 0 1.55-.7 1.55-1.55V3.55C22 2.7 21.3 2 20.45 2ZM8.06 18.9H5.1V9.4h2.96v9.5ZM6.58 8.1a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM18.9 18.9h-2.95v-4.62c0-1.1-.02-2.52-1.53-2.52-1.54 0-1.77 1.2-1.77 2.44v4.7H9.7V9.4h2.83v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 2.99 0 3.54 1.97 3.54 4.53v5.21Z" />
    </svg>
  );
}

export function SocialGlyph({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  switch (name) {
    case "linkedin":
      return <LinkedIn className={className} />;
    case "github":
      return <Brand path={siGithub.path} className={className} />;
    case "facebook":
      return <Brand path={siFacebook.path} className={className} />;
    case "instagram":
      return <Brand path={siInstagram.path} className={className} />;
    case "indeed":
      return <Brand path={siIndeed.path} className={className} />;
    case "jobstreet":
      return <Briefcase className={className} aria-hidden="true" />;
    case "email":
      return <Mail className={className} aria-hidden="true" />;
  }
}
