const differentials = [
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    title: "Procedência Garantida",
    description:
      "Todos os veículos passam por verificação completa de histórico: multas, leilão, sinistros e restrições. Você compra com total segurança.",
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Garantia de 6 Meses",
    description:
      "Oferecemos garantia de 6 meses em motor e câmbio em todos os veículos. Pós-venda ativo para resolver qualquer imprevisto.",
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
        />
      </svg>
    ),
    title: "Financiamento Facilitado",
    description:
      "Trabalhamos com os principais bancos do mercado. Aprovação rápida, entrada flexível e parcelas que cabem no seu bolso.",
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
    ),
    title: "Inspeção Técnica",
    description:
      "Revisão completa de 100 pontos antes de cada venda. Mecânica, elétrica, funilaria e pintura verificadas por especialistas.",
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
        />
      </svg>
    ),
    title: "Aceite seu Usado",
    description:
      "Avaliamos seu veículo atual com preço justo e transparente. Use como entrada e facilite ainda mais a compra do seu próximo carro.",
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
        />
      </svg>
    ),
    title: "Atendimento Personalizado",
    description:
      "Consultores especializados para entender sua necessidade e encontrar o veículo ideal. Sem pressão, com transparência total.",
  },
];

export default function Differentials() {
  return (
    <section id="diferenciais" className="py-24 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block mb-3 text-brand-accent text-xs font-semibold uppercase tracking-widest">
            Por que escolher a Versa Motors
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-white mb-4">
            Nossos Diferenciais
          </h2>
          <p className="max-w-xl mx-auto text-brand-muted text-lg">
            Mais de 10 anos no mercado com credibilidade, transparência e
            compromisso com cada cliente.
          </p>
          <div className="mt-6 w-16 h-1 bg-brand-accent mx-auto rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentials.map((item) => (
            <div
              key={item.title}
              className="bg-brand-dark border border-white/5 rounded-lg p-6 hover:border-brand-accent/20 transition-colors duration-300 group"
            >
              <div className="text-brand-accent mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                {item.icon}
              </div>
              <h3 className="text-brand-white font-bold text-lg mb-2">
                {item.title}
              </h3>
              <p className="text-brand-muted text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
