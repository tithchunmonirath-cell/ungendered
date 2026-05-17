import Image from "next/image";
import Link from "next/link";

export default function IdentityPage() {
  return (
    <main className="bg-[#0F0F0F] text-[#FFFCFA] min-h-screen overflow-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-[9999] flex justify-between items-center px-8 py-6 border-b border-[#B5FF6B]/15 bg-[#FFFCFA]/90 backdrop-blur-md">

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

      {/* HERO PROFILE */}
      <section className="pt-36 px-6 md:px-12 pb-16 relative overflow-hidden">

        {/* BACKGROUND WORD */}
        <h2 className="absolute top-8 left-[-20px] pointer-events-none select-none font-anton uppercase text-[120px] md:text-[260px] leading-none text-[#B5FF6B]/10">

          IDENTITY

        </h2>

        <div className="relative z-10 grid grid-cols-1 xl:grid-cols-[320px_1fr] gap-10 items-end">

          {/* PROFILE IMAGE */}
          <div className="relative">

            <div className="absolute inset-0 rounded-[40px] bg-[#B5FF6B]/20 blur-3xl" />

            <img
              src="/images/editorial-25.jpg"
              className="
                relative
                w-full
                h-[520px]
                object-cover
                rounded-[40px]
                border
                border-[#B5FF6B]/20
              "
            />

          </div>

          {/* PROFILE INFO */}
          <div>

            <p className="font-oswald uppercase tracking-[0.25em] text-sm text-[#B5FF6B]">
              UNGENDERED / IDENTITY
            </p>

            <h1 className="font-anton uppercase text-[70px] md:text-[150px] leading-[0.88] mt-5 text-[#B5FF6B]">

              CHUN
              <br />
              MONIRATH

            </h1>

            <div className="flex flex-wrap gap-3 mt-8">

              <span className="px-4 py-2 rounded-full bg-[#B5FF6B]/10 border border-[#B5FF6B]/20 text-[#B5FF6B] text-xs uppercase font-oswald tracking-[0.12em]">
                Creative Direction
              </span>

              <span className="px-4 py-2 rounded-full bg-[#B5FF6B]/10 border border-[#B5FF6B]/20 text-[#B5FF6B] text-xs uppercase font-oswald tracking-[0.12em]">
                Genderless Culture
              </span>

              <span className="px-4 py-2 rounded-full bg-[#B5FF6B]/10 border border-[#B5FF6B]/20 text-[#B5FF6B] text-xs uppercase font-oswald tracking-[0.12em]">
                Paris
              </span>

            </div>

            <p className="font-oswald uppercase text-sm tracking-[0.08em] leading-relaxed max-w-[720px] mt-8 text-[#FFFCFA]/70">

              Building a new visual platform at the intersection
              of fashion, identity, digital culture and creative communities.

            </p>

          </div>

        </div>

      </section>

      {/* STATS */}
      <section className="px-6 md:px-12 pb-14">

        <div className="grid grid-cols-2 xl:grid-cols-4 gap-5">

          {[
            ["24", "Moodboards"],
            ["184", "Saved References"],
            ["12", "Communities"],
            ["87", "Creative Posts"],
          ].map((item, index) => (

            <div
              key={index}
              className="
                bg-[#181818]
                rounded-[28px]
                p-8
                border
                border-[#B5FF6B]/10
              "
            >

              <p className="font-anton text-[58px] leading-none text-[#B5FF6B]">

                {item[0]}

              </p>

              <p className="font-oswald uppercase text-xs tracking-[0.15em] mt-4 text-[#FFFCFA]/60">

                {item[1]}

              </p>

            </div>

          ))}

        </div>

      </section>

      {/* MOODBOARDS */}
      <section className="px-6 md:px-12 pb-20">

        <div className="flex items-end justify-between mb-10">

          <div>

            <p className="font-oswald uppercase tracking-[0.25em] text-sm text-[#B5FF6B]">
              Personal Archives
            </p>

            <h2 className="font-anton uppercase text-[54px] md:text-[90px] leading-[0.9] mt-3">

              MOODBOARDS

            </h2>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

          {/* BOARD */}
          <div className="group relative overflow-hidden rounded-[32px] h-[460px]">

            <img
              src="/images/editorial-19.jpg"
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
                group-hover:scale-[1.03]
                transition
                duration-700
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

            <div className="absolute bottom-0 left-0 p-7">

              <p className="font-anton uppercase text-[34px] leading-none">

                DIGITAL
                <br />
                ROMANCE

              </p>

              <p className="font-oswald uppercase text-xs tracking-[0.15em] mt-4 text-[#FFFCFA]/60">

                48 references

              </p>

            </div>

          </div>

          {/* BOARD */}
          <div className="group relative overflow-hidden rounded-[32px] h-[460px]">

            <img
              src="/images/editorial-20.jpg"
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
                group-hover:scale-[1.03]
                transition
                duration-700
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

            <div className="absolute bottom-0 left-0 p-7">

              <p className="font-anton uppercase text-[34px] leading-none">

                POST
                <br />
                GENDER

              </p>

              <p className="font-oswald uppercase text-xs tracking-[0.15em] mt-4 text-[#FFFCFA]/60">

                62 references

              </p>

            </div>

          </div>

          {/* BOARD */}
          <div className="group relative overflow-hidden rounded-[32px] h-[460px]">

            <img
              src="/images/editorial-21.jpg"
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
                group-hover:scale-[1.03]
                transition
                duration-700
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

            <div className="absolute bottom-0 left-0 p-7">

              <p className="font-anton uppercase text-[34px] leading-none">

                PARIS
                <br />
                NIGHTS

              </p>

              <p className="font-oswald uppercase text-xs tracking-[0.15em] mt-4 text-[#FFFCFA]/60">

                31 references

              </p>

            </div>

          </div>

          {/* BOARD */}
          <div className="group relative overflow-hidden rounded-[32px] h-[460px]">

            <img
              src="/images/editorial-22.jpg"
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
                group-hover:scale-[1.03]
                transition
                duration-700
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

            <div className="absolute bottom-0 left-0 p-7">

              <p className="font-anton uppercase text-[34px] leading-none">

                VISUAL
                <br />
                ARCHIVES

              </p>

              <p className="font-oswald uppercase text-xs tracking-[0.15em] mt-4 text-[#FFFCFA]/60">

                84 references

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* PERSONAL FEED */}
      <section className="px-6 md:px-12 pb-24">

        <div className="flex items-end justify-between mb-10">

          <div>

            <p className="font-oswald uppercase tracking-[0.25em] text-sm text-[#B5FF6B]">
              Personal Feed
            </p>

            <h2 className="font-anton uppercase text-[54px] md:text-[90px] leading-[0.9] mt-3">

              RECENT
              <br />
              POSTS

            </h2>

          </div>

        </div>

        <div className="columns-1 md:columns-2 xl:columns-3 gap-5">

          {[
            "editorial-23.jpg",
            "editorial-24.jpg",
            "editorial-25.jpg",
            "editorial-26.jpg",
            "editorial-19.jpg",
            "editorial-20.jpg",
          ].map((img, index) => (

            <div
              key={index}
              className="break-inside-avoid mb-5"
            >

              <div className="overflow-hidden rounded-[28px] bg-[#181818] border border-[#B5FF6B]/10">

                <img
                  src={`/images/${img}`}
                  className="
                    w-full
                    object-cover
                    hover:scale-[1.03]
                    transition
                    duration-700
                  "
                />

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* FOOTER */}
      <footer className="w-full border-t border-[#B5FF6B]/10 px-8 md:px-16 py-10 bg-[#0F0F0F]">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="flex gap-5 uppercase text-sm font-oswald tracking-[0.2em] text-[#FFFCFA]">

            <p>Identity</p>
            <p>•</p>
            <p>Archives</p>
            <p>•</p>
            <p>Creative Profile</p>
            <p>•</p>
            <p>Community</p>

          </div>

          <p className="uppercase text-sm font-oswald tracking-[0.2em] text-[#FFFCFA]/60">
            © UNGENDERED 2026
          </p>

        </div>

      </footer>

    </main>
  );
}