import { Arrow } from "@/components/Arrow";
import { TrackedLink } from "@/components/TrackedLink";
import type { SocialLink } from "@/lib/site";

export function SocialLinkCard({ link }: { link: SocialLink }) {
  return (
    <TrackedLink href={link.href} linkText={link.label} className="contact-card">
      <span>
        <strong className="block text-[1.3125rem] font-semibold leading-tight tracking-[-0.02em]">
          {link.label}
        </strong>
        <span className="mt-1 block text-[0.9375rem]">
          {link.handle}
          <br />
          {link.note}
        </span>
      </span>
      <Arrow />
    </TrackedLink>
  );
}
