"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import Image from "next/image";
import Link from "next/link";

export default function CommunityPage() {
  const router = useRouter();

useEffect(() => {
  const auth = localStorage.getItem("ungendered-auth");

  if (!auth) {
    router.push("/access");
  }
}, []);

  return (
    <main className="bg-[#1E1E1E] text-[#FFFCFA] min-h-screen">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-[9999] flex justify-between items-center px-8 py-6 border-b border-[#FF1493]/15 bg-[#FFFCFA]/90 backdrop-blur-md">

        <Link href="/">
          <Image
            src="/LOGOFINAL.svg"
            alt="UNGENDERED"
            width={220}
            height={70}
            priority
          />
        </Link>

        <div className="hidden md:flex gap-16 text-sm uppercase font-anton text-[#1E1E1E]">

          <Link href="/">Home</Link>
          <Link href="/explore">Explore</Link>
          <Link href="/magazine">Magazine</Link>
          <Link href="/community">Community</Link>
          <Link href="/identity">Identity</Link>

        </div>

      </nav>

      {/* HERO */}
      <section className="pt-36 px-6 md:px-12 pb-10 relative overflow-hidden">

        {/* BG WORD */}
        <h2 className="absolute top-8 left-[-20px] pointer-events-none select-none font-anton uppercase text-[120px] md:text-[240px] leading-none text-[#FF1493]/10">

          COMMUNITY

        </h2>

        <div className="relative z-10">

          <p className="font-oswald uppercase tracking-[0.25em] text-sm text-[#FF1493]">
            UNGENDERED / COMMUNITY
          </p>

          <h1 className="font-anton uppercase text-[70px] md:text-[140px] leading-[0.9] mt-5 text-[#FF1493]">

            CREATIVE
            <br />
            COMMUNITY

          </h1>

          <p className="font-oswald uppercase text-base md:text-lg tracking-[0.05em] leading-tight max-w-[720px] mt-8 text-[#FFFCFA]/70">

            Partagez vos inspirations,
            échangez avec des créateurs
            et rejoignez des communautés culturelles émergentes.

          </p>

        </div>

      </section>

      {/* STORIES */}
      <section className="px-6 md:px-12 overflow-x-auto pb-10 scrollbar-hide">

        <div className="flex gap-5 min-w-max">

          {[
            "editorial-19.jpg",
            "editorial-20.jpg",
            "editorial-21.jpg",
            "editorial-22.jpg",
            "editorial-23.jpg",
            "editorial-24.jpg",
          ].map((img, index) => (

            <div
              key={index}
              className="flex flex-col items-center shrink-0"
            >

              <div className="p-[3px] rounded-full bg-[#FF1493]">

                <img
                  src={`/images/${img}`}
                  className="w-[88px] h-[88px] rounded-full object-cover border-2 border-[#1E1E1E]"
                />

              </div>

              <p className="mt-3 font-oswald uppercase text-xs tracking-[0.12em] text-[#FFFCFA]/70">

                Creator

              </p>

            </div>

          ))}

        </div>

      </section>

      {/* MAIN LAYOUT */}
      <section className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-8 px-6 md:px-12 pb-24">

        {/* LEFT FEED */}
        <div className="space-y-6">

          {/* POST */}
          <div className="bg-[#252525] rounded-[30px] overflow-hidden border border-white/5">

            {/* HEADER */}
            <div className="flex items-center justify-between px-6 py-5">

              <div className="flex items-center gap-4">

                <img
                  src="/images/editorial-19.jpg"
                  className="w-[52px] h-[52px] rounded-full object-cover"
                />

                <div>

                  <p className="font-anton uppercase text-lg leading-none">
                    Alex Moreau
                  </p>

                  <p className="font-oswald uppercase text-xs tracking-[0.15em] text-[#FFFCFA]/50 mt-1">
                    Paris • Online
                  </p>

                </div>

              </div>

              <div className="w-3 h-3 rounded-full bg-[#B5FF6B]" />

            </div>

            {/* IMAGE */}
            <img
              src="/images/editorial-20.jpg"
              className="w-full h-[620px] object-cover object-center"
            />

            {/* CONTENT */}
            <div className="p-6">

              <p className="font-oswald uppercase text-sm tracking-[0.08em] leading-relaxed text-[#FFFCFA]/80">

                Exploring new genderless silhouettes inspired by underground nightlife culture.

              </p>

              <div className="flex flex-wrap gap-2 mt-5">

                <span className="px-3 py-1 rounded-full bg-[#FF1493]/10 text-[#FF1493] text-xs uppercase font-oswald tracking-[0.12em]">
                  #PostGender
                </span>

                <span className="px-3 py-1 rounded-full bg-[#FF1493]/10 text-[#FF1493] text-xs uppercase font-oswald tracking-[0.12em]">
                  #CreativeDirection
                </span>

              </div>

            </div>

          </div>

          {/* DISCUSSION CARD */}
          <div className="bg-[#FF1493] rounded-[30px] p-8 min-h-[300px] flex flex-col justify-between text-[#FFFCFA]">

            <p className="font-oswald uppercase tracking-[0.2em] text-sm text-[#FFFCFA]/70">
              Live Discussion
            </p>

            <h2 className="font-anton uppercase text-[54px] leading-[0.95]">

              WHAT
              <br />
              DOES
              <br />
              FASHION
              <br />
              REPRESENT
              <br />
              TODAY?

            </h2>

            <p className="font-oswald uppercase text-xs tracking-[0.1em] text-[#FFFCFA]/70">
              124 members currently discussing
            </p>

          </div>

          {/* POST 2 */}
          <div className="bg-[#252525] rounded-[30px] overflow-hidden border border-white/5">

            {/* HEADER */}
            <div className="flex items-center justify-between px-6 py-5">

              <div className="flex items-center gap-4">

                <img
                  src="/images/editorial-21.jpg"
                  className="w-[52px] h-[52px] rounded-full object-cover"
                />

                <div>

                  <p className="font-anton uppercase text-lg leading-none">
                    Studio Noir
                  </p>

                  <p className="font-oswald uppercase text-xs tracking-[0.15em] text-[#FFFCFA]/50 mt-1">
                    Berlin • Active now
                  </p>

                </div>

              </div>

              <div className="w-3 h-3 rounded-full bg-[#B5FF6B]" />

            </div>

            {/* IMAGE */}
            <img
              src="/images/editorial-22.jpg"
              className="w-full h-[520px] object-cover object-center"
            />

            {/* CONTENT */}
            <div className="p-6">

              <p className="font-oswald uppercase text-sm tracking-[0.08em] leading-relaxed text-[#FFFCFA]/80">

                Sharing references inspired by contemporary visual research and digital archives.

              </p>

              <div className="flex flex-wrap gap-2 mt-5">

                <span className="px-3 py-1 rounded-full bg-[#1500FF]/10 text-[#7A6BFF] text-xs uppercase font-oswald tracking-[0.12em]">
                  #VisualCulture
                </span>

                <span className="px-3 py-1 rounded-full bg-[#1500FF]/10 text-[#7A6BFF] text-xs uppercase font-oswald tracking-[0.12em]">
                  #Archive
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* RIGHT SOCIAL WINDOWS */}
        <div className="overflow-x-auto scrollbar-hide scroll-smooth">

          <div className="flex gap-5 min-w-max pb-2 snap-x snap-mandatory">

            {/* TRENDING */}
            <div className="w-[320px] bg-[#252525] rounded-[30px] p-8 border border-white/5 shrink-0 snap-start">

              <p className="font-oswald uppercase tracking-[0.2em] text-sm text-[#FF1493]">
                Trending Topics
              </p>

              <div className="mt-8 flex flex-col gap-4">

                {[
                  "#PostGender",
                  "#DigitalFashion",
                  "#FluidIdentity",
                  "#VisualCulture",
                  "#FutureCreators",
                ].map((tag, index) => (

                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >

                    <p className="font-anton uppercase text-[24px]">
                      {tag}
                    </p>

                    <div className="w-2 h-2 rounded-full bg-[#FF1493]" />

                  </div>

                ))}

              </div>

            </div>

            {/* GROUPS */}
            <div className="w-[320px] bg-[#252525] rounded-[30px] p-8 border border-white/5 shrink-0 snap-start">

              <p className="font-oswald uppercase tracking-[0.2em] text-sm text-[#B5FF6B]">
                Active Groups
              </p>

              <div className="mt-8 flex flex-col gap-5">

                {[
                  "Creative Direction",
                  "Fashion Research",
                  "Paris Creators",
                  "Digital Culture",
                  "Editorial Talks",
                ].map((group, index) => (

                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >

                    <div>

                      <p className="font-anton uppercase text-[22px] leading-none">
                        {group}
                      </p>

                      <p className="font-oswald uppercase text-xs tracking-[0.15em] text-[#FFFCFA]/45 mt-2">
                        Community channel
                      </p>

                    </div>

                    <div className="w-3 h-3 rounded-full bg-[#B5FF6B]" />

                  </div>

                ))}

              </div>

            </div>

            {/* INSTANT MESSAGES */}
            <div className="w-[320px] bg-[#252525] rounded-[30px] p-6 border border-white/5 shrink-0 snap-start">

              <div className="flex items-center justify-between mb-8">

                <p className="font-oswald uppercase tracking-[0.2em] text-sm text-[#FF1493]">
                  Instant Messages
                </p>

                <div className="w-3 h-3 rounded-full bg-[#B5FF6B]" />

              </div>

              <div className="space-y-5">

                {/* MESSAGE */}
                <div className="flex items-center gap-4 hover:bg-white/5 transition rounded-[18px] p-3 cursor-pointer">

                  <img
                    src="/images/editorial-19.jpg"
                    className="w-[52px] h-[52px] rounded-full object-cover"
                  />

                  <div className="flex-1">

                    <div className="flex items-center justify-between">

                      <p className="font-anton uppercase text-[18px] leading-none">
                        Alex Moreau
                      </p>

                      <p className="font-oswald uppercase text-[10px] tracking-[0.15em] text-[#FFFCFA]/40">
                        2m
                      </p>

                    </div>

                    <p className="font-oswald uppercase text-xs tracking-[0.08em] text-[#FFFCFA]/55 mt-2 truncate">
                      Did you see the new visual references?
                    </p>

                  </div>

                </div>

                {/* MESSAGE */}
                <div className="flex items-center gap-4 hover:bg-white/5 transition rounded-[18px] p-3 cursor-pointer">

                  <img
                    src="/images/editorial-21.jpg"
                    className="w-[52px] h-[52px] rounded-full object-cover"
                  />

                  <div className="flex-1">

                    <div className="flex items-center justify-between">

                      <p className="font-anton uppercase text-[18px] leading-none">
                        Studio Noir
                      </p>

                      <p className="font-oswald uppercase text-[10px] tracking-[0.15em] text-[#FFFCFA]/40">
                        14m
                      </p>

                    </div>

                    <p className="font-oswald uppercase text-xs tracking-[0.08em] text-[#FFFCFA]/55 mt-2 truncate">
                      Working on a new archive collection.
                    </p>

                  </div>

                </div>

                {/* MESSAGE */}
                <div className="flex items-center gap-4 hover:bg-white/5 transition rounded-[18px] p-3 cursor-pointer">

                  <img
                    src="/images/editorial-22.jpg"
                    className="w-[52px] h-[52px] rounded-full object-cover"
                  />

                  <div className="flex-1">

                    <div className="flex items-center justify-between">

                      <p className="font-anton uppercase text-[18px] leading-none">
                        Lina K.
                      </p>

                      <p className="font-oswald uppercase text-[10px] tracking-[0.15em] text-[#FFFCFA]/40">
                        1h
                      </p>

                    </div>

                    <p className="font-oswald uppercase text-xs tracking-[0.08em] text-[#FFFCFA]/55 mt-2 truncate">
                      Sharing new London references tonight.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="w-full border-t border-[#FF1493]/15 px-8 md:px-16 py-10 bg-[#1E1E1E]">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="flex gap-5 uppercase text-sm font-oswald tracking-[0.2em] text-[#FFFCFA]">

            <p>Community</p>
            <p>•</p>
            <p>Discussion</p>
            <p>•</p>
            <p>Creators</p>
            <p>•</p>
            <p>Culture</p>

          </div>

          <p className="uppercase text-sm font-oswald tracking-[0.2em] text-[#FFFCFA]/60">
            © UNGENDERED 2026
          </p>

        </div>

      </footer>

    </main>
  );
}