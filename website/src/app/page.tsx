"use client";

import { useState } from "react";

/* ---------- Data ---------- */

const topics = [
  {
    icon: "📈",
    title: "Linear Regression",
    tag: "Supervised",
    text: "Fit a straight line to data to predict a number, such as the price of a house from its size.",
  },
  {
    icon: "🎯",
    title: "Logistic Regression",
    tag: "Supervised",
    text: "Predict a yes/no outcome by turning a score into a probability with the sigmoid function.",
  },
  {
    icon: "🌳",
    title: "Decision Trees",
    tag: "Supervised",
    text: "Split data with simple questions, like a flowchart, to reach a prediction that is easy to explain.",
  },
  {
    icon: "🔵",
    title: "K-Means Clustering",
    tag: "Unsupervised",
    text: "Group similar data points together without any labels, for example customer segments.",
  },
  {
    icon: "🧠",
    title: "Neural Networks",
    tag: "Deep Learning",
    text: "Layers of connected neurons that learn complex patterns such as images, speech, and text.",
  },
  {
    icon: "✅",
    title: "Model Evaluation",
    tag: "Essentials",
    text: "Measure how good a model is with accuracy, precision, recall, and train/test splits.",
  },
];

const steps = [
  { n: "1", title: "Learn the idea", text: "Read a short, plain-language explanation of each topic." },
  { n: "2", title: "Play with it", text: "Move sliders and see how the model changes in real time." },
  { n: "3", title: "Test yourself", text: "Answer quiz questions and get instant feedback." },
  { n: "4", title: "Apply it", text: "Use the ideas in your course project and exams." },
];

const points: [number, number][] = [
  [1, 3.1],
  [2, 4.8],
  [3, 7.2],
  [4, 8.9],
  [5, 11.3],
  [6, 12.7],
  [7, 15.4],
  [8, 16.8],
  [9, 19.2],
  [10, 21.1],
];

const quiz = [
  {
    q: "Which type of learning uses labelled data?",
    options: ["Supervised learning", "Unsupervised learning", "Clustering", "None of these"],
    answer: 0,
  },
  {
    q: "In linear regression, what do we try to minimise?",
    options: ["The number of features", "Mean squared error", "The number of data points", "The learning time"],
    answer: 1,
  },
  {
    q: "What is K-means mainly used for?",
    options: ["Predicting yes/no answers", "Grouping similar data points", "Drawing graphs", "Cleaning text"],
    answer: 1,
  },
  {
    q: "What is the output range of the sigmoid function?",
    options: ["−1 to 1", "0 to 100", "0 to 1", "−∞ to ∞"],
    answer: 2,
  },
  {
    q: "What does overfitting mean?",
    options: [
      "The model is too simple",
      "The model memorises training data and performs badly on new data",
      "The model has no data",
      "The model trains too fast",
    ],
    answer: 1,
  },
];

/* ---------- Interactive regression demo ---------- */

function RegressionDemo() {
  const [m, setM] = useState(1);
  const [b, setB] = useState(0);

  const n = points.length;
  const mse = points.reduce((s, [x, y]) => s + (y - (m * x + b)) ** 2, 0) / n;

  const mx = points.reduce((s, [x]) => s + x, 0) / n;
  const my = points.reduce((s, [, y]) => s + y, 0) / n;
  const bestM =
    points.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) /
    points.reduce((s, [x]) => s + (x - mx) ** 2, 0);
  const bestB = my - bestM * mx;

  const px = (x: number) => 30 + x * 34;
  const py = (y: number) => 230 - y * 8.5;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
        <svg viewBox="0 0 400 250" className="w-full" role="img" aria-label="Scatter plot with a fitted line">
          <line x1="30" y1="230" x2="380" y2="230" stroke="#475569" strokeWidth="1" />
          <line x1="30" y1="10" x2="30" y2="230" stroke="#475569" strokeWidth="1" />
          {points.map(([x, y]) => (
            <line
              key={`r-${x}`}
              x1={px(x)}
              y1={py(y)}
              x2={px(x)}
              y2={py(m * x + b)}
              stroke="#f472b6"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          ))}
          <line
            x1={px(0)}
            y1={py(b)}
            x2={px(10)}
            y2={py(m * 10 + b)}
            stroke="#818cf8"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {points.map(([x, y]) => (
            <circle key={`p-${x}`} cx={px(x)} cy={py(y)} r="5" fill="#34d399" />
          ))}
          <text x="375" y="246" fontSize="10" fill="#94a3b8" textAnchor="end">
            x (input)
          </text>
          <text x="36" y="18" fontSize="10" fill="#94a3b8">
            y (output)
          </text>
        </svg>
        <p className="mt-2 text-xs text-slate-400">
          Green dots are data. The purple line is your model. Pink dashed lines are the errors.
        </p>
      </div>

      <div className="flex flex-col justify-center gap-6">
        <div>
          <div className="mb-1 flex justify-between text-sm">
            <label htmlFor="slope" className="font-medium text-slate-200">
              Slope (m)
            </label>
            <span className="font-mono text-indigo-300">{m.toFixed(1)}</span>
          </div>
          <input
            id="slope"
            type="range"
            min={0}
            max={4}
            step={0.1}
            value={m}
            onChange={(e) => setM(parseFloat(e.target.value))}
            className="w-full accent-indigo-500"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-sm">
            <label htmlFor="intercept" className="font-medium text-slate-200">
              Intercept (b)
            </label>
            <span className="font-mono text-indigo-300">{b.toFixed(1)}</span>
          </div>
          <input
            id="intercept"
            type="range"
            min={-5}
            max={10}
            step={0.1}
            value={b}
            onChange={(e) => setB(parseFloat(e.target.value))}
            className="w-full accent-indigo-500"
          />
        </div>

        <div className="rounded-xl bg-slate-900/70 p-4">
          <p className="text-sm text-slate-400">Mean squared error (lower is better)</p>
          <p className="font-mono text-3xl font-semibold text-pink-300">{mse.toFixed(2)}</p>
          <p className="mt-1 font-mono text-sm text-slate-400">
            y = {m.toFixed(1)}x {b >= 0 ? "+" : "−"} {Math.abs(b).toFixed(1)}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => {
              setM(Math.min(4, Math.max(0, Math.round(bestM * 10) / 10)));
              setB(Math.min(10, Math.max(-5, Math.round(bestB * 10) / 10)));
            }}
            className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-400"
          >
            Show best fit
          </button>
          <button
            onClick={() => {
              setM(1);
              setB(0);
            }}
            className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-white/10"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Quiz ---------- */

