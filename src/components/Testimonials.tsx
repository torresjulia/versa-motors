const testimonials = [
  {
    name: "Carlos Mendes",
    role: "Empresário",
    text: "Comprei meu Corolla na Versa Motors e foi a melhor experiência que já tive numa revenda. Transparência total, sem surpresas. O carro veio exatamente como descrito.",
    stars: 5,
    initials: "CM",
  },
  {
    name: "Fernanda Oliveira",
    role: "Médica",
    text: "Precisava de um carro confiável e com bom histórico. A equipe me ajudou a encontrar o Creta perfeito. Financiamento aprovado em menos de 24h. Recomendo demais!",
    stars: 5,
    initials: "FO",
  },
  {
    name: "Ricardo Santos",
    role: "Engenheiro",
    text: "Já é o segundo carro que compro aqui. A garantia de 6 meses é real — tive um problema pequeno e resolveram sem custo nenhum. Isso é credibilidade.",
    stars: 5,
    initials: "RS",
  },
  {
    name: "Juliana Costa",
    role: "Professora",
    text: "Achei que seria difícil financiar, mas o consultor me orientou em tudo. Saí com meu Onix no mesmo dia. Atendimento humano e sem pressão.",
    stars: 5,
    initials: "JC",
  },
  {
    name: "Marcos Alves",
    role: "Autônomo",
    text: "Dei meu carro como entrada e o processo foi super simples. Avaliação justa, documentação rápida. Estou muito satisfeito com o Jetta que comprei.",
    stars: 5,
    initials: "MA",
  },
  {
    name: "Patrícia Lima",
    role: "Advogada",
    text: "Pesquisei muito antes de decidir. A Versa Motors foi a única que me passou toda a documentação do veículo sem eu precisar pedir. Isso faz toda a diferença.",
    stars: 5,
    initials: "PL",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? "text-brand-accent" : "text-brand-muted/30"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block mb-3 text-brand-accent text-xs font-semibold uppercase tracking-widest">
            O que dizem nossos clientes
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-white mb-4">
            Depoimentos
          </h2>
          <p className="max-w-xl mx-auto text-brand-muted text-lg">
            Mais de 500 clientes satisfeitos. Veja o que eles falam sobre a
            experiência de comprar na Versa Motors.
          </p>
          <div className="mt-6 w-16 h-1 bg-brand-accent mx-auto rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="bg-brand-dark border border-white/5 rounded-lg p-6 flex flex-col gap-4 hover:border-brand-accent/20 transition-colors duration-300"
            >
              <StarRating count={t.stars} />
              <p className="text-brand-muted text-sm leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>
              <footer className="flex items-center gap-3 pt-2 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent font-bold text-sm flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <cite className="not-italic text-brand-white font-semibold text-sm">
                    {t.name}
                  </cite>
                  <p className="text-brand-muted text-xs">{t.role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
