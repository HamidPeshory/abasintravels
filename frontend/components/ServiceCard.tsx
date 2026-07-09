import { type ReactNode } from "react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: ReactNode;
}

export default function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <div className="glass-card group relative flex flex-col rounded-2xl p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-primary/5 dark:hover:shadow-brand-primary/10 sm:p-8">
      {/* Icon */}
      <div className="mb-5 flex items-center justify-center w-14 h-14 rounded-xl bg-brand-primary/10 text-brand-primary transition-transform duration-300 group-hover:scale-110">
        {icon}
      </div>

      {/* Content */}
      <h3 className="mb-2 text-lg font-semibold text-text-primary">
        {title}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-text-secondary">
        {description}
      </p>

      {/* Subtle bottom accent */}
      <div className="mt-6 h-0.5 w-0 rounded-full bg-brand-primary transition-all duration-300 group-hover:w-full" />
    </div>
  );
}
