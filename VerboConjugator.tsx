import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Type, 
  Briefcase, 
  PenTool, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  Sparkles,
  Zap,
  RotateCcw,
  Trophy,
  History,
  Target,
  FileText,
  Keyboard
} from 'lucide-react';

// --- Types ---
interface ConjugationTask {
  id: number;
  verb: 'trabajar' | 'escribir';
  context: string;
  translation: string;
  options: string[];
  correct: string;
  explanation: string;
}

// --- Data ---
const CONJUGATION_TASKS: ConjugationTask[] = [
  {
    id: 1,
    verb: 'trabajar',
    context: "Yo ____ en una oficina grande.",
    translation: "Ես աշխատում եմ մեծ գրասենյակում (Ներկա ժամանակ):",
    options: ["trabajas", "trabajo", "trabaja"],
    correct: "trabajo",
    explanation: "'Yo' (ես) դեպքում -ar բայերը ստանում են -o վերջավորությունը ներկա ժամանակում:"
  },
  {
    id: 2,
    verb: 'escribir',
    context: "Tú ____ un correo electrónico ahora.",
    translation: "Դու հիմա էլեկտրոնային նամակ ես գրում (Ներկա ժամանակ):",
    options: ["escribo", "escribe", "escribes"],
    correct: "escribes",
    explanation: "'Tú' (դու) դեպքում -ir բայերը ստանում են -es վերջավորությունը ներկա ժամանակում:"
  },
  {
    id: 3,
    verb: 'trabajar',
    context: "Ayer, él ____ diez horas.",
    translation: "Երեկ նա աշխատեց տասը ժամ (Անցյալ կատարյալ):",
    options: ["trabajó", "trabajaba", "trabajas"],
    correct: "trabajó",
    explanation: "Երրորդ դեմքի եզակի թվի համար -ar բայերը Pretérito Indefinido-ում ստանում են -ó շեշտված վերջավորությունը:"
  },
  {
    id: 4,
    verb: 'escribir',
    context: "Nosotros ____ un libro el año pasado.",
    translation: "Մենք գիրք գրեցինք անցյալ տարի (Անցյալ կատարյալ):",
    options: ["escribimos", "escribíamos", "escribir"],
    correct: "escribimos",
    explanation: "-ir բայերի համար 'nosotros' ձևը նույնն է և՛ ներկա, և՛ անցյալ կատարյալ ժամանակներում:"
  },
  {
    id: 5,
    verb: 'trabajar',
    context: "Ellas ____ mientras los niños jugaban.",
    translation: "Նրանք աշխատում էին, մինչ երեխաները խաղում էին (Անցյալ անկատար):",
    options: ["trabajaron", "trabajaban", "trabajan"],
    correct: "trabajaban",
    explanation: "Շարունակական անցյալ գործողության համար (Imperfecto) -ar բայերը ստանում են -aban վերջավորությունը:"
  },
  {
    id: 6,
    verb: 'escribir',
    context: "Cuando era niño, yo ____ muchas cartas.",
    translation: "Երբ երեխա էի, ես շատ նամակներ էի գրում (Անցյալ անկատար):",
    options: ["escribía", "escribí", "escrito"],
    correct: "escribía",
    explanation: "-ir բայերը Imperfecto-ում 'yo' դեմքի համար ստանում են -ía վերջավորությունը:"
  },
  {
    id: 7,
    verb: 'trabajar',
    context: "Espero que tú ____ mucho mañana.",
    translation: "Հուսով եմ, որ դու վաղը շատ կաշխատես (Ըղձական եղանակ):",
    options: ["trabajas", "trabajes", "trabajaste"],
    correct: "trabajes",
    explanation: "Ցանկություն արտահայտող 'Espero que' կառույցը պահանջում է Subjuntivo (-ar բայերը ստանում են -e):"
  },
  {
    id: 8,
    verb: 'escribir',
    context: "Dudo que ellos ____ la verdad.",
    translation: "Կասկածում եմ, որ նրանք գրում են ճշմարտությունը (Ըղձական եղանակ):",
    options: ["escriben", "escriban", "escribieron"],
    correct: "escriban",
    explanation: "Կասկած արտահայտող 'Dudo que' կառույցը պահանջում է Subjuntivo (-ir բայերը ստանում են -a):"
  },
  {
    id: 9,
    verb: 'trabajar',
    context: "Si tuviera tiempo, yo ____ los fines de semana.",
    translation: "Եթե ժամանակ ունենայի, ես կաշխատեի հանգստյան օրերին (Պայմանական):",
    options: ["trabajaba", "trabajaré", "trabajaría"],
    correct: "trabajaría",
    explanation: "Conditional ձևը կազմվում է անորոշ դերբային (infinitivo) ավելացնելով -ía վերջավորությունը:"
  },
  {
    id: 10,
    verb: 'escribir',
    context: "Mañana nosotros ____ el informe final.",
    translation: "Վաղը մենք կգրենք վերջնական հաշվետվությունը (Ապառնի):",
    options: ["escribiremos", "escribimos", "escribiréis"],
    correct: "escribiremos",
    explanation: "Ապառնի ժամանակում -ir բայերը 'nosotros' ձևում ստանում են -emos վերջավորությունը անորոշ դերբայից հետո:"
  }
];

