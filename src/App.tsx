import AuthorSection from "./components/AuthorSection";
import BenefitsSection from "./components/BenefitsSection";
import BonusesSection from "./components/BonusesSection";
import EbookContents from "./components/EbookContents";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import IntroductionVideo from "./components/IntroductionVideo";
import OfferSection from "./components/OfferSection";
export default function App() {
  return (<><Header /><main><HeroSection /><IntroductionVideo /><BenefitsSection /><EbookContents /><BonusesSection /><AuthorSection /><OfferSection /><FAQSection /></main><Footer /></>);
}
