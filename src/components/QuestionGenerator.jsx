
import { useState } from "react";
import { Sparkles, ArrowUpRight, CheckCircle2, XCircle } from "lucide-react";
import { generateMCQs, submitMCQs } from "../services/mcqService";

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
        <Sparkles size={20} strokeWidth={2.2} />
      </div>
      <span className="text-lg font-bold tracking-tight text-slate-900">
        AI MCQ Practice
      </span>
    </div>
  );
}

function PromptComposer({ prompt, setPrompt, onGenerate, loading }) {
  const isEmpty = !prompt.trim();

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_40px_rgba(15,23,42,0.04)] transition focus-within:border-indigo-300 focus-within:shadow-[0_8px_40px_rgba(79,70,229,0.08)]">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="তোমার প্রশ্ন বা নির্দেশনা এখানে লিখো..."
        rows={6}
        disabled={loading}
        className="min-h-[180px] w-full resize-y bg-transparent px-5 py-5 text-[15px] leading-7 text-slate-800 outline-none placeholder:text-slate-400 sm:min-h-[210px] sm:px-7 sm:py-6 sm:text-base"
      />

      <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-xs leading-5 text-slate-400 sm:text-sm">
          Write your instructions to generate MCQs.
        </p>

        <button
          onClick={onGenerate}
          disabled={isEmpty || loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none sm:w-auto"
        >
          {loading ? "Generating..." : "Generate MCQs"}
          {!loading && <ArrowUpRight size={17} />}
        </button>
      </div>
    </div>
  );
}

function QuestionList({
  questions,
  selectedAnswers,
  onSelect,
  submitted,
}) {
  if (!questions.length) return null;

  return (
    <div className="mt-8 space-y-5">
      <h2 className="text-xl font-bold text-slate-900">
        Generated Questions
      </h2>

      {questions.map((question, index) => {
        const questionId = question.id ?? index;
        const selectedOption = selectedAnswers[questionId];

        return (
          <div
            key={questionId}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <p className="font-semibold leading-7 text-slate-900">
              {index + 1}. {question.question}
            </p>

            <div className="mt-5 space-y-3">
              {Object.entries(question.options).map(([key, value]) => {
                const isSelected = selectedOption === key;

                return (
                  <label
                    key={key}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition-all duration-200 ${
                      submitted ? "cursor-default" : "cursor-pointer"
                    } ${
                      isSelected
                        ? "border-indigo-500 bg-indigo-50 text-indigo-900 shadow-sm"
                        : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${questionId}`}
                      value={key}
                      checked={isSelected}
                      disabled={submitted}
                      onChange={() => onSelect(questionId, key)}
                      className="h-4 w-4 shrink-0 accent-indigo-600"
                    />

                    <span className="font-semibold">{key}.</span>
                    <span className="leading-6">{value}</span>
                  </label>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ExamResult({ result }) {
  if (!result) return null;

  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <h2 className="text-2xl font-bold text-slate-900">
        Exam Result
      </h2>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total", value: result.totalQuestions },
          { label: "Correct", value: result.correct },
          { label: "Wrong", value: result.wrong },
          { label: "Unanswered", value: result.unanswered },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-slate-50 p-4"
          >
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl bg-indigo-50 p-5">
        <p className="text-sm font-medium text-indigo-700">
          Your Score
        </p>
        <p className="mt-1 text-3xl font-bold text-indigo-700">
          {result.score}%
        </p>
      </div>

      <div className="mt-8 space-y-5">
        <h3 className="text-lg font-bold text-slate-900">
          Answer Review
        </h3>

        {result.results?.map((item, index) => (
          <div
            key={item.questionId ?? index}
            className="rounded-xl border border-slate-200 p-4 sm:p-5"
          >
            <div className="flex items-start gap-2">
              {item.status === "correct" ? (
                <CheckCircle2 className="mt-1 shrink-0 text-green-600" size={19} />
              ) : (
                <XCircle className="mt-1 shrink-0 text-red-500" size={19} />
              )}

              <p className="font-semibold leading-7 text-slate-900">
                {index + 1}. {item.question}
              </p>
            </div>

            <div className="mt-3 space-y-2 text-sm">
              <p className="text-slate-600">
                Your answer:{" "}
                <span className="font-semibold">
                  {item.selectedAnswer || "Not answered"}
                </span>
              </p>

              <p className="text-green-700">
                Correct answer:{" "}
                <span className="font-semibold">
                  {item.correctAnswer}
                </span>
              </p>

              <p className="rounded-lg bg-slate-50 p-3 leading-6 text-slate-600">
                {item.explanation}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function QuestionGenerator() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [examId, setExamId] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!prompt.trim() || loading || submitting) return;

    try {
      setLoading(true);
      setError("");
      setQuestions([]);
      setSelectedAnswers({});
      setExamId(null);
      setResult(null);

      const data = await generateMCQs(prompt);

      if (!data.success || !Array.isArray(data.questions) || !data.examId) {
        throw new Error("Invalid response from server");
      }

      setQuestions(data.questions);
      setExamId(data.examId);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        error.message ||
        "Something went wrong!"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (questionId, optionKey) => {
    if (result || submitting) return;

    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionKey,
    }));
  };

  const handleSubmit = async () => {
    if (!examId || submitting || result) return;

    try {
      setSubmitting(true);
      setError("");

      const answers = questions.map((question, index) => {
        const questionId = question.id ?? index;

        return {
          questionId,
          selectedAnswer: selectedAnswers[questionId] || null,
        };
      });

      const data = await submitMCQs(examId, answers);

      if (!data.success || !data.result) {
        throw new Error("Could not submit exam");
      }

      setResult(data.result);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        error.message ||
        "Submission failed!"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8f9fc] px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <header className="flex items-center justify-between">
          <BrandMark />
        </header>

        <section className="mx-auto mt-16 w-full max-w-3xl sm:mt-24 lg:mt-28">
          <div className="mb-9 text-center sm:mb-11">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700">
              <Sparkles size={14} />
              Your AI-powered study companion
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              AI MCQ Practice
            </h1>

            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              Generate questions. Practice. Improve.
            </p>
          </div>

          <PromptComposer
            prompt={prompt}
            setPrompt={setPrompt}
            onGenerate={handleGenerate}
            loading={loading}
          />

          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          <QuestionList
            questions={questions}
            selectedAnswers={selectedAnswers}
            onSelect={handleSelect}
            submitted={Boolean(result)}
          />

          {questions.length > 0 && !result && (
            <div className="mt-7 flex justify-end">
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto"
              >
                {submitting ? "Submitting..." : "Submit Exam"}
                {!submitting && <ArrowUpRight size={17} />}
              </button>
            </div>
          )}

          <ExamResult result={result} />

          <p className="mt-5 text-center text-xs leading-6 text-slate-400 sm:text-sm">
            Create your practice session with a simple instruction.
          </p>
        </section>
      </div>
    </main>
  );
}
