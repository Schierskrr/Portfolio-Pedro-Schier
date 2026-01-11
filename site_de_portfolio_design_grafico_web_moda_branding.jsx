export default function Portfolio() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 px-6 md:px-20 py-20 font-sans">
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-32">
        <span className="text-sm tracking-widest uppercase text-neutral-400">
          Pedro Schier · Portfolio
        </span>
        <h1 className="text-4xl md:text-7xl font-light tracking-tight mt-4 mb-8">
          Design que constrói <br /> marcas com clareza
        </h1>
        <p className="text-lg text-neutral-400 max-w-2xl mb-10">
          Sou designer gráfico, web, moda e branding. Crio soluções visuais
          limpas, estratégicas e funcionais para marcas que buscam identidade,
          posicionamento e consistência.
        </p>
        <div className="flex gap-4">
          <a
            href="#projetos"
            className="px-6 py-3 bg-white text-neutral-900 text-sm rounded-full hover:opacity-80 transition"
          >
            Ver projetos
          </a>
          <a
            href="#contato"
            className="px-6 py-3 border border-neutral-700 text-sm rounded-full hover:bg-neutral-900 transition"
          >
            Entrar em contato
          </a>
        </div>
      </header>

      {/* Projects */}
      <section id="projetos" className="max-w-6xl mx-auto mb-32">
        <h2 className="text-2xl font-medium mb-16">Projetos Selecionados</h2>

        <div className="grid gap-24">
          {/* Belief Basic */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-xl font-medium mb-3">Belief Basic</h3>
              <p className="text-neutral-400 max-w-xl mb-4">
                Desenvolvimento do site da Belief Basic com foco em
                simplicidade, identidade forte e estética clean. Navegação
                intuitiva e visual alinhado ao conceito contemporâneo do basic.
              </p>
              <p className="text-sm text-neutral-500 mb-6">
                Web Design · Direção Visual
              </p>
              <a
                href="https://beliefbasic.com.br/"
                target="_blank"
                className="text-sm underline underline-offset-4 hover:text-white transition"
              >
                Acessar site
              </a>
            </div>
            <img
              src="/belief-basic.jpg"
              alt="Projeto Belief Basic"
              className="rounded-2xl object-cover w-full h-[420px]"
            />
          </div>

          {/* Sixdry */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-xl font-medium mb-3">Sixdry</h3>
              <p className="text-neutral-400 max-w-xl mb-4">
                Criação de site e designs para a marca Sixdry, unindo identidade
                moderna, consistência visual e comunicação direta com o público.
                O projeto explora design clean aliado a elementos fortes de
                branding.
              </p>
              <p className="text-sm text-neutral-500 mb-6">
                Web Design · Design Gráfico · Branding
              </p>
              <a
                href="https://sixdry.lojavirtualnuvem.com.br/"
                target="_blank"
                className="text-sm underline underline-offset-4 hover:text-white transition"
              >
                Acessar site
              </a>
            </div>
            <img
              src="/sixdry.jpg"
              alt="Projeto Sixdry"
              className="rounded-2xl object-cover w-full h-[420px] bg-neutral-900"
            />
          </div>

          {/* Lars */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-xl font-medium mb-3">Lars</h3>
              <p className="text-neutral-400 max-w-xl mb-4">
                Desenvolvimento de site institucional para a marca Lars,
                priorizando clareza, organização da informação e uma estética
                minimalista para fortalecer o posicionamento digital da marca.
              </p>
              <p className="text-sm text-neutral-500 mb-6">Web Design</p>
              <a
                href="https://www.larscollection.com/"
                target="_blank"
                className="text-sm underline underline-offset-4 hover:text-white transition"
              >
                Acessar site
              </a>
            </div>
            <img
              src="/lars.jpg"
              alt="Projeto Lars"
              className="rounded-2xl object-cover w-full h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="max-w-6xl mx-auto mb-32">
        <h2 className="text-2xl font-medium mb-16">Processo Criativo</h2>
        <div className="grid md:grid-cols-4 gap-10">
          {[
            ["Briefing", "Imersão na marca, objetivos e público."],
            ["Conceito", "Definição da direção visual e referências."],
            ["Desenvolvimento", "Criação focada em identidade e funcionalidade."],
            ["Entrega", "Refino final e consistência visual."],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="p-6 bg-neutral-900 rounded-2xl border border-neutral-800"
            >
              <h4 className="font-medium mb-2">{title}</h4>
              <p className="text-sm text-neutral-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <footer
        id="contato"
        className="max-w-6xl mx-auto border-t border-neutral-800 pt-16"
      >
        <h2 className="text-2xl font-medium mb-6">Contato</h2>
        <p className="text-neutral-400 max-w-xl mb-10">
          Disponível para projetos freelance, parcerias e desenvolvimento de
          marcas. Vamos criar algo alinhado à sua identidade.
        </p>

        <div className="space-y-4 text-neutral-300">
          <p>
            <span className="text-neutral-500">Telefone:</span>{" "}
            <a
              href="tel:+5541999570990"
              className="hover:text-white transition"
            >
              +55 41 99957-0990
            </a>
          </p>
          <p>
            <span className="text-neutral-500">Email:</span>{" "}
            <a
              href="mailto:pedroschier001@gmail.com"
              className="hover:text-white transition"
            >
              pedroschier001@gmail.com
            </a>
          </p>
          <p>
            <span className="text-neutral-500">Instagram:</span>{" "}
            <a
              href="https://instagram.com/schierskrr"
              target="_blank"
              className="hover:text-white transition"
            >
              @schierskrr
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
