import { CONFIG } from "../config";
import { Section } from "./ui";
export default function IntroductionVideo() {
  return (
    <Section title="ANTES DE COMEÇARES, ASSISTE A ESTA INTRODUÇÃO.">
      <div className="mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-3xl border border-gold/40 shadow-[0_0_60px_rgba(212,175,55,.2)]">
        <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${CONFIG.videoId}?rel=0`} title="Introdução ao IMPÉRIO DIGITAL" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
      </div>
    </Section>
  );
}
