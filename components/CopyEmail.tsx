"use client";

import { useState } from "react";

/**
 * Email card with a copy button. Only rendered when an address is set.
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="contact-card">
      <span>
        <a
          href={`mailto:${email}`}
          className="block text-[1.3125rem] font-semibold leading-tight tracking-[-0.02em] [overflow-wrap:anywhere]"
        >
          {email}
        </a>
        <span className="mt-1 block text-[0.9375rem]">Email</span>
      </span>
      <button
        type="button"
        onClick={copy}
        className="min-h-11 rounded-lg border border-current px-4"
        aria-live="polite"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
