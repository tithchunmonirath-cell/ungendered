"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function HomePage() {
  const [openModal, setOpenModal] = useState(false);
  const isFreeMode =
  typeof window !== "undefined" &&
  localStorage.getItem("ungendered-mode") === "free";

  return (
    <main className="bg-[#1E1E1E] text-[#FFFCFA] relative">

      {/* NAVBAR */}
      <nav className="w-full flex justify-between items-center px-8 py-6 border-b border-[#FFFCFA]/10">

        {/* LOGO */}
        <Image
          src="/LOGOFINAL.svg"
          alt="UNGENDERED"
          width={130}
          height={50}
          priority
          className="invert"
        />

        {/* LINKS */}
        <div className="hidden md:flex items-center gap-16 text-sm uppercase font-anton text-[#FFFCFA]">

          <Link href="/explore">
            <span className="hover:opacity-70 transition">
              Explore
            </span>
          </Link>

          <Link href="/magazine">
            <span className="hover:opacity-70 transition">
              Magazine
            </span>
          </Link>

          <button
            onClick={() => setOpenModal(true)}
            className="text-[#FFFCFA]/30 hover:text-[#FFFCFA]/70 transition"
          >
            COMMUNITY 🔒
          </button>

          <button
            onClick={() => setOpenModal(true)}
            className="text-[#FFFCFA]/30 hover:text-[#FFFCFA]/70 transition"
          >
            IDENTIFY 🔒
          </button>

          <Link href="/about">
            <span className="hover:opacity-70 transition">
              About
            </span>
          </Link>

        </div>
      </nav>

      {/* FEED */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

        {/* CARD 1 */}
        <Link
          href="/explore"
          className="group bg-[#FF5C1C] min-h-[720px] p-12 flex flex-col items-start overflow-hidden transition duration-500 hover:scale-[1.01]"
        >

          {/* TOP */}
          <div className="w-full flex flex-col items-start">

            <p className="font-anton text-[72px] leading-none text-[#FFFCFA] tracking-[-0.04em]">
              01
            </p>

            <h2 className="font-anton text-[58px] leading-[0.82] uppercase text-[#FFFCFA] tracking-[-0.04em] text-left">
              Explore
            </h2>

          </div>

          {/* IMAGE */}
          <div className="mt-[60px] w-full flex flex-col items-start">

            <img
              src="/images/editorial-4.jpg"
              className="w-full h-[430px] object-cover object-top transition duration-700 group-hover:scale-105"
            />

            <p className="font-oswald uppercase text-[#FFFCFA] mt-12 text-[16px] tracking-[0.08em] leading-tight">
              Ouvrez des looks,
              <br />
              des idées et des univers.
            </p>

            <div className="mt-6 text-[#FFFCFA] text-4xl">

              <span className="inline-block transition duration-300 group-hover:translate-x-3">
                →
              </span>

            </div>

          </div>

        </Link>

        {/* CARD 2 */}
        <Link
          href="/magazine"
          className="group bg-[#1500FF] min-h-[720px] p-12 flex flex-col items-start overflow-hidden transition duration-500 hover:scale-[1.01]"
        >

          {/* TOP */}
          <div className="w-full flex flex-col items-start">

            <p className="font-anton text-[72px] leading-none text-[#FFFCFA] tracking-[-0.04em]">
              02
            </p>

            <h2 className="font-anton text-[58px] leading-[0.82] uppercase text-[#FFFCFA] tracking-[-0.04em] text-left">
              Magazine
            </h2>

          </div>

          {/* IMAGE */}
          <div className="mt-[60px] w-full flex flex-col items-start">

            <img
              src="/images/editorial-2.jpg"
              className="w-full h-[430px] object-cover object-top transition duration-700 group-hover:scale-105"
            />

            <p className="font-oswald uppercase text-[#FFFCFA] mt-12 text-[16px] tracking-[0.08em] leading-tight">
              Lire. Regarder.
              <br />
              S’inspirer.
            </p>

            <div className="mt-6 text-[#FFFCFA] text-4xl">

              <span className="inline-block transition duration-300 group-hover:translate-x-3">
                →
              </span>

            </div>

          </div>

        </Link>

        {/* CARD 3 */}
        <button
          onClick={() => setOpenModal(true)}
          className="group bg-[#F5138D] min-h-[720px] p-12 flex flex-col items-start overflow-hidden transition duration-500 hover:scale-[1.01]"
        >

          {/* TOP */}
          <div className="w-full flex flex-col items-start">

            <p className="font-anton text-[72px] leading-none text-[#FFFCFA] tracking-[-0.04em]">
              03
            </p>

            <h2 className="font-anton text-[58px] leading-[0.82] uppercase text-[#FFFCFA] tracking-[-0.04em] text-left">
              Community
            </h2>

          </div>

          {/* IMAGE */}
          <div className="mt-[60px] w-full flex flex-col items-start">

            <img
              src="/images/editorial-3.jpg"
              className="w-full h-[430px] object-cover object-top transition duration-700 group-hover:scale-105"
            />

            <p className="font-oswald uppercase text-[#FFFCFA] mt-12 text-[16px] tracking-[0.08em] leading-tight">
              Connecter.
              <br />
              Partager. Appartenir.
            </p>

            <div className="mt-6 text-[#FFFCFA] text-4xl">

              <span className="inline-block transition duration-300 group-hover:translate-x-3">
                →
              </span>

            </div>

          </div>

        </button>

        {/* CARD 4 */}
        <button
          onClick={() => setOpenModal(true)}
          className="group bg-[#B2F061] min-h-[720px] p-12 flex flex-col items-start overflow-hidden transition duration-500 hover:scale-[1.01]"
        >

          {/* TOP */}
          <div className="w-full flex flex-col items-start">

            <p className="font-anton text-[72px] leading-none text-[#FFFCFA] tracking-[-0.04em]">
              04
            </p>

            <h2 className="font-anton text-[58px] leading-[0.82] uppercase text-[#FFFCFA] tracking-[-0.04em] text-left">
              Identity
            </h2>

          </div>

          {/* IMAGE */}
          <div className="mt-[60px] w-full flex flex-col items-start">

            <img
              src="/images/editorial-5.jpg"
              className="w-full h-[430px] object-cover object-top transition duration-700 group-hover:scale-105"
            />

            <p className="font-oswald uppercase text-[#FFFCFA] mt-12 text-[16px] tracking-[0.08em] leading-tight">
              Déconstruire
              <br />
              les normes visuelles.
            </p>

            <div className="mt-6 text-[#FFFCFA] text-4xl">

              <span className="inline-block transition duration-300 group-hover:translate-x-3">
                →
              </span>

            </div>

          </div>

        </button>

      </section>

      {/* FOOTER */}
      <footer className="w-full flex justify-between items-center px-8 py-6 bg-[#1E1E1E] border-t border-[#FFFCFA]/10">

        <div className="flex gap-5 uppercase text-sm font-oswald tracking-[0.25em] text-[#FFFCFA]">

          <p>Fashion</p>
          <p>•</p>
          <p>Culture</p>
          <p>•</p>
          <p>Identity</p>
          <p>•</p>
          <p>Community</p>

        </div>

        <p className="uppercase text-sm font-oswald tracking-[0.25em] text-[#FFFCFA]">
          © UNGENDERED 2026
        </p>

      </footer>

      {/* LOCK MODAL */}
      {openModal && (
        <div
          className="fixed inset-0 z-[999] bg-black/90 backdrop-blur-md"
          onClick={() => setOpenModal(false)}
        >

          <div className="flex min-h-screen items-center justify-center">

            <div
              className="w-[520px] border border-white/10 bg-[#1E1E1E] p-12"
              onClick={(e) => e.stopPropagation()}
            >

              <p
                className="font-oswald uppercase text-[#FFFCFA]/40 mb-6"
                style={{
                  fontSize: "13px",
                  letterSpacing: "0.28em",
                }}
              >
                Community Access Required
              </p>

              <h2
                className="font-anton uppercase text-[#FFFCFA]"
                style={{
                  fontSize: "72px",
                  lineHeight: "0.9",
                }}
              >
                Unlock
                <br />
                Ungendered.
              </h2>

              <p
                className="font-oswald uppercase mt-8 text-[#FFFCFA]/70"
                style={{
                  fontSize: "13px",
                  letterSpacing: "0.16em",
                  lineHeight: "1.9",
                }}
              >
                Create an account to access:
                <br />
                Identity · Community · Collections
                <br />
                Messaging · Creative Network
              </p>

              <div className="mt-10 flex gap-4">

                <Link
                  href="/signup"
                  className="
                    flex
                    h-[50px]
                    flex-1
                    items-center
                    justify-center
                    border
                    border-[#FFFCFA]/30
                    hover:bg-[#FFFCFA]
                    hover:text-[#1E1E1E]
                    transition-all
                  "
                >
                  <span
                    className="font-oswald uppercase"
                    style={{
                      fontSize: "13px",
                      letterSpacing: "0.24em",
                    }}
                  >
                    Create Account
                  </span>
                </Link>

                <button
                  onClick={() => setOpenModal(false)}
                  className="
                    flex
                    h-[50px]
                    w-[120px]
                    items-center
                    justify-center
                    border
                    border-[#FFFCFA]/10
                    text-[#FFFCFA]/40
                    hover:border-[#FFFCFA]/30
                    hover:text-[#FFFCFA]
                    transition-all
                  "
                >
                  <span
                    className="font-oswald uppercase"
                    style={{
                      fontSize: "13px",
                      letterSpacing: "0.20em",
                    }}
                  >
                    Close
                  </span>
                </button>

              </div>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}