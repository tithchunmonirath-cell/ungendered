import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
  return (

    <main className="bg-[#1E1E1E] text-[#FFFCFA] h-screen overflow-hidden flex items-center justify-center relative">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[#1E1E1E]" />

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full">

        {/* HUGE LOGO */}
        <Image
          src="/LOGOFINAL.svg"
          alt="UNGENDERED"
          width={2400}
          height={1000}
          priority
          className="
            w-full
            max-w-[2200px]
            invert
            px-6
          "
        />

        {/* BUTTON */}
        <Link href="/access">

          <button
            className="
              font-anton
              mt-12
              border
              border-[#FFFCFA]
              text-[#FFFCFA]
              px-16
              py-6
              uppercase
              tracking-[0.25em]
              text-sm
              hover:bg-[#FFFCFA]
              hover:text-[#1E1E1E]
              transition-all
              duration-500
            "
          >

            Enter The Platform

          </button>

        </Link>

      </div>

    </main>

  );
}