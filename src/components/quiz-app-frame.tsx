import quizHtml from "@/assets/uploaded-quiz.html?raw";
import appStylesheetUrl from "@/styles.css?url";
import { categories, questions, questionsPerLevel, sourceReferences, totalLevels, type CategoryId } from "@/data/questions";

const categoryVisuals: Record<CategoryId, { accentColor: string; badgeBg: string; iconSvg: string }> = {
  prophets: {
    accentColor: "#2DD49F",
    badgeBg: "from-emerald-500/25 to-teal-600/10",
    iconSvg: '<svg class="w-6 h-6 text-[#2DD49F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>',
  },
  quran: {
    accentColor: "#E5B94C",
    badgeBg: "from-amber-500/25 to-yellow-600/10",
    iconSvg: '<svg class="w-6 h-6 text-[#E5B94C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  },
  seerah: {
    accentColor: "#2DD49F",
    badgeBg: "from-emerald-500/25 to-teal-600/10",
    iconSvg: '<svg class="w-6 h-6 text-[#2DD49F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
  },
  fiqh: {
    accentColor: "#E5B94C",
    badgeBg: "from-amber-500/25 to-yellow-600/10",
    iconSvg: '<svg class="w-6 h-6 text-[#E5B94C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  },
};

const appQuestionData = {
  categoriesData: categories.map((category) => ({
    id: category.id,
    title: category.name,
    subtitle: category.subtitle,
    reference: sourceReferences[category.id],
    levelsCount: totalLevels,
    questionsPerLevel,
    ...categoryVisuals[category.id],
    questions: questions
      .filter((question) => question.categoryId === category.id)
      .map((question) => ({
        id: question.id,
        level: question.level,
        q: question.prompt,
        options: question.answers,
        answer: question.correctAnswer,
        insight: question.explanation,
        reference: question.reference ?? sourceReferences[question.categoryId],
      })),
  })),
};

const dataAssignment = `window.__ZAD_APP_DATA__ = ${JSON.stringify(appQuestionData).replace(/</g, "\\u003c")};`;
const injectionMarker = "        // ================= 1. قاعدة بيانات الأسئلة الإسلامية المتكاملة =================";
const quizDocument = quizHtml
  .replace(
    "<head>",
    `<head>\n    <base href="./">\n    <link rel="stylesheet" href="${appStylesheetUrl}">`,
  )
  .replace(injectionMarker, `        ${dataAssignment}\n${injectionMarker}`);

export default function QuizAppFrame() {
  return (
    <iframe
      title="زاد المعرفة — مسابقة الثقافة الإسلامية"
      srcDoc={quizDocument}
      allow="autoplay; clipboard-write"
      className="block h-dvh min-h-screen w-full border-0 bg-transparent"
    />
  );
}