function Quiz() {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered = Object.keys(picked).length;
  const score = quiz.filter((item, i) => picked[i] === item.answer).length;

  return (
    <div className="space-y-5">
      {quiz.map((item, i) => (
        <div key={item.q} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
          <p className="mb-3 font-medium text-slate-100">
            {i + 1}. {item.q}
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {item.options.map((opt, oi) => {
              const chosen = picked[i];
              let style = "border-white/15 text-slate-200 hover:bg-white/10";
              if (chosen !== undefined) {
                if (oi === item.answer) style = "border-emerald-400 bg-emerald-500/20 text-emerald-200";
                else if (oi === chosen) style = "border-rose-400 bg-rose-500/20 text-rose-200";
                else style = "border-white/10 text-slate-500";
              }
              return (
                <button
                  key={opt}
                  disabled={chosen !== undefined}
                  onClick={() => setPicked({ ...picked, [i]: oi })}
                  className={`rounded-lg border px-3 py-2 text-left text-sm transition ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-indigo-500/10 p-5">
        <p className="text-slate-100">
          {answered < quiz.length
            ? `Answered ${answered} of ${quiz.length}`
            : `Your score: ${score} / ${quiz.length}${score === quiz.length ? " 🎉 Perfect!" : ""}`}
        </p>
        <button
          onClick={() => setPicked({})}
          className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-white/10"
        >
          Restart quiz
        </button>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Navbar */}
      <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-semibold text-white">
            ML Learning Hub
          </a>
          <div className="hidden gap-6 text-sm text-slate-300 sm:flex">
            <a href="#topics" className="hover:text-white">Topics</a>
            <a href="#demo" className="hover:text-white">Demo</a>
            <a href="#path" className="hover:text-white">Path</a>
            <a href="#quiz" className="hover:text-white">Quiz</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center">
          <p className="mb-4 inline-block rounded-full border border-indigo-400/40 px-4 py-1 text-xs uppercase tracking-widest text-indigo-300">
            MATH 461 · BZU Multan
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Learn Machine Learning
            <span className="block bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
              by playing with it
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            An interactive website with simple explanations, live demos, and quizzes that
            make machine learning easy to understand.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#demo"
              className="rounded-lg bg-indigo-500 px-6 py-3 font-medium text-white hover:bg-indigo-400"
            >
              Try the live demo
            </a>
            <a
              href="#topics"
              className="rounded-lg border border-white/20 px-6 py-3 font-medium text-slate-100 hover:bg-white/10"
            >
              Browse topics
            </a>
          </div>

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-4">
            {[
              ["6", "Core topics"],
              ["1", "Live demo"],
              ["5", "Quiz questions"],
            ].map(([num, label]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-3xl font-bold text-white">{num}</p>
                <p className="text-sm text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section id="topics" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold text-white">What you will learn</h2>
        <p className="mt-2 text-slate-400">Six core ideas that cover the heart of machine learning.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <div
              key={t.title}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 transition hover:-translate-y-1 hover:border-indigo-400/50"
            >
              <div className="text-3xl">{t.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-white">{t.title}</h3>
              <span className="mt-2 inline-block rounded-full bg-indigo-500/20 px-3 py-0.5 text-xs text-indigo-300">
                {t.tag}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo */}
      <section id="demo" className="bg-slate-900/40 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold text-white">Live demo: fit a line to data</h2>
          <p className="mt-2 mb-10 max-w-2xl text-slate-400">
            Move the sliders to make the line match the data. Watch the error fall. Then press
            “Show best fit” to see what the computer finds.
          </p>
          <RegressionDemo />
        </div>
      </section>

      {/* Learning path */}
      <section id="path" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold text-white">How this hub works</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border border-white/10 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 font-bold text-white">
                {s.n}
              </div>
              <h3 className="mt-4 font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quiz */}
      <section id="quiz" className="bg-slate-900/40 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-bold text-white">Test yourself</h2>
          <p className="mt-2 mb-8 text-slate-400">Pick an answer to see right away if you are correct.</p>
          <Quiz />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 text-center text-sm text-slate-500">
        <p>ML Learning Hub · MATH 461 · Bahauddin Zakariya University, Multan</p>
        <p className="mt-1">Built with Next.js, Tailwind CSS, and Vercel</p>
      </footer>
    </div>
  );
}
