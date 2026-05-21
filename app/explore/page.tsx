"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ExplorePage() {

  const [isLocked, setIsLocked] = useState(true);

useEffect(() => {

  const auth = localStorage.getItem("ungendered-auth");

  if (auth === "true") {
    setIsLocked(false);
  }

}, []);

  return (
    <main className="bg-[#FFFCFA] text-[#1E1E1E] min-h-screen overflow-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-[999] flex justify-between items-center px-8 py-6 border-b border-[#FF5C1C]/15 bg-[#FFFCFA]/90 backdrop-blur-md">

        <Link href="/home">
          <Image
            src="/LOGOFINAL.svg"
            alt="UNGENDERED"
            width={220}
            height={70}
            priority
          />
        </Link>

        <div className="hidden md:flex gap-16 text-sm uppercase font-anton text-[#1E1E1E]">

          <Link href="/home">Home</Link>
          <Link href="/explore">Explore</Link>
          <Link href="/magazine">Magazine</Link>
          {
  isLocked ? (

    <button className="opacity-30 cursor-not-allowed">
      COMMUNITY 🔒
    </button>

  ) : (

    <Link href="/community">
      Community
    </Link>

  )
}
          {
  isLocked ? (

    <button className="opacity-30 cursor-not-allowed">
      IDENTIFY 🔒
    </button>

  ) : (

    <Link href="/identity">
      Identity
    </Link>

  )
}

        </div>

      </nav>

      {/* HERO */}
      <section className="pt-36 px-8 md:px-16 pb-16 relative overflow-hidden z-10">

        {/* BG WORD */}
        <h2 className="absolute top-10 left-[-20px] z-0 font-anton uppercase text-[120px] md:text-[220px] leading-none text-[#FF5C1C]/15 pointer-events-none select-none">
          DISCOVER

        </h2>

        <div className="relative z-0">

          <p className="font-oswald uppercase tracking-[0.25em] text-sm text-[#FF5C1C]">
            UNGENDERED / EXPLORE
          </p>

          <h1 className="font-anton uppercase text-[70px] md:text-[150px] leading-[0.9] mt-6 text-[#FF5C1C]">

            VISUAL
            <br />
            CULTURE
            <br />
            FEED

          </h1>

          <p className="font-oswald uppercase text-base md:text-lg tracking-[0.05em] leading-tight max-w-[760px] mt-8 text-[#1E1E1E]/70">

            Découvrez des créateurs émergents,
            des esthétiques alternatives,
            des moodboards contemporains
            et les nouvelles cultures visuelles.

          </p>

        </div>

      </section>

      {/* FEED */}
      <section className="columns-1 md:columns-2 xl:columns-3 gap-6 px-6 md:px-10 pb-24">

        {/* CARD */}
        <div className="break-inside-avoid mb-6">

          <div className="overflow-hidden rounded-[30px] bg-black">

            <img
              src="/images/editorial-19.jpg"
              className="
                w-full
                h-[520px]
                object-cover
                object-center
                hover:scale-[1.03]
                transition
                duration-700
              "
            />

          </div>

          <div className="mt-4">

            <p className="font-anton uppercase text-[30px] leading-none">
              ALEX MOREAU
            </p>

            <p className="font-oswald uppercase text-sm tracking-[0.15em] mt-2 text-[#1E1E1E]/60">
              Styliste • Paris
            </p>

            <p className="font-oswald uppercase text-xs tracking-[0.08em] mt-3 text-[#1E1E1E]/45 leading-relaxed">
              Inspired by underground Paris nightlife and fluid tailoring.
            </p>

            <div className="flex flex-wrap gap-2 mt-4">

              <span className="px-3 py-1 rounded-full bg-[#FF5C1C]/10 text-xs uppercase font-oswald tracking-[0.12em]">
                #AvantGarde
              </span>

              <span className="px-3 py-1 rounded-full bg-[#FF5C1C]/10 text-xs uppercase font-oswald tracking-[0.12em]">
                #Genderless
              </span>

            </div>

          </div>

        </div>

        {/* ORANGE CARD */}
        <div className="break-inside-avoid mb-6 bg-[#FF5C1C] rounded-[30px] p-8 text-[#FFFCFA] min-h-[320px] flex flex-col justify-between">

          <p className="font-oswald uppercase text-sm tracking-[0.2em] text-[#FFFCFA]/70">
            Editorial Note
          </p>

          <h2 className="font-anton uppercase text-[52px] leading-[0.95]">

            NEW
            <br />
            VISUAL
            <br />
            IDENTITIES

          </h2>

          <p className="font-oswald uppercase text-xs tracking-[0.08em] text-[#FFFCFA]/70 leading-relaxed">
            Visual culture is reshaping fashion storytelling.
          </p>

        </div>

        {/* CARD */}
        <div className="break-inside-avoid mb-6">

          <div className="overflow-hidden rounded-[30px]">

            <img
              src="/images/editorial-20.jpg"
              className="
                w-full
                h-[620px]
                object-cover
                object-center
                hover:scale-[1.03]
                transition
                duration-700
              "
            />

          </div>

          <div className="mt-4">

            <p className="font-anton uppercase text-[30px] leading-none">
              STUDIO NOIR
            </p>

            <p className="font-oswald uppercase text-sm tracking-[0.15em] mt-2 text-[#1E1E1E]/60">
              Direction Artistique • Berlin
            </p>

            <div className="flex flex-wrap gap-2 mt-4">

              <span className="px-3 py-1 rounded-full bg-[#FF5C1C]/10 text-xs uppercase font-oswald tracking-[0.12em]">
                #Editorial
              </span>

              <span className="px-3 py-1 rounded-full bg-[#FF5C1C]/10 text-xs uppercase font-oswald tracking-[0.12em]">
                #VisualResearch
              </span>

            </div>

          </div>

        </div>

        {/* LARGE IMAGE */}
        <div className="break-inside-avoid mb-6 overflow-hidden rounded-[30px] bg-black">

          <img
            src="/images/editorial-21.jpg"
            className="
              w-full
              h-[420px]
              object-cover
              object-center
              hover:scale-[1.03]
              transition
              duration-700
            "
          />

        </div>

        {/* GREEN CARD */}
        <div className="break-inside-avoid mb-6 bg-[#B5FF6B] rounded-[30px] p-8 min-h-[320px] flex flex-col justify-between">

          <p className="font-oswald uppercase text-sm tracking-[0.2em] text-[#1E1E1E]/70">
            Emerging Creators
          </p>

          <h2 className="font-anton uppercase text-[50px] leading-[0.95] text-[#1E1E1E]">

            DISCOVER
            <br />
            NEW
            <br />
            TALENTS

          </h2>

          <div className="flex flex-wrap gap-2 mt-4">

            <span className="px-3 py-1 rounded-full bg-black/5 text-xs uppercase font-oswald tracking-[0.12em]">
              #FutureFashion
            </span>

            <span className="px-3 py-1 rounded-full bg-black/5 text-xs uppercase font-oswald tracking-[0.12em]">
              #Creators
            </span>

          </div>

        </div>

        {/* CARD */}
        <div className="break-inside-avoid mb-6">

          <div className="overflow-hidden rounded-[30px]">

            <img
              src="/images/editorial-22.jpg"
              className="
                w-full
                h-[520px]
                object-cover
                object-center
                hover:scale-[1.03]
                transition
                duration-700
              "
            />

          </div>

          <div className="mt-4">

            <p className="font-anton uppercase text-[30px] leading-none">
              LINA K.
            </p>

            <p className="font-oswald uppercase text-sm tracking-[0.15em] mt-2 text-[#1E1E1E]/60">
              Photographe • Londres
            </p>

          </div>

        </div>

        {/* ORANGE TEXT CARD */}
        <div className="break-inside-avoid mb-6 bg-[#FF5C1C] rounded-[30px] p-8 text-[#FFFCFA] min-h-[360px] flex flex-col justify-between">

          <p className="font-oswald uppercase text-sm tracking-[0.2em] text-[#FFFCFA]/70">
            Community Highlight
          </p>

          <div>

            <h2 className="font-anton uppercase text-[50px] leading-[0.95]">

              FASHION
              <br />
              CULTURE
              <br />
              PLATFORM

            </h2>

            <p className="font-oswald uppercase text-sm tracking-[0.08em] mt-8 text-[#FFFCFA]/70 leading-relaxed">

              Une nouvelle génération
              de créateurs redéfinit
              les récits visuels contemporains.

            </p>

          </div>

        </div>

        {/* MOODBOARD */}
        <div className="break-inside-avoid mb-6 bg-white rounded-[30px] p-4 border border-[#FF5C1C]/20">

          <div className="grid grid-cols-2 gap-3">

            <img
              src="/images/editorial-23.jpg"
              className="rounded-[18px] object-cover object-center h-[200px] w-full"
            />

            <img
              src="/images/editorial-24.jpg"
              className="rounded-[18px] object-cover object-center h-[200px] w-full"
            />

          </div>

          <div className="mt-5">

            <p className="font-anton uppercase text-[28px] leading-none">
              DIGITAL ROMANCE
            </p>

            <p className="font-oswald uppercase text-sm tracking-[0.12em] mt-2 text-[#1E1E1E]/50">
              Curated moodboard
            </p>

          </div>

        </div>

        {/* CARD */}
        <div className="break-inside-avoid mb-6">

          <div className="overflow-hidden rounded-[30px]">

            <img
              src="/images/editorial-25.jpg"
              className="
                w-full
                h-[420px]
                object-cover
                object-center
                hover:scale-[1.03]
                transition
                duration-700
              "
            />

          </div>

          <div className="mt-4">

            <p className="font-anton uppercase text-[28px] leading-none">
              ELI STUDIO
            </p>

            <p className="font-oswald uppercase text-sm tracking-[0.15em] mt-2 text-[#1E1E1E]/60">
              Photographer • Seoul
            </p>

          </div>

        </div>

        {/* BLACK COLLECTION CARD */}
        <div className="break-inside-avoid mb-6 bg-[#1E1E1E] rounded-[30px] p-8 text-[#FFFCFA] min-h-[300px] flex flex-col justify-between">

          <p className="font-oswald uppercase text-sm tracking-[0.2em] text-[#FFFCFA]/60">
            Curated Collection
          </p>

          <h2 className="font-anton uppercase text-[46px] leading-[0.95]">

            POST
            <br />
            GENDER
            <br />
            FUTURES

          </h2>

        </div>

        {/* GREEN CARD */}
        <div className="break-inside-avoid mb-6 bg-[#B5FF6B] rounded-[30px] p-8 min-h-[280px] flex flex-col justify-between text-[#1E1E1E]">

          <p className="font-oswald uppercase text-sm tracking-[0.2em] text-[#1E1E1E]/70">
            Discover
          </p>

          <h2 className="font-anton uppercase text-[46px] leading-[0.95]">

            NEW
            <br />
            CREATIVE
            <br />
            COMMUNITIES

          </h2>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="w-full border-t border-[#FF5C1C]/15 px-8 md:px-16 py-10 bg-[#FFFCFA]">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="flex gap-5 uppercase text-sm font-oswald tracking-[0.2em] text-[#1E1E1E]">

            <p>Explore</p>
            <p>•</p>
            <p>Creators</p>
            <p>•</p>
            <p>Visual Culture</p>
            <p>•</p>
            <p>Community</p>

          </div>

          <p className="uppercase text-sm font-oswald tracking-[0.2em] text-[#1E1E1E]/70">
            © UNGENDERED 2026
          </p>

        </div>

      </footer>

    </main>
  );
}