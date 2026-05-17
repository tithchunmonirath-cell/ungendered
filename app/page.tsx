import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-[#1E1E1E] text-[#FFFCFA] min-h-screen overflow-hidden">

      {/* NAVBAR */}
      <nav className="w-full flex justify-between items-center px-8 py-6 border-b border-[#FFFCFA]/10">

        <Image
          src="/LOGOFINAL.svg"
          alt="UNGENDERED"
          width={240}
          height={80}
          priority
          className="invert"
        />

        <div className="hidden md:flex gap-16 text-sm uppercase font-anton text-[#FFFCFA]">
          <p>Explore</p>   
          <p>Magazine</p>
          <p>Community</p>
          <p>Identity</p>
          <p>About</p>
        </div>

      </nav>

      {/* HERO */}
      <section className="w-full flex flex-col items-center justify-center pt-10 pb-24 bg-[#1E1E1E]">

        <Image
          src="/LOGOFINAL.svg"
          alt="UNGENDERED"
          width={2200}
          height={900}
          priority
          className="w-full invert px-10"
        />

        <button className="font-anton mt-10 border border-[#FFFCFA] text-[#FFFCFA] px-12 py-5 uppercase tracking-[0.2em] hover:bg-[#FFFCFA] hover:text-[#1E1E1E] transition duration-300">
          Enter the platform
        </button>

      </section>

      {/* FEED */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

        {/* CARD 1 */}
        <Link
          href="/explore"
          className="group bg-[#FF5C1C] min-h-[680px] p-10 flex flex-col justify-between transition duration-500 hover:scale-[1.01]"
        >

          <div>

            <p className="font-anton text-[72px] leading-none text-[#FFFCFA]">
              01
            </p>

            <h2 className="font-anton text-[58px] leading-[0.82] uppercase text-[#FFFCFA] mt-2">
              Explore
            </h2>

          </div>

          <div className="mt-8">

            <img
              src="/images/editorial-4.jpg"
              className="w-full h-[280px] object-cover object-[center_top] transition duration-700 group-hover:scale-105"
            />

            <p className="font-oswald uppercase text-[#FFFCFA] mt-8 text-[16px] tracking-[0.08em] leading-tight">
              Ouvrez des looks,
              <br />
              des idées et des univers.
            </p>

            <div className="mt-10 text-[#FFFCFA] text-5xl">
              <span className="inline-block transition duration-300 group-hover:translate-x-3">
                →
              </span>
            </div>

          </div>

        </Link>

        {/* CARD 2 */}
        <Link
          href="/magazine"
          className="group bg-[#1500FF] min-h-[680px] p-10 flex flex-col justify-between transition duration-500 hover:scale-[1.01]"
        >

          <div>

            <p className="font-anton text-[72px] leading-none text-[#FFFCFA]">
              02
            </p>

            <h2 className="font-anton text-[58px] leading-[0.82] uppercase text-[#FFFCFA] mt-2">
              Magazine
            </h2>

          </div>

          <div className="mt-8">

            <img
              src="/images/editorial-2.jpg"
              className="w-full h-[280px] object-cover object-[center_top] transition duration-700 group-hover:scale-105"
            />

            <p className="font-oswald uppercase text-[#FFFCFA] mt-8 text-[16px] tracking-[0.08em] leading-tight">
              Lire. Regarder.
              <br />
              S’inspirer.
            </p>

            <div className="mt-10 text-[#FFFCFA] text-5xl">
              <span className="inline-block transition duration-300 group-hover:translate-x-3">
                →
              </span>
            </div>

          </div>

        </Link>

        {/* CARD 3 */}
        <Link
          href="/community"
          className="group bg-[#FF1493] min-h-[680px] p-10 flex flex-col justify-between transition duration-500 hover:scale-[1.01]"
        >

          <div>

            <p className="font-anton text-[72px] leading-none text-[#FFFCFA]">
              03
            </p>

            <h2 className="font-anton text-[58px] leading-[0.82] uppercase text-[#FFFCFA] mt-2">
              Community
            </h2>

          </div>

          <div className="mt-8">

            <img
              src="/images/editorial-3.jpg"
              className="w-full h-[280px] object-cover object-[center_top] transition duration-700 group-hover:scale-105"
            />

            <p className="font-oswald uppercase text-[#FFFCFA] mt-8 text-[16px] tracking-[0.08em] leading-tight">
              Connecter.
              <br />
              Partager. Appartenir.
            </p>

            <div className="mt-10 text-[#FFFCFA] text-5xl">
              <span className="inline-block transition duration-300 group-hover:translate-x-3">
                →
              </span>
            </div>

          </div>

        </Link>

        {/* CARD 4 */}
        <Link
          href="/identity"
          className="group bg-[#B5FF6B] min-h-[680px] p-10 flex flex-col justify-between transition duration-500 hover:scale-[1.01]"
        >

          <div>

            <p className="font-anton text-[72px] leading-none text-[#FFFCFA]">
              04
            </p>

            <h2 className="font-anton text-[58px] leading-[0.82] uppercase text-[#FFFCFA] mt-2">
              Identity
            </h2>

          </div>

          <div className="mt-8">

            <img
              src="/images/editorial-5.jpg"
              className="w-full h-[280px] object-cover object-[center_top] transition duration-700 group-hover:scale-105"
            />

            <p className="font-oswald uppercase text-[#FFFCFA] mt-8 text-[16px] tracking-[0.08em] leading-tight">
              Déconstruire
              <br />
              les normes visuelles.
            </p>

            <div className="mt-10 text-[#FFFCFA] text-5xl">
              <span className="inline-block transition duration-300 group-hover:translate-x-3">
                →
              </span>
            </div>

          </div>

        </Link>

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

    </main>
  );
}