import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Server, Wrench, Headset, LineChart,
  MapPin, Phone, Mail, AtSign, ShieldCheck
} from 'lucide-react';
import WhatsAppButton from './components/WhatsAppButton';
import Depoimentos from './components/Depoimentos';

function App() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const STAGGER: any = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const ITEM: any = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    },
  };

  return (
    <div className="w-full min-h-[100dvh] bg-[#09090b] text-zinc-50 overflow-x-hidden selection:bg-blue-500/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b-0 border-white/5 bg-[#09090b]/50 h-16 flex items-center justify-between px-6 md:px-12">
        <div className="font-bold text-lg tracking-tighter flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-600" />
          Bigodes Tech<span className="font-light text-zinc-400 hidden sm:inline-block ml-2 pl-2 border-l border-white/10 text-sm">Soluções Tecnológicas</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
          <a href="#sobre" className="hover:text-zinc-50 transition-colors">Sobre</a>
          <a href="#servicos" className="hover:text-zinc-50 transition-colors">Serviços</a>
          <a href="#equipe" className="hover:text-zinc-50 transition-colors">Equipe</a>
          <a href="#contato" className="hover:text-zinc-50 transition-colors">Contato</a>
        </div>
        <div>
          <a href="#contato" className="bg-zinc-50 text-zinc-950 px-5 py-2 rounded-full text-sm font-medium hover:scale-[0.98] transition-transform shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            Fale Conosco
          </a>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-4 md:px-12 max-w-7xl mx-auto flex flex-col gap-32">

        {/* HERO SECTION */}
        <motion.section
          className="w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center min-h-[75vh]"
          style={{ y: heroY, opacity: heroOpacity }}
          variants={STAGGER}
          initial="hidden"
          animate="show"
        >
          <div className="md:col-span-7 flex flex-col gap-8 z-10">
            <motion.div variants={ITEM} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 w-fit text-sm text-blue-400 font-medium">
              <Server size={16} /> Suporte Técnico
            </motion.div>

            <motion.h1 variants={ITEM} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-br from-zinc-100 to-zinc-600">
              Soluções rápidas para<br />
              <span className="text-zinc-50">o seu dia a dia.</span>
            </motion.h1>

            <motion.p variants={ITEM} className="text-lg md:text-xl text-zinc-400 max-w-[45ch] leading-relaxed font-light">
              Desde 2022 entregando serviço de qualidade e confiança na cidade de Rondonópolis - MT. Sua infraestrutura em alto nível 🚀.
            </motion.p>

            <motion.div variants={ITEM} className="flex gap-4 pt-4">
              <a href="#servicos" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-medium transition-colors hover:scale-[0.98] active:scale-95 duration-200">
                Nossos Serviços
              </a>
              <a href="#sobre" className="px-8 py-3 rounded-full font-medium text-zinc-300 hover:text-white transition-colors">
                Conheça a Bigode's
              </a>
            </motion.div>
          </div>

          <motion.div variants={ITEM} className="md:col-span-5 relative w-full aspect-square md:aspect-auto md:h-full flex items-center justify-center">
            {/* Visual Abstrato Azul */}
            <div className="w-full max-w-md aspect-square relative z-0">
              <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full" />
              <motion.div
                className="w-full h-full glass-panel rounded-[3rem] overflow-hidden relative flex items-center justify-center border border-blue-500/10"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              >
                <div className="w-3/4 h-3/4 rounded-[2rem] border border-zinc-800 bg-zinc-950 flex shadow-2xl relative overflow-hidden items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.15)_0%,transparent_70%)]" />
                  <Server size={80} className="text-blue-500/80" strokeWidth={1} />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.section>

        {/* SOBRE NÓS */}
        <motion.section
          id="sobre"
          className="w-full py-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={STAGGER}
        >
          <div className="max-w-4xl">
            <motion.h2 variants={ITEM} className="text-3xl md:text-5xl font-bold tracking-tight mb-8">Sobre a Bigode's Tech</motion.h2>
            <motion.p variants={ITEM} className="text-xl md:text-2xl text-zinc-400 font-light leading-relaxed">
              Somos uma empresa de tecnologia dedicada que atua com excelência prestando os mais variados serviços tecnológicos na cidade de <strong className="text-zinc-50 font-semibold">Rondonópolis - MT</strong>. Desde <strong className="text-zinc-50 font-semibold">2020</strong>, nosso foco tem sido entregar soluções precisas e confiáveis para nossos clientes, garantindo que a tecnologia seja sempre uma aliada da sua produtividade, e nunca um obstáculo.
            </motion.p>
          </div>
        </motion.section>

        {/* SERVIÇOS - BENTO GRID */}
        <motion.section
          id="servicos"
          className="w-full scroll-mt-24"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={STAGGER}
        >
          <div className="flex flex-col gap-4 mb-16 max-w-2xl">
            <motion.h2 variants={ITEM} className="text-3xl md:text-5xl font-bold tracking-tight">O que fazemos.</motion.h2>
            <motion.p variants={ITEM} className="text-zinc-400 text-lg">Oferecemos uma cobertura completa de TI para que você mantenha o foco naquilo que realmente importa.</motion.p>
          </div>

          <div className="flex flex-col gap-6 w-full">
            {/* Serviço 1 */}
            <motion.div variants={ITEM} className="glass-panel rounded-[2.5rem] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10 group overflow-hidden relative hover:border-blue-500/30 transition-colors duration-300">
              <div className="absolute right-0 top-0 w-72 h-72 bg-blue-500/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2 transition-all duration-700 opacity-0 group-hover:opacity-100 group-hover:scale-150" />
              <div className="z-10 bg-white/5 border border-white/10 w-16 h-16 shrink-0 rounded-full flex items-center justify-center text-zinc-50 group-hover:text-blue-400 group-hover:bg-blue-500/10 transition-colors duration-300">
                <Wrench size={32} />
              </div>
              <div className="z-10 group-hover:translate-x-2 transition-transform duration-300">
                <h3 className="text-2xl font-semibold mb-2 group-hover:text-blue-50 transition-colors duration-300">Manutenção Preventiva</h3>
                <p className="text-zinc-400 font-light max-w-3xl group-hover:text-zinc-300 transition-colors duration-300">Evite paradas não planejadas. A manutenção preventiva garante eficiência contínua e maior vida útil dos equipamentos. </p>
              </div>
            </motion.div>

            {/* Serviço 2 */}
            <motion.div variants={ITEM} className="glass-panel rounded-[2.5rem] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10 group overflow-hidden relative hover:border-blue-500/30 transition-colors duration-300">
              <div className="absolute inset-0 bg-blue-500/5 blur-[50px] rounded-full transition-opacity duration-700 opacity-0 group-hover:opacity-100" />
              <div className="z-10 bg-white/5 border border-white/10 w-16 h-16 shrink-0 rounded-full flex items-center justify-center text-blue-400 group-hover:text-blue-300 group-hover:bg-blue-500/10 transition-colors duration-300">
                <Headset size={32} />
              </div>
              <div className="z-10 group-hover:translate-x-2 transition-transform duration-300">
                <h3 className="text-2xl font-semibold mb-2 group-hover:text-blue-50 transition-colors duration-300">Suporte Técnico</h3>
                <p className="text-zinc-400 font-light text-base max-w-3xl group-hover:text-zinc-300 transition-colors duration-300">Respostas rápidas e precisas para resolver incidentes em sua operação diária.</p>
              </div>
            </motion.div>

            {/* Serviço 3 */}
            <motion.div variants={ITEM} className="glass-panel rounded-[2.5rem] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10 group overflow-hidden relative hover:border-blue-500/30 transition-colors duration-300">
              <div className="absolute right-0 bottom-0 w-72 h-72 bg-blue-500/10 blur-[60px] rounded-full translate-x-1/2 translate-y-1/2 transition-opacity duration-700 opacity-0 group-hover:opacity-100" />
              <div className="z-10 bg-white/5 border border-white/10 w-16 h-16 shrink-0 rounded-full flex items-center justify-center text-emerald-400 group-hover:text-blue-400 group-hover:bg-blue-500/10 transition-colors duration-300">
                <LineChart size={32} />
              </div>
              <div className="z-10 group-hover:translate-x-2 transition-transform duration-300">
                <h3 className="text-2xl font-semibold mb-2 group-hover:text-blue-50 transition-colors duration-300">Consultoria em TI</h3>
                <p className="text-zinc-400 font-light text-base max-w-3xl group-hover:text-zinc-300 transition-colors duration-300">Otimizamos o seu investimento ajudando a escolher a tecnologia correta para alavancar seu negócio.</p>
              </div>
            </motion.div>

            {/* Serviço 4 */}
            <motion.div variants={ITEM} className="glass-panel rounded-[2.5rem] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10 group overflow-hidden relative hover:border-blue-500/30 transition-colors duration-300">
              <div className="absolute left-0 bottom-0 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full -translate-x-1/2 translate-y-1/2 transition-opacity duration-700 opacity-0 group-hover:opacity-100" />
              <div className="z-10 bg-white/5 border border-white/10 w-16 h-16 shrink-0 rounded-full flex items-center justify-center text-fuchsia-400 group-hover:text-blue-400 group-hover:bg-blue-500/10 transition-colors duration-300">
                <ShieldCheck size={32} />
              </div>
              <div className="z-10 group-hover:translate-x-2 transition-transform duration-300">
                <h3 className="text-2xl font-semibold mb-2 group-hover:text-blue-50 transition-colors duration-300">Segurança & Infraestrutura</h3>
                <p className="text-zinc-400 font-light max-w-3xl text-base group-hover:text-zinc-300 transition-colors duration-300">Estruturamento de redes e implementação de defesas digitais para blindar os dados da sua empresa contra ameaças.</p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* TÉCNICOS / EQUIPE */}
        <motion.section
          id="tecnicos"
          className="w-full pt-16 scroll-mt-24 border-t border-white/5"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={STAGGER}
        >
          <motion.div variants={ITEM} className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Nossos Técnicos</h2>
            <p className="text-zinc-400 text-lg">A capacidade e dedicação das mentes brilhantes por trás de nossas operações.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full">
            {/* Profile 1 */}
            <motion.div variants={ITEM} className="glass-panel rounded-3xl p-8 flex items-center gap-6 group hover:border-blue-500/30 transition-colors">
              <div className="w-20 h-20 rounded-full bg-zinc-800 border border-zinc-700 shrink-0 flex items-center justify-center text-2xl font-bold text-zinc-400 group-hover:text-zinc-50 transition-colors shadow-inner">
                AB
              </div>
              <div>
                <h4 className="text-2xl font-bold mb-1">Ana Beatriz Almeida</h4>
                <p className="text-blue-400 text-sm font-medium mb-1">CEO e Analista de Sistemas Jr</p>
                <p className="text-zinc-500 text-sm">Especialista em atendimento ao cliente e responsável pelo setor administrativo</p>
              </div>
            </motion.div>

            {/* Profile 2 */}
            <motion.div variants={ITEM} className="glass-panel rounded-3xl p-8 flex items-center gap-6 group hover:border-blue-500/30 transition-colors">
              <div className="w-20 h-20 rounded-full bg-zinc-800 border border-zinc-700 shrink-0 flex items-center justify-center text-2xl font-bold text-zinc-400 group-hover:text-zinc-50 transition-colors shadow-inner">
                CE
              </div>
              <div>
                <h4 className="text-2xl font-bold mb-1">Carlos Eduardo Rodrigues</h4>
                <p className="text-blue-400 text-sm font-medium mb-1">CEO e Analista de Sistemas Sênior</p>
                <p className="text-zinc-500 text-sm">Especialista em Análise de Sistemas, atendimento ao cliente (suporte técnico N3) e responsável técnico pelos serviços de consultoria em TI e infraestrutura.</p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* DEPOIMENTOS */}
        <Depoimentos />

        {/* CONTATO & ENDEREÇO */}
        <motion.section
          id="contato"
          className="w-full pt-16 scroll-mt-24"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={STAGGER}
        >
          <div className="glass-panel rounded-[3rem] p-12 md:p-16 flex flex-col md:flex-row gap-12 justify-between isolate relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[100px] rounded-full translate-x-1/3 -translate-y-1/3 -z-10" />

            <div className="max-w-md">
              <motion.h2 variants={ITEM} className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">Fale conosco, nós cuidamos da parte tecnológica.</motion.h2>
              <motion.p variants={ITEM} className="text-zinc-400 text-lg mb-8">Entre em contato e descubra como nossos serviços de TI pode ajudar no seu negócio.</motion.p>
            </div>

            <div className="flex flex-col gap-8 text-base">
              <motion.div variants={ITEM} className="flex items-center gap-5 text-zinc-300">
                <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-400 shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-sm text-zinc-500">Telefone / WhatsApp</div>
                  <div className="font-semibold text-lg text-zinc-50">66 99924-8283</div>
                </div>
              </motion.div>

              <motion.div variants={ITEM} className="flex items-center gap-5 text-zinc-300">
                <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-400 shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-sm text-zinc-500">E-mail</div>
                  <div className="font-semibold text-lg text-zinc-50">bigodestech2@gmail.com</div>
                </div>
              </motion.div>

              <motion.div variants={ITEM} className="flex items-center gap-5 text-zinc-300">
                <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-400 shrink-0">
                  <AtSign size={20} />
                </div>
                <div>
                  <div className="text-sm text-zinc-500">Instagram</div>
                  <div className="font-semibold text-lg text-zinc-50">@bigodes_tech</div>
                </div>
              </motion.div>

              <motion.div variants={ITEM} className="flex items-center gap-5 text-zinc-300">
                <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-400 shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-sm text-zinc-500">Endereço</div>
                  <div className="font-semibold text-lg text-zinc-50 leading-snug">Rua Bélem, Jr Tropical N° 1102<br />Rondonópolis - MT</div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

      </main>

      {/* Footer Minimalista */}
      <footer className="w-full py-12 border-t border-white/5 text-center text-zinc-500 text-xs flex flex-col gap-2 items-center justify-center">
        <div>Bigodes Tech - Soluções Tecnológicas</div>
        <div>&copy; {new Date().getFullYear()} Bigode's Tech. Todos os direitos reservados.</div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}

export default App;
