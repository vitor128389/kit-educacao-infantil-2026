import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ShieldCheck, Star, Gift, BookOpen, Pencil, Sparkles, Heart, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [showUpsell, setShowUpsell] = useState(false);

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans overflow-x-hidden">

      {/* STICKY PROMO BAR */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-red-600 text-white text-center py-2.5 px-4 font-black text-sm md:text-base tracking-wide shadow-md">
        PROMOÇÃO VÁLIDA APENAS HOJE!
      </div>

      {/* HERO SECTION */}
      <section className="relative pt-28 pb-4 px-4 md:px-8 overflow-hidden bg-white flex justify-center">
        {/* Decorative elements */}
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="absolute top-10 left-10 text-yellow-400 opacity-60">
          <Star size={48} fill="currentColor" />
        </motion.div>
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-20 right-10 md:right-32 text-primary opacity-40">
          <BookOpen size={56} />
        </motion.div>

        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-16 left-16 text-destructive opacity-40">
          <Heart size={48} fill="currentColor" />
        </motion.div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-8">
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-black text-slate-800 leading-tight tracking-tight">
              📚 Mais de 500 Atividades Educacionais para Imprimir!
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-base md:text-xl text-slate-600 max-w-2xl mx-auto">
              Ideal para pais, mães e professores que desejam estimular a leitura, escrita e raciocínio das crianças de maneira divertida.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="pt-4">
              <Button size="default" onClick={() => document.getElementById("plano-basico")?.scrollIntoView({ behavior: "smooth" })} className="h-11 px-8 text-base font-bold rounded-full pulse-glow bg-green-500 hover:bg-green-600 text-white shadow-lg hover:scale-105 transition-all duration-300">
                QUERO RECEBER AGORA
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="pt-10 pb-8 px-4 bg-white relative">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-800 mb-4">Por que escolher nosso kit?</h2>
            <p className="text-slate-600 text-lg">Tudo que você precisa em um só lugar</p>
          </motion.div>

          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={staggerContainer} 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { title: "Material em PDF", color: "bg-blue-100 text-blue-600" },
              { title: "Imprima quantas vezes quiser", color: "bg-green-100 text-green-600" },
              { title: "Ideal para crianças de 3 a 8 anos", color: "bg-yellow-100 text-yellow-600" },
              { title: "Aprendizado divertido", color: "bg-purple-100 text-purple-600" },
              { title: "Recebimento imediato", color: "bg-pink-100 text-pink-600" },
              { title: "Acesso vitalício", color: "bg-orange-100 text-orange-600" }
            ].map((benefit, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="border-2 border-green-400 shadow-md hover:shadow-xl transition-shadow duration-300 rounded-3xl overflow-hidden group">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${benefit.color} group-hover:scale-110 transition-transform duration-300`}>
                      <CheckCircle2 size={28} />
                    </div>
                    <span className="font-bold text-slate-700 text-lg">{benefit.title}</span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="planos" className="pt-10 pb-20 px-4 bg-white relative">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-800 mb-4">Escolha Seu Plano</h2>
            <p className="text-slate-600 text-lg">Pagamento único. Sem mensalidades.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Basic Plan */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <Card id="plano-basico" className="h-full border-2 border-green-400 shadow-sm hover:shadow-md transition-shadow rounded-3xl flex flex-col">
                <CardContent className="p-8 flex flex-col flex-1">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">Plano Básico</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-slate-900">R$10</span>
                      <span className="text-slate-500">,00</span>
                    </div>
                  </div>
                  <p className="text-slate-600 mb-6 font-medium">Mais de 500 Atividades Educacionais para Imprimir.</p>
                  
                  <div className="space-y-4 mb-8 flex-1">
                    {["Alfabetização", "Vogais", "Sílabas", "Números", "Coordenação motora", "Matemática básica"].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                        <span className="text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button onClick={() => setShowUpsell(true)} className="w-full py-4 text-sm font-bold rounded-2xl bg-slate-800 hover:bg-slate-900 text-white mt-auto">
                    PLANO BÁSICO
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Premium Plan */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="relative">
              <div className="absolute -top-4 left-0 right-0 flex justify-center z-10">
                <Badge className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-black px-4 py-1 text-sm border-2 border-white shadow-sm uppercase tracking-wider flex gap-1 items-center">
                  🔥 Mais Vendido
                </Badge>
              </div>
              <Card className="h-full border-4 border-green-400 gold-glow shadow-xl rounded-3xl flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <Star size={100} className="text-yellow-500" />
                </div>
                <CardContent className="p-8 flex flex-col flex-1 relative z-10">
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="text-yellow-500 fill-yellow-500" size={24} />
                      <h3 className="text-2xl font-bold text-slate-800">Plano Premium</h3>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-black text-slate-900">R$27</span>
                      <span className="text-slate-500 font-bold">,00</span>
                    </div>
                  </div>
                  <p className="text-slate-800 font-bold mb-6">Tudo do Plano Básico + 4 Bônus Exclusivos!</p>
                  
                  <div className="space-y-4 mb-8 flex-1">
                    <div className="p-4 bg-yellow-50 rounded-2xl space-y-3 border border-yellow-100 mb-6">
                      <p className="font-bold text-slate-800 text-sm uppercase tracking-wider">🎁 Bônus Inclusos:</p>
                      {["Jogos de Memória das Letras", "Dominó das Sílabas", "Bingo do Alfabeto", "Caça-Palavras Infantil"].map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Gift className="text-yellow-600 shrink-0 mt-0.5" size={18} />
                          <span className="text-slate-700 font-semibold">{item}</span>
                        </div>
                      ))}
                    </div>
                    
                    {["Arquivos em PDF", "Acesso vitalício", "Recebimento imediato", "Atualizações futuras"].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                        <span className="text-slate-700 font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full py-4 text-sm font-black rounded-2xl bg-green-500 hover:bg-green-600 text-white pulse-glow hover:scale-[1.02] transition-transform shadow-lg mt-auto">
                    PLANO PREMIUM
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-10 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-2">O que as professoras e mães estão falando 💬</h2>
            <p className="text-slate-500 text-base">Quem já comprou e amou!</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Camila Souza",
                city: "Mãe • São Paulo, SP",
                avatar: "CS",
                color: "bg-pink-400",
                stars: 5,
                text: "Gente, que material INCRÍVEL! Minha filha de 5 anos tá viciada nas atividades, ela mesma pede pra fazer todo dia! Valeu cada centavo, comprei o premium e não me arrependo nem um pouco 🙌"
              },
              {
                name: "Priscila Andrade",
                city: "Professora • Fortaleza, CE",
                avatar: "PA",
                color: "bg-purple-400",
                stars: 5,
                text: "Uso em sala de aula há dois meses e meus alunos amaram demais! As atividades são muito bem pensadas, dá pra usar no reforço e também pra introduzir conteúdo novo. Comprei pra turma inteira e valeu muito a pena 👏"
              },
              {
                name: "Lucas Oliveira",
                city: "Professor • Campinas, SP",
                avatar: "LO",
                color: "bg-blue-400",
                stars: 5,
                text: "Cara, como professor de ensino fundamental eu fico impressionado com a qualidade. As crianças se engajam muito mais do que com as atividades tradicionais. O bingo do alfabeto então é um sucesso total na sala 🔥"
              }
            ].map((t, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="border-2 border-green-400 rounded-3xl shadow-sm h-full">
                  <CardContent className="p-6 flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-black text-sm shrink-0`}>
                        {t.avatar}
                      </div>
                      <div>
                        <p className="font-black text-slate-800 text-sm">{t.name}</p>
                        <p className="text-slate-400 text-xs">{t.city}</p>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.stars }).map((_, s) => (
                        <Star key={s} size={14} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">"{t.text}"</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-10 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-slate-800 mb-4">Perguntas Frequentes</h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                { q: "O material é físico ou digital?", a: "Digital. Você receberá os arquivos em PDF para baixar e imprimir em casa ou na gráfica." },
                { q: "Recebo na hora?", a: "Sim. O acesso é liberado imediatamente no seu e-mail após a confirmação do pagamento." },
                { q: "Posso imprimir quantas vezes quiser?", a: "Sim. O material é 100% seu e pode ser impresso ilimitadamente, para sempre." },
                { q: "Para qual idade é indicado?", a: "As atividades foram desenvolvidas especialmente para crianças de 3 a 8 anos de idade." },
                { q: "Tem garantia?", a: "Sim. Você possui garantia incondicional de 7 dias." }
              ].map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white border border-slate-200 rounded-2xl px-6 data-[state=open]:shadow-md transition-all">
                  <AccordionTrigger className="text-lg font-bold text-slate-800 hover:no-underline py-6 text-left">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 text-lg pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* POST-FAQ CTA */}
      <section className="pt-2 pb-10 px-4 bg-white">
        <div className="max-w-xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Card className="border-2 border-green-400 rounded-3xl shadow-md text-center p-8">
              <CardContent className="p-0 flex flex-col items-center gap-4">
                <p className="text-2xl font-black text-slate-800">✅ Já tirei minhas dúvidas,<br/>quero comprar!</p>
                <p className="text-slate-500 text-sm">Clique abaixo e escolha seu plano</p>
                <Button
                  onClick={() => document.getElementById("plano-basico")?.scrollIntoView({ behavior: "smooth" })}
                  className="h-11 px-8 text-sm font-black rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:scale-105 transition-all duration-300 pulse-glow"
                >
                  VER OS PLANOS
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* GUARANTEE SECTION */}
      <section className="py-10 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Card className="bg-white border-2 border-green-400 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-md">
              <div className="absolute -left-10 -bottom-10 opacity-5">
                <ShieldCheck size={200} />
              </div>
              <CardContent className="relative z-10 flex flex-col items-center p-0">
                <ShieldCheck size={64} className="text-green-500 mb-6" />
                <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">Garantia de 7 Dias</h2>
                <p className="text-xl text-slate-600 max-w-2xl">
                  Risco zero! Se por qualquer motivo você não ficar satisfeito com o material, poderá solicitar o reembolso integral dentro do prazo de 7 dias.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-10 text-center px-4">
        <p className="font-medium">© 2026 Kit Educação Infantil Completo - Todos os direitos reservados.</p>
      </footer>

      {/* UPSELL MODAL */}
      <AnimatePresence>
        {showUpsell && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 overflow-y-auto"
            onClick={() => setShowUpsell(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 40 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-5 relative border-4 border-yellow-400 my-auto"
            >
              <button
                onClick={() => setShowUpsell(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={22} />
              </button>

              <div className="text-center mb-3">
                <Badge className="bg-red-500 text-white font-black px-3 py-1 text-xs uppercase tracking-wider mb-2">
                  🔥 Oferta Especial
                </Badge>
                <h2 className="text-lg font-black text-slate-800 leading-tight">
                  Espera! Antes de continuar...
                </h2>
                <p className="text-slate-500 text-xs mt-1">
                  Upgrade para o Premium por apenas R$17!
                </p>
              </div>

              <Card className="border-2 border-yellow-400 rounded-2xl mb-4">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Star className="text-yellow-500 fill-yellow-500" size={16} />
                    <span className="font-black text-slate-800 text-base">Plano Premium</span>
                  </div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-slate-400 line-through text-xs">R$27</span>
                    <span className="text-3xl font-black text-green-600">R$17</span>
                    <span className="text-slate-500 text-xs font-bold">,00</span>
                  </div>
                  <div className="space-y-1">
                    {["Tudo do Plano Básico", "🎁 Memória das Letras", "🎁 Dominó das Sílabas", "🎁 Bingo do Alfabeto", "🎁 Caça-Palavras Infantil", "✅ Atualizações futuras"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 size={12} className="text-green-500 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Button className="w-full py-2.5 text-xs font-black rounded-2xl bg-green-500 hover:bg-green-600 text-white pulse-glow mb-2">
                SIM! PREMIUM POR R$17
              </Button>
              <button
                onClick={() => setShowUpsell(false)}
                className="w-full text-xs text-slate-400 hover:text-slate-600 underline transition-colors"
              >
                Não, prefiro o Plano Básico por R$10
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
