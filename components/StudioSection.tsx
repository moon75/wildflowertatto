"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useLocale } from "@/lib/i18n";
import { sanityClient } from "@/lib/sanity";
import { urlFor } from "@/lib/sanityImage";

const ease = [0.22, 1, 0.36, 1] as const;
const defaultLink = "https://www.delftbluetattoo.nl";

// "About the studio" on the home page: title, studio photo, text and a button to the
// studio's website. Everything comes from the Studio document "About the studio";
// the section stays hidden until it has a photo or text.
export default function StudioSection() {
  const { t, locale } = useLocale();
  const [cms, setCms] = useState<any>(null);

  useEffect(() => {
    sanityClient.fetch(`*[_type == "studioSection"][0]`).then(setCms).catch(() => {});
  }, []);

  const lang = locale === "nl" ? "nl" : "en";
  const text: string = cms?.[`text_${lang}`] || cms?.text_en || "";
  if (!cms || cms.show === false || (!cms.image?.asset && !text)) return null;

  const heading = cms[`heading_${lang}`] || t("studio.heading");
  const button = cms[`button_${lang}`] || t("studio.button");
  const link = cms.link || defaultLink;
  const imageUrl = cms.image?.asset ? urlFor(cms.image).width(1600).auto("format").url() : null;

  return (
    <section className="bg-white border-t border-sage/10">
      <div className="px-6 py-16 md:py-24 max-w-4xl mx-auto text-center">
        <motion.h2
          style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
          className="text-sage leading-none"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
        >
          {heading}
        </motion.h2>
        <div className="mt-4 mx-auto h-px w-20 bg-sage/30" />

        {imageUrl && (
          <motion.div
            className="mt-10 overflow-hidden rounded-2xl shadow-soft"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
          >
            <img src={imageUrl} alt={cms.image.alt || heading} className="w-full h-auto object-cover" loading="lazy" />
          </motion.div>
        )}

        {text && (
          <div className="mt-10 space-y-5 text-ink/75 text-base md:text-[17px] leading-relaxed font-sans max-w-2xl mx-auto">
            {text.split(/\n\s*\n/).map((p, i) => (
              <motion.p
                key={i}
                className="whitespace-pre-line"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease, delay: i * 0.12 }}
              >
                {p}
              </motion.p>
            ))}
          </div>
        )}

        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease, delay: 0.2 }}
        >
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-sage text-white text-[11px] tracking-[0.28em] uppercase px-8 py-3.5 rounded-md hover:bg-sage-dark transition-colors"
          >
            {button}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
