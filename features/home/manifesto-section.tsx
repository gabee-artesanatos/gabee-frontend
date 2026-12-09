export function ManifestoSection() {
  return (
    <section
      aria-labelledby="home-manifesto-title"
      className="bg-brand-brown text-brand-cream"
    >
      <div className="relative mx-auto w-full max-w-5xl px-6 py-20 text-center sm:px-10 sm:py-24 lg:py-28">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-16 right-10 hidden size-7 text-brand-yellow sm:block lg:top-20 lg:right-14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07" />
        </svg>

        <span className="inline-block -rotate-2 font-handwriting text-base text-brand-yellow sm:text-lg">
          um pedaço de vida
        </span>

        <h2
          id="home-manifesto-title"
          className="mt-5 font-heading text-3xl leading-[1.2] font-normal tracking-tight text-brand-cream sm:text-4xl lg:text-[2.75rem]"
        >
          Não é só uma foto.
          <br />
          É tudo o que vem junto.
        </h2>

        <p className="mx-auto mt-6 max-w-md font-sans text-xs leading-relaxed text-brand-cream/75 sm:text-sm">
          Uma lembrança que volta, um presente com significado, um momento comum
          que ficou na memória.
        </p>
      </div>
    </section>
  );
}
