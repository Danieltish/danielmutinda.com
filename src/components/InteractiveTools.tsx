"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Compass,
  GraduationCap,
  Layers,
  Lightbulb,
  RefreshCw,
} from "lucide-react";
import {
  careerQuizQuestions,
  careerResults,
  codingChallenges,
  literacyQuestions,
  programmingQuizzes,
  projectIdeaPool,
  readinessChecklist,
  recommendRoadmap,
  roadmapRecommendationOptions,
  stackOptions,
} from "@/data/academy-tools";
import { roadmaps } from "@/data/academy";
import { trackEvent } from "@/lib/analytics";

const tools = [
  { id: "career-quiz", label: "Career Quiz", icon: Compass },
  { id: "literacy", label: "Computer Literacy", icon: GraduationCap },
  { id: "programming-quiz", label: "Programming Quiz", icon: Code2 },
  { id: "challenges", label: "Coding Challenges", icon: Code2 },
  { id: "stack-explorer", label: "Stack Explorer", icon: Layers },
  { id: "recommender", label: "Roadmap Recommender", icon: Compass },
  { id: "project-generator", label: "Project Ideas", icon: Lightbulb },
  { id: "readiness", label: "Readiness Checklist", icon: CheckCircle2 },
  { id: "progress", label: "Progress Tracker", icon: CheckCircle2 },
] as const;

type ToolId = (typeof tools)[number]["id"];

const ROADMAP_KEY = "tish-academy-roadmap-progress-v1";
const READINESS_KEY = "tish-academy-readiness-v1";

function ToolShell({ children }: { children: React.ReactNode }) {
  return <div className="rounded-2xl border border-[#262626] bg-[#111111] p-5 sm:p-7">{children}</div>;
}

function ActionButton({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={
        variant === "primary"
          ? "bg-gold-metallic inline-flex h-11 items-center justify-center gap-2 px-5 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60"
          : "btn-gold-secondary inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold"
      }
    >
      {children}
    </button>
  );
}

function ResultBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 rounded-xl border border-[#FFB800]/35 bg-[#0D0D0D] p-5 text-sm leading-relaxed text-[#FAFAFA]">
      {children}
    </div>
  );
}

