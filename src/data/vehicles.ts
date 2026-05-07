export interface Vehicle {
  id: number;
  brand: string;
  model: string;
  year: number;
  km: number;
  price: number;
  image: string;
  badge?: string;
}

export const vehicles: Vehicle[] = [
  {
    id: 1,
    brand: "Toyota",
    model: "Corolla XEi",
    year: 2022,
    km: 28000,
    price: 142900,
    image: "/cars/corolla.jpg",
    badge: "Destaque",
  },
  {
    id: 2,
    brand: "Honda",
    model: "Civic EXL",
    year: 2021,
    km: 41000,
    price: 138500,
    image: "/cars/civic.jpg",
  },
  {
    id: 3,
    brand: "Volkswagen",
    model: "Jetta Highline",
    year: 2023,
    km: 12000,
    price: 168000,
    image: "/cars/jetta.jpg",
    badge: "Novo",
  },
  {
    id: 4,
    brand: "Hyundai",
    model: "Creta Prestige",
    year: 2022,
    km: 35000,
    price: 129900,
    image: "/cars/creta.jpg",
  },
  {
    id: 5,
    brand: "Chevrolet",
    model: "Onix Plus Premier",
    year: 2023,
    km: 18000,
    price: 98500,
    image: "/cars/onix.jpg",
    badge: "Oportunidade",
  },
  {
    id: 6,
    brand: "Jeep",
    model: "Compass Limited",
    year: 2021,
    km: 52000,
    price: 155000,
    image: "/cars/compass.jpg",
  },
];
