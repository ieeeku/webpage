"use client";

import Image from "next/image";
import { useRef } from "react";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Avatar({
  name,
  src,
  size = "md",
}: {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dims = {
    sm: "h-14 w-14 text-[0.85rem]",
    md: "h-20 w-20 text-[1.1rem]",
    lg: "h-28 w-28 text-[1.5rem]",
  }[size];

  if (src) {
    return (
      <>
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          aria-label={`View larger photo of ${name}`}
          className={`relative shrink-0 cursor-zoom-in overflow-hidden rounded-lg transition-opacity hover:opacity-90 ${dims}`}
        >
          <Image src={src} alt={name} fill sizes="160px" className="object-cover" />
        </button>
        <dialog
          ref={dialogRef}
          onClick={() => dialogRef.current?.close()}
          className="max-h-[90vh] max-w-[90vw] cursor-zoom-out overflow-visible bg-transparent p-0 backdrop:bg-primary/80 backdrop:backdrop-blur-sm"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={name} className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain" />
          <p className="mt-2 text-center font-mono text-label uppercase text-on-primary">{name}</p>
        </dialog>
      </>
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-lg border border-tertiary/40 bg-neutral font-mono font-medium text-tertiary ${dims}`}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  );
}
