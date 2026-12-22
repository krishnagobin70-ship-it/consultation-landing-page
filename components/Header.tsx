"use client";

import Image from "next/image";
import { useState } from "react";
import { SITE_COPY } from "@/lib/content";

export default function Header() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <header className="relative z-20 flex justify-center px-5 py-5 sm:py-7">
      <div className="flex h-24 w-full max-w-[18rem] items-center justify-center sm:h-28 sm:max-w-sm">
        {imageFailed ? (
          <span className="text-center text-sm font-extrabold tracking-[0.24em] text-ink">
            {SITE_COPY.fallbackWordmark}
          </span>
        ) : (
          <Image
            src="/logo.png"
            alt={SITE_COPY.brandAlt}
            width={2170}
            height={725}
            priority
            className="h-full w-full object-contain"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
    </header>
  );
}
