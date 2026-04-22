import { useState } from "react";
import { motion } from "framer-motion";

// ============================================================
// CONFIGURAÇÃO — substitua pelos depoimentos reais
// ============================================================
const depoimentos = [
  {
    nome: "Ana Paula S.",
    bairro: "Jardim Tropical",
    servico: "Formatação de notebook",
    texto:
      "Levei meu notebook para formatar, em menos de 2 horas ficou pronto. Atendimento super rápido, honesto e com preço justo.",
    estrelas: 5,
  },
  {
    nome: "Carlos M.",
    bairro: "Centro",
    servico: "Troca de peça",
    texto:
      "Meu computador estava travando muito. Eles identificaram o problema na hora, trocaram o HD por SSD e agora roda tudo na velocidade. Recomendo demais!",
    estrelas: 5,
  },
  {
    nome: "Fernanda R.",
    bairro: "Residencial Florença",
    servico: "Remoção de vírus",
    texto:
      "Meu PC estava com vírus. Me atenderam no mesmo dia, resolveram tudo e ainda me ensinaram a me proteger. Pessoal super paciente, muito profissionais!!!",
    estrelas: 5,
  },
  {
    nome: "Roberto L.",
    bairro: "Parque Universitário",
    servico: "Manutenção preventiva",
    texto:
      "Levei meu notebook para uma revisão geral. Serviço completo e bem feito. Voltou funcionando perfeitamente. Otimo trabalho! Pessoal de confiança",
    estrelas: 5,
  },
];
// ============================================================

function Estrelas({ qtd }: { qtd: number }) {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill={i < qtd ? "#3b82f6" : "#3f3f46"}
          className="drop-shadow-sm"
        >
          <path d="M8 1l1.85 3.75L14 5.61l-3 2.92.71 4.14L8 10.77l-3.71 1.9.71-4.14L2 5.61l4.15-.86z" />
        </svg>
      ))}
    </div>
  );
}

function Initials({ nome }: { nome: string }) {
  const partes = nome.trim().split(" ");
  const iniciais = partes.length >= 2
    ? partes[0][0] + partes[1][0]
    : partes[0].slice(0, 2);
  return iniciais.toUpperCase();
}

const coresAtv = [
  "bg-blue-500/10 text-blue-400 border-blue-500/20", 
  "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", 
  "bg-rose-500/10 text-rose-400 border-rose-500/20", 
  "bg-purple-500/10 text-purple-400 border-purple-500/20"
];

export default function Depoimentos() {
  const [ativo, setAtivo] = useState(0);

  const anterior = () => setAtivo((a) => (a - 1 + depoimentos.length) % depoimentos.length);
  const proximo = () => setAtivo((a) => (a + 1) % depoimentos.length);

  const STAGGER: any = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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
    <motion.section
      className="w-full pt-16 scroll-mt-24"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      variants={STAGGER}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-0">
        {/* Cabeçalho Refinado */}
        <motion.div variants={ITEM} className="flex flex-col gap-4 mb-16 max-w-2xl text-left md:text-center md:mx-auto items-start md:items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 w-fit text-sm text-blue-400 font-medium">
             Nossos Clientes
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-50 leading-tight">
            A satisfação reflete<br className="hidden md:block"/> nosso excelente serviço.
          </h2>
          <p className="text-zinc-400 text-lg">
            Mais de 200 atendimentos realizados com sucesso em Rondonópolis e região. Veja a experiência de quem já confiou na Bigode's Tech.
          </p>
        </motion.div>

        {/* Grid de cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {depoimentos.map((dep, idx) => (
            <motion.div
              variants={ITEM}
              key={idx}
              className={`glass-panel rounded-3xl p-8 cursor-pointer border transition-all duration-300 relative overflow-hidden group flex flex-col ${idx === ativo ? "border-blue-500/30 scale-100 shadow-[0_0_30px_rgba(37,99,235,0.15)] bg-white/5" : "border-white/5 scale-[0.98] hover:border-blue-500/20 hover:bg-white/[0.02]"}`}
              onClick={() => setAtivo(idx)}
            >
              {idx === ativo && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[40px] rounded-full translate-x-1/2 -translate-y-1/2 transition-all duration-700 pointer-events-none" />
              )}
              
              <Estrelas qtd={dep.estrelas} />
              
              <p className="text-zinc-300 italic text-sm leading-relaxed mb-6">"{dep.texto}"</p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shrink-0 border ${coresAtv[idx % coresAtv.length]}`}>
                  <Initials nome={dep.nome} />
                </div>
                <div>
                  <h4 className="text-zinc-50 font-semibold text-sm">{dep.nome}</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">{dep.servico}</p>
                  <p className="text-zinc-600 text-[10px] mt-1 uppercase tracking-wider">{dep.bairro}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navegação mobile & desktop (Dots Control) */}
        <motion.div variants={ITEM} className="flex justify-center items-center gap-6 mb-16">
          <button className="w-10 h-10 rounded-full border border-zinc-800 bg-zinc-900/50 flex items-center justify-center text-zinc-400 hover:text-blue-400 hover:border-blue-500/30 hover:bg-blue-500/10 transition-colors" onClick={anterior} aria-label="Anterior">
            ‹
          </button>
          <div className="flex gap-2">
            {depoimentos.map((_, i) => (
              <button
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${i === ativo ? "w-8 bg-blue-500" : "w-2 bg-zinc-800 hover:bg-zinc-700"}`}
                onClick={() => setAtivo(i)}
                aria-label={`Depoimento ${i + 1}`}
              />
            ))}
          </div>
          <button className="w-10 h-10 rounded-full border border-zinc-800 bg-zinc-900/50 flex items-center justify-center text-zinc-400 hover:text-blue-400 hover:border-blue-500/30 hover:bg-blue-500/10 transition-colors" onClick={proximo} aria-label="Próximo">
            ›
          </button>
        </motion.div>

        {/* Badge Google */}
        <motion.div variants={ITEM} className="flex items-center justify-center gap-3">
          <svg width="20" height="20" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
          </svg>
          <span className="text-sm font-medium text-zinc-500">Avaliações verificadas no <strong className="text-zinc-300">Google Meu Negócio</strong></span>
        </motion.div>
      </div>
    </motion.section>
  );
}
