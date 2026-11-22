import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Cases } from "@/components/sections/cases";
import { Clientes } from "@/components/sections/clientes";
import { Contato } from "@/components/sections/contato";
import { Embalagens } from "@/components/sections/embalagens";
import { Experiencia } from "@/components/sections/experiencia";
import { Hero } from "@/components/sections/hero";
import { Metodo } from "@/components/sections/metodo";
import { Movimento } from "@/components/sections/movimento";
import { Parceiros } from "@/components/sections/parceiros";
import { QuandoNosChamar } from "@/components/sections/quando-nos-chamar";
import { QuemSomos } from "@/components/sections/quem-somos";
import { Solucoes } from "@/components/sections/solucoes";
import { PersonJsonLd } from "@/components/seo/structured-data";

export default function Home() {
  return (
    <>
      <PersonJsonLd />
      <Navbar />

      {/* Ordem espelha `sections` em site-config.ts. `overflow-x-clip` corta
          os deslocamentos das animações de entrada sem criar barra de rolagem
          (e sem quebrar position: sticky, ao contrário de overflow-hidden). */}
      <main id="conteudo" className="flex-1 overflow-x-clip">
        <Hero />
        <Clientes />
        <QuemSomos />
        <Solucoes />
        <Embalagens />
        <QuandoNosChamar />
        <Cases />
        <Experiencia />
        <Metodo />
        <Movimento />
        <Parceiros />
        <Contato />
      </main>

      <Footer />
    </>
  );
}
