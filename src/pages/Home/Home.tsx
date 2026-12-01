import type { Language } from "../../components/layout/Header/Header";

interface HomeProps {
  lang: Language;
}

export const Home = ({ lang }: HomeProps) => {
  return (
    <section>
      <h1>{lang === "de" ? "Willkommen" : "Welcome"}</h1>
    </section>
  );
};