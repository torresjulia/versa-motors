import type { Vehicle } from "@/data/vehicles";

interface VehicleCardProps {
  vehicle: Vehicle;
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const formattedPrice = vehicle.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
  });

  const formattedKm = vehicle.km.toLocaleString("pt-BR");

  const whatsappMessage = encodeURIComponent(
    `Olá! Tenho interesse no ${vehicle.brand} ${vehicle.model} ${vehicle.year}. Poderia me passar mais informações?`
  );
  const whatsappUrl = `https://wa.me/5511999999999?text=${whatsappMessage}`;

  return (
    <article className="group bg-brand-dark border border-white/5 rounded-lg overflow-hidden hover:border-brand-accent/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-accent/10">
      {/* Image area */}
      <div className="relative aspect-[16/10] bg-brand-gray overflow-hidden">
        {/* Placeholder car silhouette */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            className="w-24 h-24 text-white/10"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
          </svg>
        </div>

        {/* Badge */}
        {vehicle.badge && (
          <span className="absolute top-3 left-3 bg-brand-accent text-white text-xs font-bold px-2.5 py-1 rounded uppercase tracking-wide">
            {vehicle.badge}
          </span>
        )}

        {/* Year overlay */}
        <span className="absolute bottom-3 right-3 bg-black/70 text-brand-white text-xs font-semibold px-2 py-1 rounded">
          {vehicle.year}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-3">
          <p className="text-brand-muted text-xs font-medium uppercase tracking-wider mb-0.5">
            {vehicle.brand}
          </p>
          <h3 className="text-brand-white font-bold text-lg leading-tight">
            {vehicle.model}
          </h3>
        </div>

        {/* Details */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5 text-brand-muted text-sm">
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
                strokeWidth={1.5}
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
              />
            </svg>
            <span>{formattedKm} km</span>
          </div>
          <div className="flex items-center gap-1.5 text-brand-muted text-sm">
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
                strokeWidth={1.5}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span>{vehicle.year}</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-brand-muted text-xs mb-0.5">Preço</p>
            <p className="text-brand-accent font-black text-xl">
              {formattedPrice}
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-accent hover:bg-brand-accent-dark text-white text-sm font-semibold px-4 py-2 rounded transition-colors duration-200"
          >
            Tenho interesse
          </a>
        </div>
      </div>
    </article>
  );
}
