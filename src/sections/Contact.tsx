import { useEffect, useMemo, useRef, useState } from "react";
import { Mail, Phone } from "lucide-react";
import { GithubMark, LinkedinMark } from "@/components/BrandIcons";
import { HoverReel, type ReelProject } from "@/components/ui/hover-reel";
import { contact, contactChannels } from "@/data/contact";
import { useReveal } from "@/hooks/useReveal";
import { SectionHeading } from "@/components/SectionHeading";

const icons = {
  email: Mail,
  phone: Phone,
  github: GithubMark,
  linkedin: LinkedinMark,
} as const;

export function Contact() {
  const ref = useReveal<HTMLElement>();
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(null), 2200);
    } catch {
      setCopied(null);
    }
  };

  const reelChannels = useMemo<ReelProject[]>(
    () =>
      contactChannels.map((channel) => {
        const Icon = icons[channel.id as keyof typeof icons] ?? Mail;
        return {
          id: channel.id,
          title: channel.label,
          label: channel.value,
          href: channel.href,
          qrValue: channel.href ?? channel.value,
          copyValue: channel.copyValue,
          external: channel.external,
          icon: <Icon size={17} strokeWidth={1.5} />,
        };
      }),
    [],
  );

  return (
    <section id="contact" ref={ref} className="section border-t border-line">
      <div className="shell">
        <SectionHeading eyebrow={contact.eyebrow} lines={contact.headlineLines}>
          <p className="body-lg mt-8 max-w-xl" data-reveal="up">
            {contact.supporting}
          </p>
        </SectionHeading>

        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5" data-reveal="up">
            <a
              href={`mailto:${contact.email}`}
              className="ulink break-all font-sans text-[clamp(1.35rem,2.6vw,2.1rem)] font-normal leading-[1.35] text-paper"
            >
              {contact.email}
            </a>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              Prefer a direct line? Call, message, or hover any contact row to scan its QR code — I&apos;m based in
              Tamil Nadu, India.
            </p>
          </div>

          <div className="md:col-span-7">
            <HoverReel
              projects={reelChannels}
              theme="night"
              copiedId={copied}
              onCopy={copy}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
