import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Clientes } from "@/components/sections/clientes";
import { Contato } from "@/components/sections/contato";
import { Hero } from "@/components/sections/hero";
import { Metodo } from "@/components/sections/metodo";
import { NosFazemos } from "@/components/sections/nos-fazemos";
import { Parceiros } from "@/components/sections/parceiros";
import { QuandoNosChamar } from "@/components/sections/quando-nos-chamar";
import { QuemFaz } from "@/components/sections/quem-faz";
import { QuemSomos } from "@/components/sections/quem-somos";
import { PersonJsonLd } from "@/components/seo/structured-data";

export default function Home() {
  return (
    <>
      <PersonJsonLd />
      <Navbar />

      <main id="conteudo" className="flex-1">
        <Hero />
        <QuemSomos />
        <NosFazemos />
        <QuandoNosChamar />
        <Metodo />
        <Clientes />
        <Parceiros />
        <QuemFaz />
        <Contato />
      </main>

      <Footer />
    </>
  );
}