export default function VerboConjugator() {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'won'>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentTask = CONJUGATION_TASKS[currentIndex];

  const handleAnswer = (option: string) => {
    if (feedback) return;

    const isCorrect = option === currentTask.correct;
    setFeedback(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex === CONJUGATION_TASKS.length - 1) {
        setGameState('won');
      } else {
        setCurrentIndex(prev => prev + 1);
      }
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white font-sans flex flex-col items-center justify-center p-4 overflow-hidden selection:bg-teal-500/30">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-amber-600/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-600/20 blur-[120px] rounded-full" />
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="z-10 bg-[#151619] border border-white/10 p-12 md:p-20 rounded-[3rem] shadow-2xl max-w-2xl w-full text-center relative overflow-hidden"
          >
            <div className="flex flex-col items-center gap-8 mb-12">
              <div className="relative">
                <div className="p-8 bg-black border border-white/10 rounded-[2rem] shadow-2xl relative z-10">
                  <Type className="w-16 h-16 text-teal-400" />
                </div>
                <div className="absolute -top-4 -right-4 bg-amber-500 p-4 rounded-2xl shadow-xl z-20 animate-bounce">
                  <Briefcase className="w-8 h-8 text-black" />
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none">
                  Verbo <br/> <span className="text-teal-400 italic">Conjugator</span>
                </h1>
                <p className="text-xs font-black uppercase tracking-[0.6em] text-white/40">Trabajar & Escribir</p>
              </div>
            </div>

            <p className="text-white/60 font-medium text-lg leading-relaxed mb-12 border-l-4 border-teal-500 pl-6 text-left">
              Պատրա՞ստ եք տիրապետել իսպաներենի ամենակարևոր բայերին: 
              Այս մակարդակում մենք կկենտրոնանանք <span className="text-amber-400 font-bold uppercase italic">Trabajar</span> (աշխատել) և <span className="text-teal-400 font-bold uppercase italic">Escribir</span> (գրել) բայերի վրա տարբեր ժամանակաձևերում:
            </p>

            <button
              onClick={() => setGameState('playing')}
              className="w-full py-6 bg-white text-black rounded-full font-black text-2xl uppercase tracking-[0.2em] hover:bg-teal-400 transition-all active:scale-95 shadow-2xl flex items-center justify-center gap-6"
            >
              Start Session
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-4 gap-12 z-10"
          >
            {/* Sidebar Stats */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-[#151619] border border-white/10 p-8 rounded-[2.5rem] shadow-xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className={`p-4 rounded-2xl ${currentTask.verb === 'trabajar' ? 'bg-amber-500 text-black' : 'bg-teal-500 text-black'}`}>
                    {currentTask.verb === 'trabajar' ? <Briefcase className="w-7 h-7" /> : <PenTool className="w-7 h-7" />}
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-white/40">Active Verb</div>
                    <div className="text-xl font-black italic uppercase tracking-tight">
                       {currentTask.verb}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-white/40">
                    <span>Progress</span>
                    <span>{currentIndex + 1} / {CONJUGATION_TASKS.length}</span>
                  </div>
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5 shadow-inner">
                    <motion.div 
                      animate={{ width: `${((currentIndex + 1) / CONJUGATION_TASKS.length) * 100}%` }}
                      className={`h-full rounded-full ${currentTask.verb === 'trabajar' ? 'bg-amber-500' : 'bg-teal-500'}`}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-[#151619] border border-white/10 p-8 rounded-[2.5rem] shadow-xl flex items-center justify-between group overflow-hidden relative">
                <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Trophy className="w-24 h-24" />
                </div>
                <div className="relative z-10">
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/40">Current Score</div>
                  <div className="text-5xl font-black italic text-teal-400">{score}</div>
                </div>
                <Target className="w-12 h-12 text-white/20" />
              </div>
            </div>

            {/* Main Stage */}
            <div className="lg:col-span-3">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#151619] border border-white/10 rounded-[4rem] p-10 md:p-16 shadow-2xl min-h-[600px] flex flex-col justify-between relative"
              >
                {/* Visual Accent */}
                <div className={`absolute top-0 right-0 p-16 opacity-[0.03] pointer-events-none transition-colors ${currentTask.verb === 'trabajar' ? 'text-amber-400' : 'text-teal-400'}`}>
                   {currentTask.verb === 'trabajar' ? <Briefcase className="w-64 h-64" /> : <Keyboard className="w-64 h-64" />}
                </div>

                <div className="space-y-12 relative z-10">
                  <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 rounded-full">
                    <Zap className={`w-5 h-5 ${currentTask.verb === 'trabajar' ? 'text-amber-400' : 'text-teal-400'}`} />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/60">Conjugation Mode</span>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
                         {currentTask.context}
                      </h2>
                      <div className="inline-block px-4 py-1 bg-white/5 border-l-4 border-teal-500 text-teal-400/80 italic font-medium text-xl">
                        "{currentTask.translation}"
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
                    {currentTask.options.map((opt) => (
                      <button
                        key={opt}
                        disabled={!!feedback}
                        onClick={() => handleAnswer(opt)}
                        className={`py-8 px-6 rounded-[2.5rem] font-black text-2xl md:text-3xl transition-all border border-white/10 relative group overflow-hidden ${
                          feedback === 'correct' && opt === currentTask.correct
                            ? 'bg-teal-500 border-teal-300 text-black shadow-[0_0_30px_rgba(20,184,166,0.3)]'
                            : feedback === 'wrong' && opt === currentTask.correct
                            ? 'bg-teal-500/20 border-teal-500 text-teal-300'
                            : feedback === 'wrong' && opt !== currentTask.correct
                            ? 'bg-red-500/10 border-red-500/30 text-red-500'
                            : 'bg-white/5 hover:bg-white/10 hover:border-white/30 text-white active:scale-95'
                        }`}
                      >
                         <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                         <span className="relative z-10">{opt}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence>
                  {feedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-12 p-10 rounded-[3rem] border-2 flex flex-col gap-3 ${feedback === 'correct' ? 'bg-teal-500/10 border-teal-500/20 text-teal-300' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}
                    >
                      <div className="flex items-center gap-3 text-xl font-black uppercase tracking-widest italic">
                        {feedback === 'correct' ? <CheckCircle2 className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
                        {feedback === 'correct' ? '¡Magnífico!' : '¡Analiza de nuevo!'}
                      </div>
                      <p className="text-lg md:text-xl font-bold leading-relaxed opacity-90 border-l-2 border-current pl-6">
                        {currentTask.explanation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        )}

        {gameState === 'won' && (
          <motion.div
            key="won"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 bg-[#151619] border border-white/10 p-16 md:p-24 rounded-[5rem] shadow-2xl text-center space-y-12 max-w-3xl w-full relative overflow-hidden"
          >
            {/* Victory Decor */}
            <div className="absolute inset-0 pointer-events-none">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-teal-500 to-amber-500" />
               <Sparkles className="absolute top-10 right-10 w-24 h-24 text-amber-500/20 animate-pulse" />
               <Zap className="absolute bottom-10 left-10 w-24 h-24 text-teal-500/20" />
            </div>

            <div className="relative inline-block">
               <div className="w-48 h-48 bg-gradient-to-br from-teal-500 to-teal-700 rounded-[3rem] flex items-center justify-center shadow-2xl relative z-10">
                  <Trophy className="w-24 h-24 text-black" />
               </div>
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                 className="absolute inset-[-20px] border-2 border-dashed border-teal-500/30 rounded-[4rem]"
               />
            </div>

            <div className="space-y-6 relative z-10">
              <h2 className="text-7xl font-black italic uppercase tracking-tighter text-white">
                 ¡Verbo <span className="text-teal-400">Master!</span>
              </h2>
              <div className="text-3xl font-black text-white/40 tracking-[0.4em] uppercase">
                Final Score: <span className="text-white">{score}</span> / {CONJUGATION_TASKS.length}
              </div>
              <p className="text-white/60 font-medium text-xl leading-relaxed max-w-lg mx-auto border-t border-white/5 pt-10">
                Դուք հաջողությամբ յուրացրեցիք <span className="text-amber-400 font-black italic uppercase">Trabajar</span> և <span className="text-teal-400 font-black italic uppercase">Escribir</span> բայերը: 
                Այժմ ձեր իսպաներենի շարահյուսությունը ավելի ամուր է, քան երբևէ!
              </p>
            </div>

            <button
              onClick={() => {
                setCurrentIndex(0);
                setScore(0);
                setGameState('intro');
              }}
              className="w-full py-8 bg-white text-black rounded-full font-black text-3xl uppercase tracking-widest hover:bg-teal-400 transition-all shadow-2xl flex items-center justify-center gap-6 group"
            >
              <RotateCcw className="w-10 h-10 group-hover:rotate-[-180deg] transition-transform duration-500" />
              Reset Machine
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Status Bar Overlay */}
      {gameState === 'playing' && (
        <div className="fixed bottom-10 flex gap-12 font-black text-white/20 select-none uppercase tracking-[1em] text-[10px]">
          <div className="flex items-center gap-3">
            <History className="w-4 h-4" /> Past Tenses
          </div>
          <div className="flex items-center gap-3">
             <FileText className="w-4 h-4" /> Reports
          </div>
          <div className="flex items-center gap-3">
            <Target className="w-4 h-4" /> Future
          </div>
        </div>
      )}
    </div>
  );
}
