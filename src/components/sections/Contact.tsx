import { contactFormConfig } from "@data/contact";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="relative py-28 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                {contactFormConfig.heading.split(" ")[0]}{" "}
                <span className="text-gradient-soft">
                  {contactFormConfig.heading.split(" ").slice(1).join(" ")}
                </span>
              </>
            }
            description={contactFormConfig.subheading}
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <Reveal delay={0.05}>
            <ContactInfo />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass rounded-[var(--radius-card)] p-6 shadow-lift sm:p-9">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
