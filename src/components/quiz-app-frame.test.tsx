import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import QuizAppFrame from "@/components/quiz-app-frame";

describe("offline quiz frame", () => {
  it("embeds the full quiz data and uses a bundled stylesheet without network assets", () => {
    render(<QuizAppFrame />);

    const frame = screen.getByTitle("زاد المعرفة — مسابقة الثقافة الإسلامية");
    const document = frame.getAttribute("srcdoc") ?? "";

    expect(document).toContain("window.__ZAD_APP_DATA__");
    expect(document).toContain('<base href="./">');
    expect(document).toContain('rel="stylesheet"');
    expect(document).not.toMatch(/https?:\/\//);
    expect(document).not.toContain("cdn.tailwindcss.com");
  });
});