import { Phone, Mail, User, MessageSquare } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const contactInfo = [
  {
    icon: <User className="h-5 w-5" />,
    label: "Name",
    value: "Irfan Ahmad Jaleel",
  },
  {
    icon: <Phone className="h-5 w-5" />,
    label: "Phone",
    value: "+92 333 9105205",
    href: "https://wa.me/923339105205",
    external: true,
  },
  {
    icon: <Mail className="h-5 w-5" />,
    label: "Email",
    value: "seeyou@abasintravels.com",
    href: "mailto:seeyou@abasintravels.com",
  },
];

export const metadata = {
  title: "Contact Us | Abasin Travels",
  description:
    "Get in touch with Abasin Travels. Inquire about our travel services including Umrah packages, airline tickets, visa processing, and more.",
};

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0d9488] via-[#0f766e] to-[#134e4a] py-16 sm:py-20">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(245,158,11,0.15),_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(255,255,255,0.08),_transparent_50%)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80">
              Get in Touch
            </span>
            <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Contact Us
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
              Have a question or ready to start planning your journey? Reach out to us
              and we&apos;ll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Left Column — Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-text-primary">Contact Information</h2>
              <p className="mt-3 text-text-secondary">
                Feel free to reach out through any of the following channels. We&apos;re here
                to help you plan the perfect trip.
              </p>

              <div className="mt-8 space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-muted">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="mt-0.5 inline-block text-text-primary transition-colors duration-200 hover:text-brand-primary"
                        >
                          {item.value}
                          {item.external && (
                            <span className="ml-1 text-xs text-text-muted">(WhatsApp)</span>
                          )}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-text-primary">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Info */}
              <div className="glass-card mt-10 rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-5 w-5 text-brand-primary" />
                  <h3 className="font-semibold text-text-primary">Why Contact Us?</h3>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-text-secondary">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-primary" />
                    Customized travel packages tailored to your budget
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-primary" />
                    Expert guidance on visa requirements and documentation
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-primary" />
                    24/7 support during your travel
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-primary" />
                    Best price guarantee on all services
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column — Contact Form */}
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-text-primary">Send an Inquiry</h2>
              <p className="mt-3 text-sm text-text-secondary">
                Fill out the form below and we&apos;ll respond within 24 hours.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
