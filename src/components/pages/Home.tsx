import type { Lang } from "@/content/types";
import { Hero } from "../sections/Hero";
import { Steps } from "../sections/Steps";
import { Services } from "../sections/Services";
import { Story } from "../story/Story";
import { Values } from "../sections/Values";
import { Projects } from "../sections/Projects";
import { Numbers } from "../sections/Numbers";
import { Process } from "../sections/Process";
import { Faq } from "../sections/Faq";
import { Contact } from "../sections/Contact";
import { JsonLd } from "../JsonLd";

export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd lang={lang} />
      <Hero lang={lang} />
      <Steps lang={lang} />
      <Services lang={lang} />
      <Story lang={lang} />
      <Values lang={lang} />
      <Projects lang={lang} />
      <Numbers lang={lang} />
      <Process lang={lang} />
      <Faq lang={lang} />
      <Contact lang={lang} />
    </>
  );
}