/* 1. Career pathway quiz */
function CareerQuiz() {
  const [answers, setAnswers] = useState<(number | null)[]>(careerQuizQuestions.map(() => null));
  const [resultKey, setResultKey] = useState<string | null>(null);

  const allAnswered = answers.every((answer) => answer !== null);

  function submit() {
    const scores: Record<string, number> = {};
    careerQuizQuestions.forEach((question, index) => {
      const selected = answers[index];
      if (selected === null) return;
      const option = question.options[selected];
      Object.entries(option.scores).forEach(([key, value]) => {
        scores[key] = (scores[key] ?? 0) + value;
      });
    });
    const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "frontend";
    setResultKey(winner);
    trackEvent("academy_quiz_complete", { quiz: "career_pathway" });
  }

  const result = resultKey ? careerResults[resultKey] || careerResults.frontend : null;

  return (
    <ToolShell>
      <h3 className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">Technology Career Pathway Quiz</h3>
      <p className="mt-2 text-sm text-[#A3A3A3]">
        Answer five quick questions to see which TISH Academy pathway may fit your interests.
      </p>
      {!result ? (
        <div className="mt-6 space-y-6">
          {careerQuizQuestions.map((question, qIndex) => (
            <fieldset key={question.question}>
              <legend className="text-sm font-bold text-[#FAFAFA]">
                {qIndex + 1}. {question.question}
              </legend>
              <div className="mt-3 grid gap-2">
                {question.options.map((option, oIndex) => (
                  <label
                    key={option.label}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition-colors ${
                      answers[qIndex] === oIndex
                        ? "border-[#FFB800]/70 bg-[#FFB800]/10 text-[#FAFAFA]"
                        : "border-[#262626] bg-[#0D0D0D] text-[#A3A3A3] hover:border-[#FFB800]/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`career-${qIndex}`}
                      checked={answers[qIndex] === oIndex}
                      onChange={() => setAnswers((prev) => prev.map((a, i) => (i === qIndex ? oIndex : a)))}
                      className="mt-0.5 h-4 w-4 accent-[#FFB800]"
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <ActionButton onClick={submit} disabled={!allAnswered}>
            See my recommended pathway
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionButton>
        </div>
      ) : (
        <ResultBox>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFB800]">Suggested pathway</p>
          <h4 className="mt-2 text-2xl font-extrabold text-[#FFD54A]">{result.title}</h4>
          <p className="mt-2 text-[#A3A3A3]">{result.description}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={`/academy/courses/${result.pathwaySlug}`}
              className="bg-gold-metallic inline-flex h-10 items-center rounded-xl px-4 text-xs font-bold"
            >
              Explore pathway
            </Link>
            <Link
              href="/academy#roadmaps"
              className="btn-gold-secondary inline-flex h-10 items-center rounded-xl px-4 text-xs font-bold"
            >
              Open roadmap
            </Link>
            <ActionButton
              variant="secondary"
              onClick={() => {
                setAnswers(careerQuizQuestions.map(() => null));
                setResultKey(null);
              }}
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Retake quiz
            </ActionButton>
          </div>
        </ResultBox>
      )}
    </ToolShell>
  );
}

/* 2. Computer literacy assessment */
function LiteracyAssessment() {
  const [answers, setAnswers] = useState<(number | null)[]>(literacyQuestions.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const allAnswered = answers.every((a) => a !== null);
  const score = answers.reduce<number>((total, answer, index) => (answer === literacyQuestions[index].correctIndex ? total + 1 : total), 0);

  return (
    <ToolShell>
      <h3 className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">Computer Literacy Assessment</h3>
      <p className="mt-2 text-sm text-[#A3A3A3]">Check your everyday computer and internet confidence with eight quick questions.</p>
      <div className="mt-6 space-y-5">
        {literacyQuestions.map((question, index) => (
          <fieldset key={question.question}>
            <legend className="text-sm font-bold text-[#FAFAFA]">
              {index + 1}. {question.question}
            </legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {question.options.map((option, oIndex) => {
                const selected = answers[index] === oIndex;
                const correct = submitted && oIndex === question.correctIndex;
                const wrong = submitted && selected && oIndex !== question.correctIndex;
                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-2.5 text-xs transition-colors ${
                      correct
                        ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-200"
                        : wrong
                          ? "border-red-500/50 bg-red-500/10 text-red-200"
                          : selected
                            ? "border-[#FFB800]/70 bg-[#FFB800]/10 text-[#FAFAFA]"
                            : "border-[#262626] bg-[#0D0D0D] text-[#A3A3A3]"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`literacy-${index}`}
                      checked={selected}
                      disabled={submitted}
                      onChange={() => setAnswers((prev) => prev.map((a, i) => (i === index ? oIndex : a)))}
                      className="mt-0.5 accent-[#FFB800]"
                    />
                    {option}
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
        {!submitted ? (
          <ActionButton
            onClick={() => {
              setSubmitted(true);
              trackEvent("academy_quiz_complete", { quiz: "computer_literacy", score });
            }}
            disabled={!allAnswered}
          >
            Check my score
          </ActionButton>
        ) : (
          <ResultBox>
            <p className="text-lg font-extrabold text-[#FFD54A]">
              You scored {score}/{literacyQuestions.length}
            </p>
            <p className="mt-2 text-[#A3A3A3]">
              {score >= 7
                ? "You have a strong digital foundation. You are ready to explore programming or design pathways."
                : score >= 4
                  ? "You have working basics. Consider the Computer Fundamentals & Digital Literacy pathway to fill any gaps before programming."
                  : "Start with Computer Fundamentals & Digital Literacy — it is designed for complete beginners."}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/academy/courses/computer-fundamentals-digital-literacy" className="bg-gold-metallic inline-flex h-10 items-center rounded-xl px-4 text-xs font-bold">
                View beginner pathway
              </Link>
              <ActionButton
                variant="secondary"
                onClick={() => {
                  setAnswers(literacyQuestions.map(() => null));
                  setSubmitted(false);
                }}
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Retake
              </ActionButton>
            </div>
          </ResultBox>
        )}
      </div>
    </ToolShell>
  );
}

/* 3. Programming knowledge quizzes */
function ProgrammingQuizTool() {
  const [quizSlug, setQuizSlug] = useState(programmingQuizzes[0].slug);
  const quiz = programmingQuizzes.find((item) => item.slug === quizSlug) ?? programmingQuizzes[0];
  const [answers, setAnswers] = useState<(number | null)[]>(quiz.questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  function selectQuiz(slug: string) {
    const next = programmingQuizzes.find((q) => q.slug === slug) ?? programmingQuizzes[0];
    setQuizSlug(slug);
    setAnswers(next.questions.map(() => null));
    setSubmitted(false);
  }

  const score = answers.reduce<number>((total, answer, i) => (answer === quiz.questions[i].correctIndex ? total + 1 : total), 0);
  const allAnswered = answers.every((a) => a !== null);

  return (
    <ToolShell>
      <h3 className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">Programming Knowledge Quizzes</h3>
      <p className="mt-2 text-sm text-[#A3A3A3]">Test your fundamentals and review short explanations for each answer.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {programmingQuizzes.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => selectQuiz(item.slug)}
            className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
              quizSlug === item.slug
                ? "border-[#FFB800] bg-[#FFB800]/10 text-[#FFD54A]"
                : "border-[#262626] bg-[#0D0D0D] text-[#A3A3A3] hover:border-[#FFB800]/40"
            }`}
          >
            {item.technology}
          </button>
        ))}
      </div>
      <div className="mt-6 space-y-5">
        {quiz.questions.map((question, qIndex) => (
          <fieldset key={question.question}>
            <legend className="text-sm font-bold text-[#FAFAFA]">
              {qIndex + 1}. {question.question}
            </legend>
            <div className="mt-2 grid gap-2">
              {question.options.map((option, oIndex) => {
                const selected = answers[qIndex] === oIndex;
                const correct = submitted && oIndex === question.correctIndex;
                const wrong = submitted && selected && oIndex !== question.correctIndex;
                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-2.5 text-xs transition-colors ${
                      correct
                        ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-200"
                        : wrong
                          ? "border-red-500/50 bg-red-500/10 text-red-200"
                          : selected
                            ? "border-[#FFB800]/70 bg-[#FFB800]/10 text-[#FAFAFA]"
                            : "border-[#262626] bg-[#0D0D0D] text-[#A3A3A3]"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${quiz.slug}-${qIndex}`}
                      checked={selected}
                      disabled={submitted}
                      onChange={() => setAnswers((prev) => prev.map((a, i) => (i === qIndex ? oIndex : a)))}
                      className="mt-0.5 accent-[#FFB800]"
                    />
                    {option}
                  </label>
                );
              })}
            </div>
            {submitted && (
              <p className="mt-2 rounded-lg border border-[#262626] bg-[#0D0D0D] px-3 py-2 text-xs text-[#A3A3A3]">
                {question.explanation}
              </p>
            )}
          </fieldset>
        ))}
        {!submitted ? (
          <ActionButton
            disabled={!allAnswered}
            onClick={() => {
              setSubmitted(true);
              trackEvent("academy_quiz_complete", { quiz: quiz.slug, score });
            }}
          >
            Submit quiz
          </ActionButton>
        ) : (
          <ResultBox>
            <p className="font-extrabold text-[#FFD54A]">
              Score: {score}/{quiz.questions.length}
            </p>
            <ActionButton
              variant="secondary"
              onClick={() => {
                setAnswers(quiz.questions.map(() => null));
                setSubmitted(false);
              }}
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Try again
            </ActionButton>
          </ResultBox>
        )}
      </div>
    </ToolShell>
  );
}

/* 4. Coding challenges */
function CodingChallengeTool() {
  const [challengeSlug, setChallengeSlug] = useState(codingChallenges[0].slug);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const challenge = codingChallenges.find((item) => item.slug === challengeSlug) ?? codingChallenges[0];

  return (
    <ToolShell>
      <h3 className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">Coding Challenges</h3>
      <p className="mt-2 text-sm text-[#A3A3A3]">Try each brief yourself before revealing the hint or example solution.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {codingChallenges.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => {
              setChallengeSlug(item.slug);
              setShowHint(false);
              setShowSolution(false);
              trackEvent("academy_challenge_view", { challenge: item.slug });
            }}
            className={`rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${
              challengeSlug === item.slug
                ? "border-[#FFB800] bg-[#FFB800]/10 text-[#FFD54A]"
                : "border-[#262626] bg-[#0D0D0D] text-[#A3A3A3] hover:border-[#FFB800]/40"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-[#262626] bg-[#0D0D0D] p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#FFB800]/40 bg-[#FFB800]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FFD54A]">
            {challenge.level}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#7a7a7a]">{challenge.language}</span>
        </div>
        <h4 className="mt-3 text-lg font-extrabold text-[#FAFAFA]">{challenge.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">{challenge.description}</p>
        <div className="mt-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFB800]">Requirements</p>
          <ul className="mt-2 space-y-1.5">
            {challenge.requirements.map((req) => (
              <li key={req} className="flex items-start gap-2 text-xs text-[#A3A3A3]">
                <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#FFB800]" />
                {req}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <ActionButton variant="secondary" onClick={() => setShowHint((v) => !v)}>
            {showHint ? "Hide hint" : "Show hint"}
          </ActionButton>
          <ActionButton variant="secondary" onClick={() => setShowSolution((v) => !v)}>
            {showSolution ? "Hide solution" : "Show solution"}
          </ActionButton>
        </div>
        {showHint && (
          <p className="mt-4 rounded-lg border border-[#FFB800]/25 bg-[#111111] p-3 text-xs leading-relaxed text-[#FFF0A3]">
            <strong>Hint:</strong> {challenge.hint}
          </p>
        )}
        {showSolution && (
          <pre className="mt-4 overflow-x-auto rounded-lg border border-[#262626] bg-[#050505] p-4 text-xs leading-relaxed text-[#FAFAFA]">
            <code>{challenge.solution}</code>
          </pre>
        )}
      </div>
    </ToolShell>
  );
}

/* 5. Technology stack explorer */
function StackExplorer() {
  const [stackId, setStackId] = useState(stackOptions[0].id);
  const stack = stackOptions.find((item) => item.id === stackId) ?? stackOptions[0];
  return (
    <ToolShell>
      <h3 className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">Technology Stack Explorer</h3>
      <p className="mt-2 text-sm text-[#A3A3A3]">Explore common production stacks and what each layer does.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {stackOptions.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setStackId(item.id)}
            className={`rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${
              stackId === item.id
                ? "border-[#FFB800] bg-[#FFB800]/10 text-[#FFD54A]"
                : "border-[#262626] bg-[#0D0D0D] text-[#A3A3A3] hover:border-[#FFB800]/40"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-[#262626] bg-[#0D0D0D] p-5">
        <h4 className="text-lg font-extrabold text-[#FFD54A]">{stack.name}</h4>
        <p className="mt-2 text-sm text-[#A3A3A3]">{stack.useCase}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {stack.layers.map((layer) => (
            <div key={layer.label} className="rounded-lg border border-[#262626] bg-[#111111] p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFB800]">{layer.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#FAFAFA]">{layer.tools}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-[#A3A3A3]">
          <strong className="text-[#FAFAFA]">Best for:</strong> {stack.bestFor.join(" · ")}
        </p>
      </div>
    </ToolShell>
  );
}

/* 6. Personalized roadmap recommendations */
function RoadmapRecommender() {
  const [experience, setExperience] = useState(roadmapRecommendationOptions.experience[0]);
  const [interest, setInterest] = useState(roadmapRecommendationOptions.interest[0]);
  const [result, setResult] = useState<ReturnType<typeof recommendRoadmap> | null>(null);

  return (
    <ToolShell>
      <h3 className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">Personalized Roadmap Recommendation</h3>
      <p className="mt-2 text-sm text-[#A3A3A3]">Tell us your experience and interest to get a recommended learning sequence.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="rec-exp" className="text-xs font-semibold uppercase tracking-wider text-[#A3A3A3]">
            Experience level
          </label>
          <select
            id="rec-exp"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-[#262626] bg-[#0D0D0D] px-3 text-sm text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#FFB800]"
          >
            {roadmapRecommendationOptions.experience.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="rec-interest" className="text-xs font-semibold uppercase tracking-wider text-[#A3A3A3]">
            Main interest
          </label>
          <select
            id="rec-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-[#262626] bg-[#0D0D0D] px-3 text-sm text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#FFB800]"
          >
            {roadmapRecommendationOptions.interest.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-5">
        <ActionButton
          onClick={() => {
            const rec = recommendRoadmap(experience, interest);
            setResult(rec);
            trackEvent("academy_recommendation_view", { roadmap: rec.roadmapSlug });
          }}
        >
          Recommend my roadmap
        </ActionButton>
      </div>
      {result && (
        <ResultBox>
          <p className="text-lg font-extrabold text-[#FFD54A]">{result.title}</p>
          <p className="mt-2 text-[#A3A3A3]">
            Start with the recommended pathway, follow its roadmap modules and complete the practice project at each stage.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={`/academy/courses/${result.pathwaySlug}`} className="bg-gold-metallic inline-flex h-10 items-center rounded-xl px-4 text-xs font-bold">
              View pathway
            </Link>
            <Link href="/academy#roadmaps" className="btn-gold-secondary inline-flex h-10 items-center rounded-xl px-4 text-xs font-bold">
              Open roadmaps
            </Link>
          </div>
        </ResultBox>
      )}
    </ToolShell>
  );
}

/* 7. Student project idea generator */
function ProjectGenerator() {
  const [level, setLevel] = useState("all");
  const [idea, setIdea] = useState(projectIdeaPool[0]);
  const levels = ["all", ...Array.from(new Set(projectIdeaPool.map((item) => item.level)))];

  function generate() {
    const pool = level === "all" ? projectIdeaPool : projectIdeaPool.filter((item) => item.level === level);
    const candidates = pool.length > 1 ? pool.filter((item) => item.title !== idea.title) : pool;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    setIdea(pick);
    trackEvent("academy_project_idea_generate", { level });
  }

  return (
    <ToolShell>
      <h3 className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">Student Project Idea Generator</h3>
      <p className="mt-2 text-sm text-[#A3A3A3]">Get a practical project idea with skills, tools and a stretch goal.</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="idea-level" className="text-xs font-semibold uppercase tracking-wider text-[#A3A3A3]">
            Difficulty
          </label>
          <select
            id="idea-level"
            value={level}
            onChange={(e) => {
              setLevel(e.target.value);
              const first = e.target.value === "all" ? projectIdeaPool[0] : projectIdeaPool.find((item) => item.level === e.target.value) ?? projectIdeaPool[0];
              setIdea(first);
            }}
            className="mt-2 h-11 w-full rounded-lg border border-[#262626] bg-[#0D0D0D] px-3 text-sm text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#FFB800]"
          >
            {levels.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All levels" : item}
              </option>
            ))}
          </select>
        </div>
        <ActionButton onClick={generate}>
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          Generate project idea
        </ActionButton>
      </div>
      <div className="mt-6 rounded-xl border border-[#FFB800]/30 bg-[#0D0D0D] p-5">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-[#FFB800]/40 bg-[#FFB800]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FFD54A]">
            {idea.level}
          </span>
          <span className="rounded-full border border-[#262626] bg-[#111111] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#A3A3A3]">
            {idea.category}
          </span>
        </div>
        <h4 className="mt-3 text-lg font-extrabold text-[#FAFAFA]">{idea.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">{idea.description}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFB800]">Skills practised</p>
            <p className="mt-1 text-xs text-[#FAFAFA]">{idea.skills.join(" · ")}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFB800]">Suggested tools</p>
            <p className="mt-1 text-xs text-[#FAFAFA]">{idea.tools.join(" · ")}</p>
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[#FFF0A3]">
          <strong>Stretch goal:</strong> {idea.stretchGoal}
        </p>
      </div>
    </ToolShell>
  );
}

/* 8. Developer readiness checklist */
function ReadinessChecklist() {
  const [checked, setChecked] = useState<boolean[]>(readinessChecklist.map(() => false));

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(READINESS_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as boolean[];
          if (Array.isArray(parsed) && parsed.length === readinessChecklist.length) setChecked(parsed);
        }
      } catch {
        // ignore
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function toggle(index: number) {
    setChecked((prev) => {
      const next = prev.map((value, i) => (i === index ? !value : value));
      try {
        window.localStorage.setItem(READINESS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  const count = checked.filter(Boolean).length;
  const percent = Math.round((count / readinessChecklist.length) * 100);

  return (
    <ToolShell>
      <h3 className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">Developer Readiness Checklist</h3>
      <p className="mt-2 text-sm text-[#A3A3A3]">Tick the statements that describe you today. Saved only in this browser.</p>
      <div className="mt-5 space-y-2">
        {readinessChecklist.map((item, index) => (
          <label
            key={item}
            className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#262626] bg-[#0D0D0D] p-3 text-sm text-[#FAFAFA] transition-colors hover:border-[#FFB800]/40"
          >
            <input
              type="checkbox"
              checked={checked[index]}
              onChange={() => toggle(index)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#FFB800]"
            />
            <span>{item}</span>
          </label>
        ))}
      </div>
      <ResultBox>
        <p className="font-extrabold text-[#FFD54A]">Readiness: {count}/{readinessChecklist.length} ({percent}%)</p>
        <p className="mt-2 text-[#A3A3A3]">
          {percent >= 75
            ? "Strong foundation. Focus on polishing projects, portfolio and interview preparation."
            : percent >= 40
              ? "You have a good start. Practise consistently, complete small projects and build your GitHub profile."
              : "You are early in your journey. Start with computer literacy and programming fundamentals, then build one small project."}
        </p>
      </ResultBox>
    </ToolShell>
  );
}

/* 9. Learning progress tracker */
function ProgressTracker() {
  const [roadmapDone, setRoadmapDone] = useState<Record<string, string[]>>({});
  const [readiness, setReadiness] = useState<boolean[]>([]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(ROADMAP_KEY);
        if (saved) setRoadmapDone(JSON.parse(saved) as Record<string, string[]>);
        const savedReadiness = window.localStorage.getItem(READINESS_KEY);
        if (savedReadiness) setReadiness(JSON.parse(savedReadiness) as boolean[]);
      } catch {
        // ignore
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const rows = useMemo(
    () =>
      roadmaps.map((roadmap) => {
        const done = (roadmapDone[roadmap.slug] ?? []).filter((id) => roadmap.modules.some((m) => m.id === id)).length;
        return {
          slug: roadmap.slug,
          title: roadmap.role,
          done,
          total: roadmap.modules.length,
          percent: Math.round((done / roadmap.modules.length) * 100),
        };
      }),
    [roadmapDone]
  );

  const readinessCount = readiness.filter(Boolean).length;

  function resetProgress() {
    setRoadmapDone({});
    setReadiness([]);
    try {
      window.localStorage.removeItem(ROADMAP_KEY);
      window.localStorage.removeItem(READINESS_KEY);
    } catch {
      // ignore
    }
  }

  return (
    <ToolShell>
      <h3 className="text-xl font-extrabold tracking-tight text-[#FAFAFA]">Learning Progress Tracker</h3>
      <p className="mt-2 text-sm text-[#A3A3A3]">
        See roadmap modules and readiness checklist progress saved in this browser.
      </p>
      <div className="mt-5 space-y-3">
        {rows.map((row) => (
          <div key={row.slug} className="rounded-lg border border-[#262626] bg-[#0D0D0D] p-3">
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="font-bold text-[#FAFAFA]">{row.title}</span>
              <span className="text-[#FFD54A]">
                {row.done}/{row.total} · {row.percent}%
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#111111]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#B87500] to-[#FFB800]" style={{ width: `${row.percent}%` }} />
            </div>
          </div>
        ))}
        <div className="rounded-lg border border-[#262626] bg-[#0D0D0D] p-3 text-xs text-[#A3A3A3]">
          Readiness checklist: <span className="font-bold text-[#FFD54A]">{readinessCount}/{readinessChecklist.length}</span> completed
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link href="/academy#roadmaps" className="btn-gold-secondary inline-flex h-10 items-center rounded-xl px-4 text-xs font-bold">
          Continue roadmap
        </Link>
        <ActionButton variant="secondary" onClick={resetProgress}>
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Reset saved progress
        </ActionButton>
      </div>
    </ToolShell>
  );
}

const toolComponents: Record<ToolId, React.ComponentType> = {
  "career-quiz": CareerQuiz,
  literacy: LiteracyAssessment,
  "programming-quiz": ProgrammingQuizTool,
  challenges: CodingChallengeTool,
  "stack-explorer": StackExplorer,
  recommender: RoadmapRecommender,
  "project-generator": ProjectGenerator,
  readiness: ReadinessChecklist,
  progress: ProgressTracker,
};

export default function InteractiveTools() {
  const [active, setActive] = useState<ToolId>("career-quiz");
  const ActiveTool = toolComponents[active];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Interactive learning tools">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const selected = active === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`tool-panel-${tool.id}`}
              onClick={() => setActive(tool.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${
                selected
                  ? "border-[#FFB800] bg-[#FFB800]/10 text-[#FFD54A]"
                  : "border-[#262626] bg-[#111111] text-[#A3A3A3] hover:border-[#FFB800]/40 hover:text-[#FAFAFA]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tool.label}
            </button>
          );
        })}
      </div>
      <div id={`tool-panel-${active}`} role="tabpanel" className="mt-5">
        <ActiveTool />
      </div>
    </div>
  );
}
