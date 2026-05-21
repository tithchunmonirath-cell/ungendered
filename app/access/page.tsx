"use client";

import Link from "next/link";

export default function AccessPage() {

  const handleFreeMode = () => {

    localStorage.setItem("ungendered-mode", "free");

    window.location.href = "/home";
  };

  return (
    <main className="relative h-screen overflow-hidden bg-black text-white">

      {/* GRAIN */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')]" />

      {/* TOP BAR */}
      <header className="absolute top-0 left-0 z-50 flex h-[72px] w-full items-center justify-between border-b border-white/20 px-12">

        <p
          className="font-oswald uppercase"
          style={{
            fontSize: "14px",
            letterSpacing: "0.18em",
          }}
        >
          UNGENDERED / PLATFORM ACCESS
        </p>

        <p
          className="font-oswald uppercase"
          style={{
            fontSize: "14px",
            letterSpacing: "0.35em",
          }}
        >
          2026
        </p>
      </header>

      {/* MAIN */}
      <section className="grid h-full grid-cols-2 px-[90px] pt-[60px]">

        {/* LEFT SIDE */}
        <div className="relative flex items-center justify-center overflow-hidden">

          {/* HUGE 01 */}
          <div
            className="absolute pointer-events-none select-none"
            style={{
              left: "-40px",
              top: "50%",
              transform: "translateY(-50%)",
              fontFamily: "Anton",
              fontSize: "460px",
              lineHeight: 1,
              color: "rgba(255,255,255,0.07)",
              zIndex: 0,
            }}
          >
            01
          </div>

          {/* CONTENT */}
          <div className="relative z-10 w-[460px] mt-[40px]">

            {/* LABEL */}
            <p
              className="font-oswald uppercase mb-10"
              style={{
                fontSize: "13px",
                letterSpacing: "0.16em",
              }}
            >
              OPEN ACCESS
            </p>

            {/* TITLE */}
            <h1
              className="font-anton uppercase"
              style={{
                fontSize: "108px",
                lineHeight: "0.88",
                letterSpacing: "-0.06em",
              }}
            >
              Explore
              <br />
              Freely.
            </h1>

            {/* DESCRIPTION */}
            <p
              className="font-oswald uppercase mt-10"
              style={{
                fontSize: "15px",
                letterSpacing: "0.14em",
                lineHeight: "1.8",
                color: "rgba(255,255,255,0.92)",
              }}
            >
              Editorials · Visual Inspirations
              <br />
              Fashion Culture · Archives · Magazine
            </p>

            {/* BUTTON */}
            <button
              onClick={handleFreeMode}
              className="
                mt-10
                flex
                h-[40px]
                w-[300px]
                items-center
                justify-center
                border
                border-white/35
                transition-all
                duration-300
                hover:bg-white
                hover:text-black
              "
            >
              <span
                className="font-oswald uppercase"
                style={{
                  fontSize: "14px",
                  letterSpacing: "0.26em",
                }}
              >
                Enter Platform
              </span>
            </button>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative flex items-center justify-center overflow-hidden">

          {/* HUGE 02 */}
          <div
            className="absolute pointer-events-none select-none"
            style={{
              right: "-40px",
              top: "50%",
              transform: "translateY(-50%)",
              fontFamily: "Anton",
              fontSize: "460px",
              lineHeight: 1,
              color: "rgba(255,255,255,0.07)",
              zIndex: 0,
            }}
          >
            02
          </div>

          {/* CONTENT */}
          <div className="relative z-10 w-[460px] mt-[40px]">

            {/* LABEL */}
            <p
              className="font-oswald uppercase mb-10"
              style={{
                fontSize: "13px",
                letterSpacing: "0.16em",
              }}
            >
              COMMUNITY ACCESS
            </p>

            {/* TITLE */}
            <h1
              className="font-anton uppercase"
              style={{
                fontSize: "108px",
                lineHeight: "0.88",
                letterSpacing: "-0.06em",
              }}
            >
              Join The
              <br />
              Community.
            </h1>

            {/* DESCRIPTION */}
            <p
              className="font-oswald uppercase mt-10"
              style={{
                fontSize: "15px",
                letterSpacing: "0.14em",
                lineHeight: "1.8",
                color: "rgba(255,255,255,0.92)",
              }}
            >
              Messaging · Identity · Collections
              <br />
              Social · Creative Networking
            </p>

            {/* BUTTON */}
            <Link
              href="/signup"
              className="
                mt-10
                flex
                h-[40px]
                w-[300px]
                items-center
                justify-center
                border
                border-white/35
                transition-all
                duration-300
                hover:bg-white
                hover:text-black
              "
            >
              <span
                className="font-oswald uppercase"
                style={{
                  fontSize: "14px",
                  letterSpacing: "0.26em",
                }}
              >
                Create Account
              </span>
            </Link>

          </div>
        </div>
      </section>

      {/* BOTTOM BAR */}
      <footer className="absolute bottom-0 left-0 z-50 flex h-[72px] w-full items-center justify-between border-t border-white/20 px-10">

        {/* LEFT */}
        <div className="flex items-center gap-5">

          {/* LOGO */}
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20">

            <span
              className="font-oswald"
              style={{
                fontSize: "24px",
              }}
            >
              N
            </span>
          </div>

          {/* TEXT */}
          <p
            className="font-oswald uppercase"
            style={{
              fontSize: "12px",
              letterSpacing: "0.28em",
              color: "rgba(255,255,255,0.85)",
            }}
          >
            Mode · Culture · Identités Plurielles
          </p>
        </div>

        {/* RIGHT */}
        <p
          className="font-oswald uppercase"
          style={{
            fontSize: "12px",
            letterSpacing: "0.28em",
            color: "rgba(255,255,255,0.85)",
          }}
        >
          © UNGENDERED 2026
        </p>

      </footer>
    </main>
  );
}