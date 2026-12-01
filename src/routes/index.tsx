import { createFileRoute } from "@tanstack/react-router";
import QuizAppFrame from "@/components/quiz-app-frame";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "مسابقة الثقافة الإسلامية" },
      { name: "description", content: "رحلة معرفية ممتعة في القرآن والسيرة والفقه وقصص الأنبياء." },
      { property: "og:title", content: "مسابقة الثقافة الإسلامية" },
      { property: "og:description", content: "اختبر معلوماتك الإسلامية وتقدّم عبر مراحل المسابقة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <main lang="ar" dir="rtl"><QuizAppFrame /></main>;
}
