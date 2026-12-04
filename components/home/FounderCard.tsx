import Image from "next/image";
import { UserRound } from "lucide-react";
import { founder } from "@/lib/brand";

/** Founder introduction card. Credentials are shown exactly as supplied by the company. */
export function FounderCard({ imageSrc = "/images/helmet-with-logo.jpg" }: { imageSrc?: string }) {
  return (
    <article className="relative isolate overflow-hidden rounded-3xl bg-brand-dark shadow-card">
      <div className="relative aspect-[4/4.4]">
        <Image
          src={imageSrc}
          alt="Er. D. Satheeshkumar, DCE., BE. - SKI Construction"
          fill
          sizes="(min-width: 1024px) 26vw, (min-width: 640px) 60vw, 92vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/25 to-transparent" />
      </div>
      <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-3 sm:bottom-3 flex items-center gap-2.5 sm:gap-3 rounded-2xl bg-white/95 px-3 py-2.5 sm:px-3.5 sm:py-3 shadow-soft backdrop-blur">
        <span className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
          <UserRound aria-hidden="true" className="size-4 sm:size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[12px] sm:text-[13px] lg:text-[10.5px] xl:text-[12px] 2xl:text-[13.5px] leading-tight font-extrabold text-brand-dark">
            {founder.name}
            <span className="font-semibold text-brand-primary"> · {founder.credentials}</span>
          </div>
          <div className="mt-0.5 text-[11px] xl:text-xs text-brand-muted">{founder.role}</div>
        </div>
      </div>
    </article>
  );
}