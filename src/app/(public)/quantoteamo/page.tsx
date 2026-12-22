/* eslint-disable prettier/prettier */
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Infinity as InfinityIcon } from "lucide-react";

const numeros = [
  "1.000.000",
  "999.999.999",
  "10¹⁰⁰",
  "∞ × ∞",
  "10¹⁰⁰⁰",
  "∞ + 1",
  "999 trilhões",
  "1 googolplex",
  "∞²",
  "10⁹⁹⁹⁹",
  "1 sextilhão",
  "∞!",
  "10∞",
  "999 quintilhões",
  "∞³",
];

const unidades = [
  "de infinitos %",
  "% de amor",
  "vezes o infinito %",
  "universos de amor %",
  "% e mais um pouquinho",
  "eternidades de amor %",
  "galáxias de amor %",
  "vidas inteiras de amor %",
  "corações apaixonados %",
  "infinitos multiplicados %",
];

const mensagens = [
  "Se o infinito tivesse um fim, meu amor por você começaria exatamente ali.",
  "Em todas as versões do universo, eu escolheria você.",
  "A matemática desistiu de tentar explicar o que eu sinto.",
  "Nem todas as estrelas do céu seriam suficientes para contar o quanto eu te amo.",
  "Meu lugar favorito no mundo é ao seu lado.",
  "Se eu pudesse viver mil vidas, procuraria você em todas elas.",
  "Você é minha parte favorita de todos os dias.",
  "O universo é imenso, mas ainda é pequeno perto do meu amor por você.",
  "Eu te escolheria ontem, hoje, amanhã e para sempre.",
  "Existem infinitas possibilidades no universo. A minha favorita é nós dois.",
  "Até nos dias mais comuns, você faz minha vida extraordinária.",
  "Nenhuma unidade de medida é suficiente para explicar meu amor.",
  "Se amar você fosse uma equação, ela nunca teria fim.",
  "O meu para sempre tem o seu sorriso.",
  "Hoje eu te amo mais do que ontem e menos do que amanhã.",
];

type DailyData = {
  index: number;
  number: string;
  unit: string;
  message: string;
  date: string;
};

function getDailyData() {
  const date = new Date();

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const get = (type: string): number =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);
  const day = Math.floor(
    Date.UTC(get("year"), get("month") - 1, get("day")) / 86400000,
  );

  const index = (((day * 37) % 150) + 150) % 150;

  return {
    index,
    number: numeros[index % numeros.length],
    unit: unidades[Math.floor(index / numeros.length)],
    message: mensagens[(index + Math.floor(index / 15)) % mensagens.length],
    date: date.toLocaleDateString("pt-BR", {
      timeZone: "America/Sao_Paulo",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  };
}

function getCountdown() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const get = (type: string): number =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  const remaining =
    86400 - get("hour") * 3600 - get("minute") * 60 - get("second");

  return [
    Math.floor(remaining / 3600),
    Math.floor(remaining / 60) % 60,
    remaining % 60,
  ].map((n) => String(n).padStart(2, "0"));
}

export default function Home() {
  const [daily, setDaily] = useState<DailyData | null>(null);
  const [countdown, setCountdown] = useState(["00", "00", "00"]);
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    function update() {
      setDaily(getDailyData());
      setCountdown(getCountdown());
    }

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#fff4f5] px-6 py-10 text-[#652c43]">
      {/* Fundo */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#f8cbdc_0%,transparent_70%)]" />

      {/* Corações flutuantes */}
      {Array.from({ length: 24 }, (_, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute text-[#d75b85]/20"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 23) % 100}%`,
          }}
          animate={{
            y: [0, -25, 0],
            rotate: [-10, 10, -10],
            opacity: [0.15, 0.5, 0.15],
          }}
          transition={{
            duration: 5 + (i % 5),
            repeat: Infinity,
            delay: i * 0.3,
          }}
        >
          <Heart size={8 + (i % 5) * 5} />
        </motion.div>
      ))}

      <section className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#aa7186]"
        >
          <Sparkles size={12} />
          Para o amor da minha vida
        </motion.div>

        {/* Coração interativo */}
        <div className="relative">
          <motion.div
            className="absolute inset-0 rounded-full bg-pink-400/30 blur-3xl"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          <motion.button
            aria-label="Enviar um coração"
            onClick={() => setBurst((v) => v + 1)}
            animate={{ scale: [1, 1.12, 1, 1.06, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            whileTap={{ scale: 0.85 }}
            className="relative cursor-pointer"
          >
            <Heart
              size={100}
              fill="#d84c78"
              strokeWidth={0}
              className="drop-shadow-[0_10px_25px_#d84c7850]"
            />
          </motion.button>

          <AnimatePresence>
            {burst > 0 && (
              <motion.div
                key={burst}
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <motion.div
                    key={i}
                    className="absolute left-1/2 top-1/2 text-pink-500"
                    animate={{
                      x: Math.cos((i * Math.PI) / 6) * 120,
                      y: Math.sin((i * Math.PI) / 6) * 120,
                      scale: [0.5, 1.3, 0],
                    }}
                    transition={{ duration: 1.3 }}
                  >
                    <Heart size={18} fill="currentColor" />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-3 text-[10px] tracking-widest text-[#b27b8d]">
          TOQUE NO CORAÇÃO
        </p>

        <h1 className="mt-8 font-serif text-4xl font-normal leading-tight text-[#70243F]">
          O quanto eu te amo
          <br />
          <span className="italic text-[#9D3155]">hoje?</span>
        </h1>

        <AnimatePresence mode="wait">
          {daily && (
            <motion.div
              key={daily.index}
              initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.8 }}
              className="mt-7 w-full"
            >
              <div className="break-words font-serif text-[clamp(2.5rem,11vw,4.5rem)] leading-none tracking-tighter text-[#c63b69]">
                {daily.number}
              </div>

              <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-[#a66c80]">
                {daily.unit}
              </p>

              <p className="mx-auto mt-8 max-w-[290px] font-serif text-lg italic leading-relaxed">
                “{daily.message}”
              </p>

              <p className="mt-5 text-xs text-[#b27b8d]">{daily.date}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="my-8 h-px w-12 bg-[#dba9bb]" />

        <div className="w-full rounded-3xl border border-white/80 bg-white/40 p-5 backdrop-blur-xl">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#a66c80]">
            Uma nova medida de amor em
          </p>

          <div className="mt-4 flex items-center justify-center gap-4">
            {countdown.map((value, i) => (
              <div key={i} className="flex items-center gap-4">
                {i > 0 && (
                  <span className="pb-4 text-xl text-[#d3a0b2]">:</span>
                )}
                <div>
                  <div className="text-3xl font-light tabular-nums">
                    {value}
                  </div>
                  <div className="mt-1 text-[9px] uppercase tracking-widest text-[#a66c80]">
                    {["Horas", "Min", "Seg"][i]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="mt-8 flex flex-col items-center gap-3">
          <InfinityIcon size={23} strokeWidth={1.2} />
          <p className="font-serif text-sm italic text-[#a66c80]">
            Hoje, amanhã e em todas as outras vidas.
          </p>
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#bd8b9d]">
            Com amor, momozi
          </p>
        </footer>
      </section>
    </main>
  );
}
