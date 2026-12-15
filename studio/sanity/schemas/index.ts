import { siteSettings } from "./siteSettings";
import { aboutSection } from "./aboutSection";
import { specializationsSection } from "./specializationsSection";
import { servicesSection } from "./servicesSection";
import { aftercarePage } from "./aftercarePage";
import { faqPage } from "./faqPage";
import { termsPage } from "./termsPage";
import { bookPage } from "./bookPage";
import { portfolioImage } from "./portfolioImage";
import { studioSection } from "./studioSection";
import { siteText, localizedString, localizedText } from "./siteText";

export const schema = {
  types: [siteText, localizedString, localizedText, studioSection, siteSettings, aboutSection, specializationsSection, servicesSection, aftercarePage, faqPage, termsPage, bookPage, portfolioImage],
};
