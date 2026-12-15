// Which dictionary texts appear in the Studio's "Website text" document.
// Shared by the Studio schema (studio/sanity/schemas/siteText.ts), so keep it free of imports.

// Texts edited elsewhere in the Studio, or not shown on the site
const excluded = [
  /^tagline$/, // Site settings
  /^about\./, // About section
  /^studio\./, // About the studio (home page)
  /^faq\.[qa]\d+$/, // FAQ
  /^terms\.(intro|pol\d+(Text)?|dep\d+|dont\d+(Text)?)$/, // Terms & conditions
  /^book\.(step\dHeading|step1Intro|step2Text|step3Intro|step4Text|step5Text)$/, // How to book
  /^locale\./,
  /^cta\.bookNow$/,
  /^menu\.open$/,
  /^healedTattoos\.(previous|next)$/,
  /^footer\.mapAriaLabel$/,
];

export const isSiteTextKey = (key: string) => !excluded.some((re) => re.test(key));
