"use client";

import Link from "next/link";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[#1E1E1E] text-[#FFFCFA] relative overflow-hidden px-6 md:px-12 pt-16 md:pt-20">

      {/* GRADIENT LIGHT */}
      <div className="absolute top-[-200px] right-[-200px] w-[500px] h-[500px] bg-[#B5FF6B]/10 blur-[160px] rounded-full" />

      {/* BACKGROUND WORD */}
      <h1
        className="
          absolute
          top-[68%]
          left-1/2
          -translate-x-1/2
          -translate-y-0
          font-anton
          uppercase
          text-[220px]
          md:text-[600px]
          leading-none
          text-white/[0.03]
          pointer-events-none
          select-none
          z-0
          tracking-tight
        "
      >
        JOIN
      </h1>
  {/* TOP LABEL */}
        <p className="font-oswald uppercase tracking-[0.28em] text-sm text-[#B5FF6B] mb-8">
          UNGENDERED / ACCESS
        </p>

        {/* TITLE */}
        <h2 className="font-anton uppercase text-[64px] md:text-[92px] leading-[0.82] tracking-tight">
          CREATE
          <br />
          YOUR
          <br />
          IDENTITY
        </h2>

        {/* TEXT */}
        <p className="font-oswald uppercase text-sm tracking-[0.1em] leading-relaxed text-[#FFFCFA]/50 mt-7 max-w-[520px]">
          Join a new generation of fashion,
          culture and digital identities.
        </p>
      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-[520px] mx-auto">


        {/* FORM */}
        <div className="mt-12 space-y-5">

          {/* USERNAME */}
          <input
            type="text"
            placeholder="USERNAME"
            className="
              w-full
              bg-white/[0.02]
              backdrop-blur-sm
              border
              border-white/10
              px-6
              py-5
              uppercase
              font-oswald
              tracking-[0.16em]
              text-sm
              outline-none
              rounded-none
              focus:border-[#B5FF6B]
              focus:bg-white/[0.04]
              transition-all
              duration-300
              placeholder:text-white/25
            "
          />

          {/* EMAIL */}
          <input
            type="email"
            placeholder="EMAIL"
            className="
              w-full
              bg-white/[0.02]
              backdrop-blur-sm
              border
              border-white/10
              px-6
              py-5
              uppercase
              font-oswald
              tracking-[0.16em]
              text-sm
              outline-none
              rounded-none
              focus:border-[#B5FF6B]
              focus:bg-white/[0.04]
              transition-all
              duration-300
              placeholder:text-white/25
            "
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="PASSWORD"
            className="
              w-full
              bg-white/[0.02]
              backdrop-blur-sm
              border
              border-white/10
              px-6
              py-5
              uppercase
              font-oswald
              tracking-[0.16em]
              text-sm
              outline-none
              rounded-none
              focus:border-[#B5FF6B]
              focus:bg-white/[0.04]
              transition-all
              duration-300
              placeholder:text-white/25
            "
          />

          {/* BUTTON */}
          <button
            onClick={() => {
              localStorage.setItem("ungendered-auth", "true");
              window.location.href = "/identity";
            }}
            className="
              group
              relative
              overflow-hidden
              w-full
              border
              border-[#B5FF6B]
              text-[#B5FF6B]
              py-5
              uppercase
              font-anton
              tracking-[0.25em]
              text-sm
              mt-4
              transition-all
              duration-500
              hover:text-[#1E1E1E]
            "
          >

            {/* HOVER BG */}
            <div className="absolute inset-0 bg-[#B5FF6B] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />

            {/* TEXT */}
            <span className="relative z-10">
              ENTER UNGENDERED
            </span>

          </button>

        </div>

        {/* DIVIDER */}
        <div className="flex items-center gap-4 mt-8 mb-6">
          <div className="flex-1 h-[1px] bg-white/10" />
          <span className="font-oswald uppercase tracking-[0.25em] text-xs text-white/30">
            OR
          </span>
          <div className="flex-1 h-[1px] bg-white/10" />
        </div>

        {/* GUEST ACCESS */}
        <div className="flex flex-col gap-3 pb-4">

          <Link
            href="/home"
            className="
              uppercase
              font-oswald
              tracking-[0.22em]
              text-sm
              text-white/65
              hover:[#B5FF6B]
              transition-all
              duration-300
            "
          >
            Continue as guest →
          </Link>

          <Link
            href="/login"
            className="
              uppercase
              font-oswald
              tracking-[0.22em]
              text-sm
              text-[#B5FF6B]
              hover:opacity-70
              transition-all
              duration-300
            "
          >
            Already have an account ?
          </Link>

        </div>

      </div>

    </main>
  );
}