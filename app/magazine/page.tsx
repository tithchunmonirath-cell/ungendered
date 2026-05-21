"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function MagazinePage() {

  const [isFreeMode, setIsFreeMode] = useState(false);

  useEffect(() => {

    const mode = localStorage.getItem("ungendered-mode");

    if (mode === "free") {
      setIsFreeMode(true);
    }

  }, []);

  return (
    <main className="bg-[#1E1E1E] text-[#FFFCFA] min-h-screen overflow-hidden relative">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 border-b border-black/10 bg-[#FFFCFA] backdrop-blur-md">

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
  isFreeMode ? (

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
  isFreeMode ? (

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
      <section className="relative w-full h-screen pt-24 overflow-hidden">

        {/* IMAGE */}
        <img
          src="/images/editorial-15.jpg"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/50" />

        {/* BG WORD */}
        <h1 className="absolute bottom-0 left-[-20px] z-0 font-anton uppercase text-[140px] md:text-[300px] leading-none text-[#FFFCFA]/12 pointer-events-none select-none">
          MAGAZINE
        </h1>

        {/* CONTENT */}
        <div className="relative z-10 h-full flex flex-col justify-end px-8 md:px-16 pb-20">

          <p className="font-oswald uppercase tracking-[0.25em] text-sm text-[#FFFCFA]/70">
            UNGENDERED / MAGAZINE
          </p>

          <h1 className="font-anton uppercase text-[72px] md:text-[160px] leading-[0.9] text-[#FFFCFA] mt-4">
            MAGAZINE
          </h1>

          <p className="font-oswald uppercase text-base md:text-xl tracking-[0.05em] max-w-[650px] text-[#FFFCFA] mt-6 leading-tight">

            Histoires visuelles, récits éditoriaux
            et nouvelles perspectives
            sur la mode et les cultures contemporaines.

          </p>

        </div>

      </section>

      {/* INTRO */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-screen overflow-hidden">

        {/* LEFT */}
        <div className="bg-[#1E1E1E] relative flex flex-col justify-center px-10 md:px-20 py-24 overflow-hidden">

          {/* BG WORD */}
          <h2 className="absolute top-0 left-0 font-anton uppercase text-[160px] md:text-[240px] leading-none text-[#FFFCFA]/12 pointer-events-none select-none">
            STORIES
          </h2>

          {/* LABEL */}
          <p className="font-oswald uppercase text-sm tracking-[0.2em] text-[#FFFCFA]/70 relative z-10 mb-6">
            Éditorial mode
          </p>

          {/* TITLE */}
          <h1 className="font-anton uppercase text-[90px] md:text-[100px] leading-[0.9] text-[#FFFCFA] relative z-10">
          

            RÉCITS
            <br />
            VISUELS
            <br />
            CONTEMPORAINS

          </h1>

          {/* TEXT */}
          <p className="font-oswald uppercase text-base md:text-lg tracking-[0.05em] leading-tight text-[#FFFCFA] mt-12 max-w-[500px] relative z-10">

            Une nouvelle plateforme éditoriale
            qui explore les identités,
            les images et les nouvelles narrations culturelles.

          </p>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative overflow-hidden min-h-screen">

          <img
            src="/images/editorial-16.jpg"
            className="
              w-full
              h-full
              object-cover
              object-center
              hover:scale-[1.02]
              transition
              duration-700
            "
          />

        </div>

      </section>

      {/* MOSAIC */}
      <section className="grid grid-cols-1 md:grid-cols-3">

        {/* CARD 1 */}
        <div className="bg-[#1E1E1E] p-10 md:p-14 min-h-[620px] flex flex-col justify-between relative overflow-hidden">

          <h2 className="absolute top-0 left-[-20px] font-anton text-[160px] leading-none text-[#FFFCFA]/12 pointer-events-none select-none">
            01
          </h2>

          <div className="relative z-10">

            <p className="font-anton text-[70px] leading-none text-[#FFFCFA]">
              01
            </p>

            <h3 className="font-anton uppercase text-[42px] leading-[1] mt-4 text-[#FFFCFA]">
              Éditorial
            </h3>

          </div>

          <img
            src="/images/editorial-17.jpg"
            className="
              relative
              z-10
              w-full
              h-[300px]
              object-cover
              object-center
              mt-10
              hover:scale-[1.02]
              transition
              duration-700
            "
          />

        </div>

        {/* CARD 2 */}
        <div className="bg-[#1500FF] p-10 md:p-14 min-h-[620px] flex flex-col justify-between relative overflow-hidden">

          <h2 className="absolute top-0 left-[-15px] font-anton text-[160px] leading-none text-[#FFFCFA]/12 pointer-events-none select-none">
            02
          </h2>

          <div className="relative z-10">

            <p className="font-anton text-[70px] leading-none text-[#FFFCFA]">
              02
            </p>

            <h3 className="font-anton uppercase text-[42px] leading-[0.95] mt-4 text-[#FFFCFA]">
              Narration
            </h3>

          </div>

          <img
            src="/images/editorial-18.jpg"
            className="
              relative
              z-10
              w-full
              h-[300px]
              object-cover
              object-center
              mt-10
              hover:scale-[1.02]
              transition
              duration-700
            "
          />

        </div>

        {/* CARD 3 */}
        <div className="bg-[#FFFCFA] p-10 md:p-14 min-h-[620px] flex flex-col justify-between relative overflow-hidden">

          <h2 className="absolute top-0 left-[-25px] font-anton text-[160px] leading-none text-black/10 pointer-events-none select-none">
            03
          </h2>

          <div className="relative z-10">

            <p className="font-anton text-[70px] leading-none text-[#1E1E1E]">
              03
            </p>

            <h3 className="font-anton uppercase text-[42px] leading-[0.95] mt-4 text-[#1E1E1E]">
              Archive
            </h3>

          </div>

          <img
            src="/images/editorial-19.jpg"
            className="
              relative
              z-10
              w-full
              h-[300px]
              object-cover
              object-center
              mt-10
              hover:scale-[1.02]
              transition
              duration-700
            "
          />

        </div>

      </section>

      {/* FEATURE */}
      <section className="bg-[#FFFCFA] text-[#1E1E1E] px-8 md:px-16 py-24 relative overflow-hidden">

        {/* BG WORD */}
        <h2 className="absolute top-10 left-[-20px] font-anton text-[160px] md:text-[260px] leading-none text-black/10 uppercase pointer-events-none select-none">
          CULTURE
        </h2>

        <div className="relative z-10 max-w-[1500px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

          {/* TEXT */}
          <div>

            <p className="font-oswald uppercase tracking-[0.25em] text-sm">
              Feature éditoriale
            </p>

            <h2 className="font-anton uppercase text-[56px] md:text-[110px] leading-[0.9] mt-8">

              MODE
              <br />
              & CULTURE

            </h2>

            <p className="font-oswald uppercase text-lg tracking-[0.05em] leading-tight mt-10 max-w-[560px]">

              UNGENDERED explore
              les nouvelles formes d’expression,
              les récits visuels et les identités
              qui façonnent la culture contemporaine.

            </p>

          </div>

          {/* IMAGE */}
          <div className="overflow-hidden relative">

            <img
              src="/images/editorial-20.jpg"
              className="
                w-full
                h-[700px]
                object-cover
                object-center
                hover:scale-[1.03]
                transition
                duration-700
              "
            />

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="w-full flex flex-col md:flex-row justify-between items-center gap-6 px-8 py-8 border-t border-[#FFFCFA]/12 bg-[#1E1E1E]">

        <div className="flex gap-5 uppercase text-sm font-oswald tracking-[0.2em] text-[#FFFCFA]">

          <p>Magazine</p>
          <p>•</p>
          <p>Éditorial</p>
          <p>•</p>
          <p>Culture</p>
          <p>•</p>
          <p>Mode</p>

        </div>

        <p className="uppercase text-sm font-oswald tracking-[0.2em] text-[#FFFCFA]">
          © UNGENDERED 2026
        </p>

      </footer>

    </main>
  );
}