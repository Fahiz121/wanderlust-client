import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Cta() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden"
    >
      <Image
        src="/images/CTA.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/40"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-16 text-center sm:py-20 lg:py-28">
        <h2
          id="cta-heading"
          className="text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl"
        >
          Ready To Start Your Journey?
        </h2>
        <p className="mt-3 max-w-xl text-xs text-white/90 sm:text-sm">
          Join thousands of travelers who have discovered the world with us
        </p>
        <Link
          href="/destinations"
          className="mt-7 inline-flex items-center gap-3 bg-white px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-zinc-900 uppercase transition-colors hover:bg-zinc-100"
        >
          Book Your Trip Today
          <ArrowRight className="size-3.5" strokeWidth={2} />
        </Link>
      </div>
    </section>
  );
}
