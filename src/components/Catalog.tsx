import { vehicles } from "@/data/vehicles";
import VehicleCard from "./VehicleCard";

export default function Catalog() {
  return (
    <section id="catalogo" className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block mb-3 text-brand-accent text-xs font-semibold uppercase tracking-widest">
            Nossos Veículos
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-white mb-4">
            Catálogo de Seminovos
          </h2>
          <p className="max-w-xl mx-auto text-brand-muted text-lg">
            Todos os veículos passam por inspeção técnica completa antes de
            entrar no nosso estoque.
          </p>
          <div className="mt-6 w-16 h-1 bg-brand-accent mx-auto rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20ver%20mais%20opções%20do%20catálogo."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-brand-accent/40 hover:border-brand-accent text-brand-accent hover:text-brand-white hover:bg-brand-accent font-semibold text-sm px-8 py-3 rounded transition-all duration-200"
          >
            Ver mais opções no WhatsApp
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
        </div>
      </div>
    </section>
  );
}
