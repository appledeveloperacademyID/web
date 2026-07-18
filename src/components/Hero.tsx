import DiscordButton from "./ui/DiscordButton";

export default function Hero() {
  return (
    <section className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-50 md:px-10 md:pb-28">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-sm sm:text-sm">
          Apple Developer Academy · Community Hub
        </p>

        <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          A community built
          <br />
          to thrive together.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg md:text-xl">
          Ruang belajar untuk calon partisipan Apple Developer Academy — latihan online test, mock interview, group
          discussion, dan coding bareng supaya kamu lebih siap saat seleksi.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <DiscordButton size="lg" />
          <a
            href="#activities"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-base font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10"
          >
            Lihat Kegiatan
          </a>
        </div>
      </div>
    </section>
  );
}
