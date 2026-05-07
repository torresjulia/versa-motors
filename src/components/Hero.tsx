export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-black"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-black via-brand-gray to-brand-black opacity-90" />

      {/* Decorative accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-brand-accent" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(#F5F5F5 1px, transparent 1px), linear-gradient(90deg, #F5F5F5 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <span className="inline-block mb-6 px-4 py-1.5 border border-brand-accent/40 text-brand-accent text-xs font-semibold uppercase tracking-widest rounded-full">
          Seminovos com Procedência
        </span>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-brand-white leading-tight tracking-tight mb-6">
          Seu próximo carro{" "}
          <span className="text-brand-accent">começa aqui.</span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-brand-muted leading-relaxed mb-10">
          Veículos seminovos selecionados com rigor, garantia real e as melhores
          condições de financiamento do mercado.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#catalogo"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-dark text-white font-bold text-base px-8 py-4 rounded transition-colors duration-200"
          >
            Ver Catálogo
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
          <a
            href="#contato"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-brand-white/20 hover:border-brand-white/50 text-brand-white font-semibold text-base px-8 py-4 rounded transition-colors duration-200"
          >
            Falar no WhatsApp
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { value: "+500", label: "Veículos vendidos" },
            { value: "100%", label: "Procedência garantida" },
            { value: "5★", label: "Avaliação dos clientes" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-black text-brand-accent">
                {stat.value}
              </p>
              <p className="text-xs text-brand-muted mt-1 leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-brand-muted">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-brand-muted/40 animate-pulse" />
      </div>
    </section>
  );
}
