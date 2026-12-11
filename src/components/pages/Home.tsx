import type { Lang } from "@/content/types";
import { Hero } from "../sections/Hero";
import { Steps } from "../sections/Steps";
import { Services } from "../sections/Services";
import { Projects } from "../sections/Projects";
import { Impact } from "../sections/Impact";
import { Process } from "../sections/Process";
import { Faq } from "../sections/Faq";
import { Contact } from "../sections/Contact";
import { JsonLd } from "../JsonLd";

/** Home: solo lo profesional. La trayectoria vive en "Sobre mí". */
export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd lang={lang} />
      <Hero lang={lang} />
      <Steps lang={lang} />
      <Services lang={lang} />
      <Projects lang={lang} />
      <Impact lang={lang} />
      <Process lang={lang} />
      <Faq lang={lang} />
      <Contact lang={lang} />
    </>
  );
}
