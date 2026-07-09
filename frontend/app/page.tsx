import { Plane, Star, FileCheck, Car, Building2, ShieldCheck } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";

const services = [
  {
    title: "Airline Tickets",
    description:
      "Competitive rates on domestic and international flight bookings. We find the best routes and prices for your travel needs.",
    icon: <Plane className="w-7 h-7" strokeWidth={1.5} />,
  },
  {
    title: "Star Umrah",
    description:
      "Premium Umrah packages with 5-star hotel accommodation, guided ziyarat, and complete spiritual journey management.",
    icon: <Star className="w-7 h-7" strokeWidth={1.5} />,
  },
  {
    title: "Umrah Visa",
    description:
      "Fast and reliable Umrah visa processing with complete documentation support and hassle-free approval.",
    icon: <FileCheck className="w-7 h-7" strokeWidth={1.5} />,
  },
  {
    title: "Holy City Transport",
    description:
      "Comfortable and punctual ground transportation in Makkah and Madinah. Airport transfers and intercity travel.",
    icon: <Car className="w-7 h-7" strokeWidth={1.5} />,
  },
  {
    title: "Hotel Reservations",
    description:
      "Best rates at handpicked hotels worldwide. From budget-friendly to luxury stays across the globe.",
    icon: <Building2 className="w-7 h-7" strokeWidth={1.5} />,
  },
  {
    title: "Travel Insurance",
    description:
      "Embassy-compliant travel insurance required for foreign visa applications. Comprehensive coverage for peace of mind.",
    icon: <ShieldCheck className="w-7 h-7" strokeWidth={1.5} />,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0d9488] via-[#0f766e] to-[#134e4a]">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(245,158,11,0.15),_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(255,255,255,0.08),_transparent_50%)]" />
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/5" />
          <div className="absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-white/5" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Discover the World
              <span className="block text-brand-accent-light">with Abasin Travels</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
              Your trusted partner for seamless travel experiences. From sacred Umrah
              journeys to worldwide adventures — we make every trip unforgettable.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-brand-primary-dark shadow-lg transition-all duration-300 hover:bg-brand-accent-light hover:text-white hover:shadow-xl"
              >
                Get in Touch
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center rounded-xl border-2 border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white/10"
              >
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center">
            <span className="inline-block rounded-full bg-brand-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-primary">
              What We Offer
            </span>
            <h2 className="mt-4 text-3xl font-bold text-text-primary sm:text-4xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-text-secondary">
              Comprehensive travel solutions tailored to your needs. Quality service,
              competitive prices, and unforgettable experiences.
            </p>
          </div>

          {/* Services Grid */}
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
