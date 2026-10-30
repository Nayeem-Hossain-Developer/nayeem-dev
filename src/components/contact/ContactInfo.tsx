import { contactChannels } from "@data/contact";
import { siteConfig } from "@data/site";

export function ContactInfo() {
  return (
    <div className="space-y-4">
      {contactChannels.map((channel) => (
        <a
          key={channel.label}
          href={channel.href}
          target={channel.href.startsWith("http") ? "_blank" : undefined}
          rel={channel.href.startsWith("http") ? "noreferrer noopener" : undefined}
          className="group flex items-start gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-white/[0.05]"
        >
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 to-cyan-400/15 font-mono text-xs font-semibold text-cyan-300">
            {channel.label.slice(0, 2).toUpperCase()}
          </span>
          <span>
            <span className="block text-xs uppercase tracking-[0.16em] text-faint">
              {channel.label}
            </span>
            <span className="mt-1 block text-sm font-medium text-fg transition-colors group-hover:text-cyan-200">
              {channel.value}
            </span>
            <span className="mt-1.5 block text-xs leading-relaxed text-muted">
              {channel.description}
            </span>
          </span>
        </a>
      ))}

      <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] p-5">
        <p className="text-sm font-medium text-emerald-300">{siteConfig.availability}</p>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          Currently taking on new work from {siteConfig.location.split("·")[0].trim()} and
          international teams. Typical response time: under 24 hours.
        </p>
      </div>
    </div>
  );
}
