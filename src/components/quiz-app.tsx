import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CircleHelp,
  ChevronLeft,
  CircleCheck,
  Compass,
  Flame,
  Heart,
  LockKeyhole,
  MoonStar,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import heroImage from "@/assets/islamic-quiz-hero.jpg";
import {
  categories,
  getLevelQuestions,
  questionsPerLevel,
  shuffleQuestions,
  totalLevels,
  type CategoryId,
  type QuizCategory,
  type QuizQuestion,
} from "@/data/questions";
import { canAccessLevel, calculateScore, getStarRating } from "@/lib/quiz-progress";

type SavedProgress = Partial<Record<CategoryId, Record<number, number>>>;
type Screen = "home" | "levels" | "quiz" | "result";

const storageKey = "maha-islamic-quiz-progress";

const categoryMarks: Record<CategoryId, string> = {
  prophets: "ن",
  quran: "ق",
  seerah: "س",
  fiqh: "ف",
};

const categoryIcons: Record<CategoryId, typeof BookOpen> = {
  prophets: Sparkles,
  quran: BookOpen,
  seerah: Compass,
  fiqh: ShieldCheck,
};

function readProgress(): SavedProgress {
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) return {};
    const parsed: unknown = JSON.parse(saved);
    return typeof parsed === "object" && parsed !== null ? (parsed as SavedProgress) : {};
  } catch {
    return {};
  }
}

