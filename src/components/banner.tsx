import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const fieldClassName =
  "flex flex-col justify-center gap-1 bg-black/40 px-5 py-4 backdrop-blur-md transition-colors focus-within:bg-black/50 focus-within:ring-1 focus-within:ring-white/40 sm:px-6";

const selectClassName =
  "w-full cursor-pointer appearance-none bg-transparent text-xs text-white/80 focus:outline-none";

export function Banner() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-1 flex-col overflow-hidden bg-zinc-900"
    >
      <Image
        src="/images/Banner.png"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-20 pb-16 text-center text-white">
        <h1
          id="hero-heading"
          className="max-w-4xl text-4xl leading-[1.05] font-light tracking-[-0.035em] sm:text-6xl lg:text-7xl"
        >
          <span className="block">Discover Your</span>
          <span className="block">Next Adventure</span>
        </h1>
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
          Explore breathtaking destinations and create unforgettable memories
          with our curated travel experiences.
        </p>

        <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <Link
            href="/destinations"
            className="group inline-flex min-h-12 items-center justify-between gap-8 bg-[#1BA7C4] px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white transition-colors hover:bg-[#168DA5] sm:min-w-44"
          >
            EXPLORE NOW
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/destinations"
            className="inline-flex min-h-12 items-center justify-center bg-white/20 px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:bg-white/30 sm:min-w-44"
          >
            VIEW DESTINATION
          </Link>
        </div>
      </div>

      <form
        action="/destinations"
        aria-label="Search destinations"
        className="relative z-10 grid grid-cols-1 gap-px bg-white/20 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1fr_1fr_auto]"
      >
        <label className={`${fieldClassName} cursor-text`}>
          <span className="text-[11px] font-semibold text-white">Location</span>
          <input
            type="text"
            name="location"
            placeholder="Address, City or Zip"
            className="w-full bg-transparent text-xs text-white/80 placeholder:text-white/60 focus:outline-none"
          />
        </label>

        <label className={`${fieldClassName} cursor-pointer`}>
          <span className="text-[11px] font-semibold text-white">
            Date/Duration
          </span>
          <select
            name="duration"
            defaultValue="Anytime/3 Days"
            className={selectClassName}
          >
            <option className="bg-white text-zinc-900">Anytime/3 Days</option>
            <option className="bg-white text-zinc-900">1 Day</option>
            <option className="bg-white text-zinc-900">3 Days</option>
            <option className="bg-white text-zinc-900">1 Week</option>
            <option className="bg-white text-zinc-900">2 Weeks</option>
          </select>
        </label>

        <label className={`${fieldClassName} cursor-pointer`}>
          <span className="text-[11px] font-semibold text-white">Budget</span>
          <select
            name="budget"
            defaultValue="$0-$3000"
            className={selectClassName}
          >
            <option className="bg-white text-zinc-900">$0-$3000</option>
            <option className="bg-white text-zinc-900">$0-$1000</option>
            <option className="bg-white text-zinc-900">$1000-$3000</option>
            <option className="bg-white text-zinc-900">$3000+</option>
          </select>
        </label>

        <label className={`${fieldClassName} cursor-pointer`}>
          <span className="text-[11px] font-semibold text-white">People</span>
          <select
            name="people"
            defaultValue="5-10"
            className={selectClassName}
          >
            <option className="bg-white text-zinc-900">1-2</option>
            <option className="bg-white text-zinc-900">3-4</option>
            <option className="bg-white text-zinc-900">5-10</option>
            <option className="bg-white text-zinc-900">10+</option>
          </select>
        </label>

        <button
          type="submit"
          className="flex min-h-16 items-center justify-center bg-[#1BA7C4] px-10 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#168DA5] sm:col-span-2 lg:col-span-1 lg:min-w-40"
        >
          Search
        </button>
      </form>
    </section>
  );
}
