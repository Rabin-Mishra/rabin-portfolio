"use client";

import { useState } from "react";
import Image from "next/image";

interface OrganisationLogoProps {
  name: string;
  logoUrl?: string;
  alt?: string;
}

function getInitials(name: string): string {
  const words = name.split(/\s+/).filter((word) => /^[\p{Lu}\d]/u.test(word));
  return (words.length ? words : [name.trim()])
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

/** Logo from Sanity, or the initials in a circle when there is none or it fails to load. */
export function OrganisationLogo({ name, logoUrl, alt }: OrganisationLogoProps) {
  const [failed, setFailed] = useState(false);

  if (!logoUrl || failed) {
    return (
      <div
        aria-hidden="true"
        className="flex w-14 h-14 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-lg font-bold text-primary shadow-sm mt-1"
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <div className="relative w-14 h-14 overflow-hidden rounded-xl border border-border bg-surface shrink-0 shadow-sm mt-1">
      <Image
        src={logoUrl}
        alt={alt || `${name} logo`}
        fill
        sizes="56px"
        className="object-contain p-1"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