export default function QuizApp() {
  const [progress, setProgress] = useState<SavedProgress>({});
  const [isReady, setIsReady] = useState(false);
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [levelQuestions, setLevelQuestions] = useState<QuizQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [lastScore, setLastScore] = useState(0);
  const previousQuestionOrders = useRef<Partial<Record<string, string[]>>>({});

  useEffect(() => {
    setProgress(readProgress());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (isReady) window.localStorage.setItem(storageKey, JSON.stringify(progress));
  }, [isReady, progress]);

  const currentQuestion = levelQuestions[questionIndex];
  const categoryScores = selectedCategory ? (progress[selectedCategory.id] ?? {}) : {};
  const completedLevels = Object.values(progress).reduce((total, scores) => total + Object.keys(scores ?? {}).length, 0);
  const totalCorrect = Object.values(progress).reduce((total, scores) => total + Object.values(scores ?? {}).reduce((sum, score) => sum + Math.round(score / 100 * questionsPerLevel), 0), 0);

  function chooseCategory(category: QuizCategory) {
    setSelectedCategory(category);
    setScreen("levels");
  }

  function startLevel(level: number) {
    if (!selectedCategory) return;
    const questionsForLevel = getLevelQuestions(selectedCategory.id, level);
    const orderKey = `${selectedCategory.id}-${level}`;
    const previousOrder = previousQuestionOrders.current[orderKey]
      ?? questionsForLevel.map((question) => question.id);
    const shuffledQuestions = shuffleQuestions(questionsForLevel, Math.random, previousOrder);
    previousQuestionOrders.current[orderKey] = shuffledQuestions.map((question) => question.id);
    setLevelQuestions(shuffledQuestions);
    setSelectedLevel(level);
    setQuestionIndex(0);
    setCorrectAnswers(0);
    setSelectedAnswer(null);
    setScreen("quiz");
  }

  function advanceQuestion() {
    if (!currentQuestion || selectedAnswer === null) return;
    const nextCorrect = correctAnswers + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0);
    if (questionIndex + 1 < levelQuestions.length) {
      setCorrectAnswers(nextCorrect);
      setQuestionIndex((index) => index + 1);
      setSelectedAnswer(null);
      return;
    }

    const score = calculateScore(nextCorrect, levelQuestions.length);
    if (selectedCategory && selectedLevel) {
      setProgress((current) => ({
        ...current,
        [selectedCategory.id]: {
          ...(current[selectedCategory.id] ?? {}),
          [selectedLevel]: Math.max(current[selectedCategory.id]?.[selectedLevel] ?? 0, score),
        },
      }));
    }
    setCorrectAnswers(nextCorrect);
    setLastScore(score);
    setScreen("result");
  }

  function returnHome() {
    setScreen("home");
    setSelectedCategory(null);
    setSelectedLevel(null);
    setSelectedAnswer(null);
  }

  function returnToLevels() {
    setScreen("levels");
    setSelectedLevel(null);
    setSelectedAnswer(null);
  }

  return (
    <main
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-[var(--quiz-paper)] text-[var(--quiz-ink)] selection:bg-[var(--quiz-soft-gold)] selection:text-[var(--quiz-forest-deep)]"
    >
      <div className="mx-auto min-h-screen w-full max-w-6xl px-4 pb-8 pt-4 sm:px-8 sm:pt-6">
        <header className="flex items-center justify-between border-b border-[var(--quiz-line)]/80 pb-4">
          <button
            type="button"
            onClick={returnHome}
            aria-label="العودة إلى الصفحة الرئيسية"
            className="flex items-center gap-3 rounded-md text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--quiz-forest)]"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-[var(--quiz-forest)] text-[var(--quiz-soft-gold)] shadow-[var(--quiz-shadow)]">
              <MoonStar className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-base font-bold leading-tight sm:text-lg">زاد المعرفة</span>
              <span className="mt-1 block text-xs text-[var(--quiz-muted)]">مسابقة الثقافة الإسلامية</span>
            </span>
          </button>
          <div className="flex items-center gap-2 rounded-full border border-[var(--quiz-line)] bg-[var(--quiz-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--quiz-muted)] sm:text-sm">
            <Sparkles className="size-4 text-[var(--quiz-gold)]" aria-hidden="true" />
            <span>زادٌ للمعرفة، وأثرٌ يبقى</span>
          </div>
        </header>

        {screen === "home" && (
          <div key="home" className="quiz-arrive">
            <section className="relative isolate mt-5 min-h-[340px] overflow-hidden rounded-2xl bg-[var(--quiz-forest-deep)] shadow-[var(--quiz-shadow)] sm:mt-7 sm:min-h-[365px]">
              <img src={heroImage} alt="مصحف مفتوح في محراب مزخرف" width={1408} height={1024} className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-l from-[var(--quiz-forest-deep)]/90 via-[var(--quiz-forest-deep)]/75 to-[var(--quiz-forest-deep)]/10" />
              <div className="flex min-h-[340px] max-w-2xl flex-col justify-center px-5 py-8 text-[var(--quiz-paper)] sm:min-h-[365px] sm:px-10">
                <span className="mb-4 flex w-fit items-center gap-2 rounded-full border border-[var(--quiz-paper)]/25 bg-[var(--quiz-paper)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--quiz-soft-gold)] backdrop-blur-sm">
                  <Sparkles className="size-3.5" aria-hidden="true" /> رحلةٌ من نور المعرفة
                </span>
                <h1 className="max-w-lg text-3xl font-bold leading-[1.45] sm:text-5xl sm:leading-[1.4]">
                  زاد المعرفة
                  <span className="mt-1 block text-xl font-medium text-[var(--quiz-soft-gold)] sm:text-2xl">اكتشف ما تعرفه، وتعلّم المزيد</span>
                </h1>
                <p className="mt-3 max-w-md text-sm leading-7 text-[var(--quiz-paper)]/85 sm:text-base">
                  أسئلةٌ مختارة في القرآن والسيرة والعبادات وقصص الأنبياء.
                </p>
                <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium sm:gap-3 sm:text-sm">
                  <span className="flex items-center gap-2 rounded-full border border-[var(--quiz-paper)]/20 bg-[var(--quiz-paper)]/10 px-3 py-2 backdrop-blur-sm"><BookOpen className="size-4 text-[var(--quiz-soft-gold)]" /> ٤ أبواب</span>
                  <span className="flex items-center gap-2 rounded-full border border-[var(--quiz-paper)]/20 bg-[var(--quiz-paper)]/10 px-3 py-2 backdrop-blur-sm"><Star className="size-4 text-[var(--quiz-soft-gold)]" /> {totalLevels} مستويات لكل باب</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-l from-[var(--quiz-gold)] via-[var(--quiz-soft-gold)] to-transparent" />
            </section>

            <section className="mt-6 grid grid-cols-3 border-y border-[var(--quiz-line)] py-4 sm:mt-7 sm:py-5" aria-label="ملخص رحلتك">
              <div className="flex items-center justify-center gap-2 border-l border-[var(--quiz-line)] px-1 sm:gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--quiz-soft-green)] text-[var(--quiz-forest)] sm:size-10"><CircleCheck className="size-4 sm:size-5" /></span>
                <span><span className="block text-lg font-bold leading-tight tabular-nums sm:text-xl">{completedLevels}</span><span className="text-[10px] text-[var(--quiz-muted)] sm:text-xs">مستوى مكتمل</span></span>
              </div>
              <div className="flex items-center justify-center gap-2 border-l border-[var(--quiz-line)] px-1 sm:gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--quiz-soft-gold)] text-[var(--quiz-forest-deep)] sm:size-10"><Flame className="size-4 sm:size-5" /></span>
                <span><span className="block text-lg font-bold leading-tight tabular-nums sm:text-xl">{totalCorrect}</span><span className="text-[10px] text-[var(--quiz-muted)] sm:text-xs">إجابة صحيحة</span></span>
              </div>
              <div className="flex items-center justify-center gap-2 px-1 sm:gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--quiz-soft-green)] text-[var(--quiz-forest)] sm:size-10"><Heart className="size-4 sm:size-5" /></span>
                <span><span className="block text-lg font-bold leading-tight tabular-nums sm:text-xl">{categories.length}</span><span className="text-[10px] text-[var(--quiz-muted)] sm:text-xs">أبواب معرفية</span></span>
              </div>
            </section>

            <section className="pt-7" aria-labelledby="categories-heading">
              <div className="mb-4 flex items-end justify-between gap-3">
                <div>
                  <p className="mb-1 text-xs font-semibold text-[var(--quiz-gold)]">ابدأ رحلتك الآن</p>
                  <h2 id="categories-heading" className="text-xl font-bold sm:text-2xl">اختر بابًا للبدء</h2>
                  <p className="mt-1 text-sm text-[var(--quiz-muted)]">ما المجال الذي تودّ اكتشافه اليوم؟</p>
                </div>
                <span className="mb-1 shrink-0 rounded-full bg-[var(--quiz-soft-green)] px-2.5 py-1 text-xs font-semibold text-[var(--quiz-forest)]">{categories.length} أبواب</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {categories.map((category, index) => {
                  const completed = Object.keys(progress[category.id] ?? {}).length;
                  const CategoryIcon = categoryIcons[category.id];
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => chooseCategory(category)}
                      className="group flex min-h-28 items-center gap-4 rounded-xl border border-[var(--quiz-line)] bg-[var(--quiz-surface)] p-4 text-right shadow-[var(--quiz-shadow)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--quiz-gold)] hover:bg-[var(--quiz-soft-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--quiz-forest)] sm:p-5"
                    >
                      <span className={`grid size-14 shrink-0 place-items-center rounded-2xl transition-transform group-hover:scale-105 ${index % 2 === 0 ? "bg-[var(--quiz-soft-green)] text-[var(--quiz-forest)]" : "bg-[var(--quiz-soft-gold)] text-[var(--quiz-forest-deep)]"}`}>
                        <CategoryIcon className="size-6" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-base font-bold">{category.name}</span>
                        <span className="mt-1 block text-sm text-[var(--quiz-muted)]">{category.subtitle}</span>
                        <span className="mt-2 flex items-center gap-1.5 text-xs text-[var(--quiz-forest)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--quiz-gold)]" />
                          {completed > 0 ? `أنجزت ${completed} من ${totalLevels} مستويات` : `${questionsPerLevel} أسئلة في كل مستوى`}
                        </span>
                      </span>
                      <ChevronLeft className="size-5 shrink-0 text-[var(--quiz-muted)] transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {screen === "levels" && selectedCategory && (
          <section key="levels" className="quiz-arrive mx-auto max-w-3xl py-7 sm:py-12">
            <Button variant="ghost" onClick={returnHome} className="mb-5 -mr-3 text-[var(--quiz-muted)]">
              <ArrowRight className="size-4" /> الأبواب
            </Button>
            <div className="mb-7 rounded-2xl border border-[var(--quiz-line)] bg-[var(--quiz-surface)] px-5 py-6 shadow-[var(--quiz-shadow)] sm:px-7">
              <p className="flex items-center gap-2 text-sm font-semibold text-[var(--quiz-forest)]"><Sparkles className="size-4 text-[var(--quiz-gold)]" />{selectedCategory.levelLabel}</p>
              <h1 className="mt-2 text-3xl font-bold">{selectedCategory.name}</h1>
              <p className="mt-2 text-sm leading-6 text-[var(--quiz-muted)]">اختر المستوى المناسب، واجمع النقاط لفتح ما يليه.</p>
            </div>
            <div className="space-y-3">
              {Array.from({ length: totalLevels }, (_, index) => {
                const level = index + 1;
                const unlocked = canAccessLevel(level, categoryScores);
                const score = categoryScores[level];
                return (
                  <button
                    key={level}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => startLevel(level)}
                    className="flex w-full items-center gap-4 rounded-xl border border-[var(--quiz-line)] bg-[var(--quiz-surface)] p-4 text-right shadow-[var(--quiz-shadow)] transition-colors enabled:hover:border-[var(--quiz-gold)] enabled:hover:bg-[var(--quiz-soft-green)] disabled:cursor-not-allowed disabled:opacity-60 sm:p-5"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-md bg-[var(--quiz-soft-green)] font-bold text-[var(--quiz-forest)]">{String(level).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">المستوى {level}</span>
                      <span className="mt-1 block text-sm text-[var(--quiz-muted)]">{level === 1 ? "بداية الرحلة" : level === 2 ? "خطوة جديدة في المعرفة" : "تحدٍّ لأهل الهمة"} · {questionsPerLevel} أسئلة</span>
                    </span>
                    {score !== undefined && <span className="text-sm font-semibold text-[var(--quiz-forest)]">{score}٪</span>}
                    {unlocked ? <ChevronLeft className="size-5 text-[var(--quiz-muted)]" /> : <LockKeyhole className="size-4 text-[var(--quiz-muted)]" />}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {screen === "quiz" && selectedCategory && selectedLevel && currentQuestion && (
          <section key={`quiz-${questionIndex}`} className="quiz-arrive mx-auto max-w-3xl py-6 sm:py-10">
            <div className="flex items-center justify-between gap-3">
              <Button variant="ghost" onClick={returnToLevels} className="-mr-3 text-[var(--quiz-muted)]">
                <ArrowRight className="size-4" /> المستويات
              </Button>
              <span className="text-sm font-medium text-[var(--quiz-muted)]">{selectedCategory.name} · المستوى {selectedLevel}</span>
            </div>
            <div className="mt-6 flex items-center gap-3" aria-label={`السؤال ${questionIndex + 1} من ${levelQuestions.length}`}>
              <div className="flex flex-1 gap-2">
                {levelQuestions.map((question, index) => (
                  <span key={question.id} className={`h-1.5 flex-1 rounded-full ${index <= questionIndex ? "bg-[var(--quiz-forest)]" : "bg-[var(--quiz-line)]"}`} />
                ))}
              </div>
              <span className="shrink-0 text-sm font-semibold tabular-nums text-[var(--quiz-forest)]">{questionIndex + 1} / {levelQuestions.length}</span>
            </div>
            <div className="mt-7 rounded-2xl border border-[var(--quiz-line)] bg-[var(--quiz-surface)] px-5 py-7 shadow-[var(--quiz-shadow)] sm:px-8 sm:py-9">
              <p className="text-xs font-semibold text-[var(--quiz-gold)]">السؤال {String(questionIndex + 1).padStart(2, "0")}</p>
              <h1 className="mt-3 text-xl font-bold leading-9 sm:text-2xl sm:leading-10">{currentQuestion.prompt}</h1>
              <div className="mt-6 grid gap-3">
                {currentQuestion.answers.map((answer, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = selectedAnswer !== null && index === currentQuestion.correctAnswer;
                  const isIncorrect = isSelected && selectedAnswer !== currentQuestion.correctAnswer;
                  const stateColor = isCorrect
                    ? "border-[var(--quiz-success)] bg-[var(--quiz-soft-green)]"
                    : isIncorrect
                      ? "border-[var(--quiz-error)] bg-[var(--quiz-soft-gold)]"
                      : isSelected
                        ? "border-[var(--quiz-forest)] bg-[var(--quiz-soft-green)]"
                        : "border-[var(--quiz-line)] bg-[var(--quiz-paper)] hover:border-[var(--quiz-gold)]";
                  return (
                    <button
                      key={`${currentQuestion.id}-${answer}`}
                      type="button"
                      disabled={selectedAnswer !== null}
                      onClick={() => setSelectedAnswer(index)}
                      className={`flex min-h-14 items-center gap-3 rounded-xl border p-3 text-right transition-colors disabled:cursor-default sm:px-4 ${stateColor}`}
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[var(--quiz-line)] text-sm font-semibold text-[var(--quiz-muted)]">{["أ", "ب", "ج", "د"][index]}</span>
                      <span className="flex-1 text-sm leading-6 sm:text-base">{answer}</span>
                      {isCorrect && <Check className="size-5 shrink-0 text-[var(--quiz-success)]" aria-label="الإجابة الصحيحة" />}
                    </button>
                  );
                })}
              </div>
              {selectedAnswer !== null && (
                <p className="mt-4 border-r-2 border-[var(--quiz-gold)] pr-3 text-sm leading-7 text-[var(--quiz-muted)]" role="status">
                  {currentQuestion.explanation}
                </p>
              )}
            </div>
            <div className="mt-5 flex justify-start">
              <Button onClick={advanceQuestion} disabled={selectedAnswer === null} className="min-w-36 bg-[var(--quiz-forest)] text-[var(--quiz-paper)] hover:bg-[var(--quiz-forest-deep)]">
                {questionIndex + 1 === levelQuestions.length ? "عرض النتيجة" : "السؤال التالي"}
                <ArrowLeft className="size-4" />
              </Button>
            </div>
          </section>
        )}

        {screen === "result" && selectedCategory && selectedLevel && (
          <section className="mx-auto max-w-xl py-8 text-center sm:py-14">
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-[var(--quiz-soft-gold)] text-[var(--quiz-forest)] shadow-[var(--quiz-shadow)]">
              <Trophy className="size-7" aria-hidden="true" />
            </span>
            <p className="mt-5 text-sm font-semibold text-[var(--quiz-forest)]">{selectedCategory.name} · المستوى {selectedLevel}</p>
            <h1 className="mt-2 text-3xl font-bold">{lastScore >= 70 ? "أحسنت، واصل التقدّم" : "محاولة طيبة، تعلّم ثم أعدها"}</h1>
            <p className="mt-3 text-sm text-[var(--quiz-muted)]">أجبت عن {correctAnswers} من {levelQuestions.length} أسئلة إجابة صحيحة</p>
            <div className="mt-5 flex items-center justify-center gap-1" aria-label={`${getStarRating(lastScore)} من 3 نجوم`}>
              {Array.from({ length: 3 }, (_, index) => (
                <Sparkles key={index} className={`size-6 ${index < getStarRating(lastScore) ? "text-[var(--quiz-gold)]" : "text-[var(--quiz-line)]"}`} aria-hidden="true" />
              ))}
            </div>
            <div className="mt-7 rounded-2xl border border-[var(--quiz-line)] bg-[var(--quiz-surface)] px-6 py-5 shadow-[var(--quiz-shadow)]">
              <span className="text-4xl font-bold tabular-nums text-[var(--quiz-forest)]">{lastScore}٪</span>
              <p className="mt-1 text-xs text-[var(--quiz-muted)]">نتيجة هذا المستوى</p>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button variant="outline" onClick={returnToLevels}>
                <ArrowRight className="size-4" /> المستويات
              </Button>
              <Button onClick={() => startLevel(selectedLevel)} className="bg-[var(--quiz-forest)] text-[var(--quiz-paper)] hover:bg-[var(--quiz-forest-deep)]">
                <RotateCcw className="size-4" /> أعد المستوى
              </Button>
            </div>
          </section>
        )}

        <footer className="mt-9 flex items-center justify-between gap-3 border-t border-[var(--quiz-line)] pt-4 text-xs text-[var(--quiz-muted)]">
          <span className="flex items-center gap-1.5"><MoonStar className="size-3.5 text-[var(--quiz-forest)]" /> زاد المعرفة</span>
          <span className="flex items-center gap-1"><Sparkles className="size-3 text-[var(--quiz-gold)]" /> معرفة نافعة، وخطوة مباركة</span>
        </footer>
      </div>
    </main>
  );
}

export type { QuizQuestion };