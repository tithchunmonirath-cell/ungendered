"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Image from "next/image";
import Link from "next/link";

export default function IdentityPage() {

  const router = useRouter();

  const [isLocked, setIsLocked] = useState(true);

  useEffect(() => {

    const auth = localStorage.getItem("ungendered-auth");

    // SI PAS CONNECTÉ
    if (auth !== "true") {

      setIsLocked(true);

      // BLOQUE L'ACCÈS
      router.push("/access");

    } else {

      // CONNECTÉ
      setIsLocked(false);

    }

  }, []);

  return (
    <main className="bg-[#0F0F0F] text-[#FFFCFA] min-h-screen overflow-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-[9999] flex justify-between items-center px-8 py-6 border-b border-[#B5FF6B]/15 bg-[#FFFCFA]/90 backdrop-blur-md">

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

          <Link href="/explore">
            Explore
          </Link>

          <Link href="/magazine">
            Magazine
          </Link>

          {/* COMMUNITY */}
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

          {/* IDENTITY */}
          {
            isLocked ? (

              <button className="opacity-30 cursor-not-allowed">
                IDENTITY 🔒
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
      <section className="pt-40 px-6 md:px-12">

        <p className="font-oswald uppercase tracking-[0.25em] text-sm text-[#B5FF6B]">
          UNGENDERED / IDENTITY
        </p>

        <h1 className="font-anton uppercase text-[70px] md:text-[150px] leading-[0.88] mt-5 text-[#B5FF6B]">

          CHUN
          <br />
          MONIRATH

        </h1>

        <p className="font-oswald uppercase text-sm tracking-[0.08em] leading-relaxed max-w-[720px] mt-8 text-[#FFFCFA]/70">

          Building a new visual platform at the intersection
          of fashion, identity, digital culture and creative communities.

        </p>

      </section>

    </main>
  );
}