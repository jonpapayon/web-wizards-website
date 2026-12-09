import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problema } from "@/components/Problema";
import { Sistema } from "@/components/Sistema";
import { Demo } from "@/components/Demo";
import { Metodo } from "@/components/Metodo";
import { Sectores } from "@/components/Sectores";
import { Cierre } from "@/components/Cierre";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Problema />
        <Sistema />
        <Demo />
        <Metodo />
        <Sectores />
      </main>
      <Cierre />
      <Reveal />
    </>
  );
}
