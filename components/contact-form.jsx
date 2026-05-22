"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { FormField, TextArea, TextInput } from "@/components/ui/form-field";
import { planCards } from "@/content/site-content";

const questions = [
  {
    id: "status",
    label: "Current status",
    prompt: "Which best describes the person using Revival365?",
    options: [
      { label: "Prediabetes", scores: { Essential: 2, Advanced: 1 } },
      { label: "Type 2 diabetes", scores: { Advanced: 2, "Premium Reversal": 2 } },
      { label: "Not sure / family member", scores: { Essential: 2, Advanced: 1 } }
    ]
  },
  {
    id: "goal",
    label: "Main goal",
    prompt: "What is the main goal right now?",
    options: [
      { label: "Understand glucose patterns", scores: { Essential: 3, Advanced: 1 } },
      { label: "Reduce spikes and improve daily habits", scores: { Advanced: 3, Essential: 1 } },
      { label: "Structured reversal/remission-focused support", scores: { "Premium Reversal": 4, Advanced: 1 } }
    ]
  },
  {
    id: "data",
    label: "Data available",
    prompt: "What health data is available or likely to be used?",
    options: [
      { label: "No CGM yet", scores: { Essential: 3 } },
      { label: "CGM available", scores: { Advanced: 3, Essential: 1 } },
      { label: "CGM + wearable/biosensor/labs available", scores: { "Premium Reversal": 3, Advanced: 2 } }
    ]
  },
  {
    id: "challenge",
    label: "Biggest challenge",
    prompt: "What is the biggest blocker day to day?",
    options: [
      { label: "Food confusion", scores: { Essential: 1, Advanced: 2 } },
      { label: "Post-meal spikes", scores: { Advanced: 3 } },
      { label: "Sleep/stress/activity inconsistency", scores: { Advanced: 2, "Premium Reversal": 2 } },
      { label: "Medication/lab context", scores: { "Premium Reversal": 4 } }
    ]
  },
  {
    id: "support",
    label: "Support preference",
    prompt: "What level of guidance would feel useful?",
    options: [
      { label: "Self-guided", scores: { Essential: 3 } },
      { label: "Coach review", scores: { Advanced: 3, "Premium Reversal": 1 } },
      { label: "Doctor/coach guided", scores: { "Premium Reversal": 4 } }
    ]
  },
  {
    id: "routine",
    label: "Routine complexity",
    prompt: "How much structure should the program provide?",
    options: [
      { label: "Simple lifestyle guidance", scores: { Essential: 3 } },
      { label: "Daily personalized actions", scores: { Advanced: 3 } },
      { label: "Deep tracking and weekly optimization", scores: { "Premium Reversal": 3, Advanced: 1 } }
    ]
  },
  {
    id: "readiness",
    label: "Readiness",
    prompt: "How ready are you to start?",
    options: [
      { label: "Exploring", scores: { Essential: 3 } },
      { label: "Ready to start soon", scores: { Advanced: 2, "Premium Reversal": 1 } },
      { label: "Need close guidance now", scores: { "Premium Reversal": 4 } }
    ]
  }
];

const initialCallback = {
  name: "",
  phone: "",
  email: "",
  note: ""
};

const resultLabels = ["Best Match", "Also Suitable", "Less Suitable"];

function getPlanReason(planName, answers) {
  const selected = Object.values(answers);
  const joined = selected.join(" ").toLowerCase();

  if (planName === "Essential") {
    if (joined.includes("exploring") || joined.includes("no cgm") || joined.includes("self-guided")) {
      return "Best for starting with structured visibility before moving into deeper tracking.";
    }
    return "Useful when the priority is a simple starting point and weekly progress visibility.";
  }

  if (planName === "Advanced") {
    if (joined.includes("post-meal") || joined.includes("daily personalized") || joined.includes("coach")) {
      return "Strong fit when food response, CGM patterns, daily actions, and coach review need to work together.";
    }
    return "Useful when glucose data and lifestyle signals need more context than a basic tracker.";
  }

  if (joined.includes("medication") || joined.includes("doctor") || joined.includes("deep tracking")) {
    return "Best fit when remission-focused progress needs deeper review, lab context, and guided optimization.";
  }
  return "Useful when the user needs the highest support level and phase-based reversal tracking.";
}

function rankPlans(answers) {
  const scores = {
    Essential: 0,
    Advanced: 0,
    "Premium Reversal": 0
  };

  questions.forEach((question) => {
    const selectedLabel = answers[question.id];
    const selected = question.options.find((option) => option.label === selectedLabel);

    if (!selected) {
      return;
    }

    Object.entries(selected.scores).forEach(([plan, score]) => {
      scores[plan] += score;
    });
  });

  return Object.entries(scores)
    .sort((first, second) => second[1] - first[1])
    .map(([name, score]) => ({
      ...planCards.find((plan) => plan.name === name),
      score,
      reason: getPlanReason(name, answers)
    }));
}

function CallbackForm({ onSubmitted }) {
  const [callback, setCallback] = useState(initialCallback);

  function handleChange(event) {
    const { name, value } = event.target;
    setCallback((current) => ({
      ...current,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const subject = encodeURIComponent("Revival365 callback request");
    const body = encodeURIComponent(
      [
        `Name: ${callback.name}`,
        `Phone: ${callback.phone}`,
        `Email: ${callback.email || "Not provided"}`,
        "",
        "Preferred callback note:",
        callback.note || "Not provided"
      ].join("\n")
    );

    window.location.href = `mailto:support@revival365.health?subject=${subject}&body=${body}`;
    onSubmitted();
  }

  return (
    <form className="mt-5 rounded-[24px] border border-[var(--border)] bg-white p-5" onSubmit={handleSubmit}>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--blue)]">
        Request a callback
      </p>
      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
        Submit opens your email app with the callback details ready to send.
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <FormField label="Name">
          <TextInput
            name="name"
            onChange={handleChange}
            required
            value={callback.name}
          />
        </FormField>
        <FormField label="Phone">
          <TextInput
            name="phone"
            onChange={handleChange}
            required
            type="tel"
            value={callback.phone}
          />
        </FormField>
        <FormField className="md:col-span-2" label="Email">
          <TextInput
            name="email"
            onChange={handleChange}
            type="email"
            value={callback.email}
          />
        </FormField>
      </div>
      <FormField className="mt-4 block" label="Preferred callback note">
        <TextArea
          name="note"
          onChange={handleChange}
          placeholder="Example: Please call in the evening. I want to discuss CGM and plan options."
          value={callback.note}
        />
      </FormField>
      <Button className="mt-5" type="submit">
        Submit Callback Request
      </Button>
    </form>
  );
}

export function ContactForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [showCallback, setShowCallback] = useState(false);
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  const currentQuestion = questions[step];
  const selectedAnswer = answers[currentQuestion?.id];
  const rankedPlans = useMemo(() => rankPlans(answers), [answers]);

  function selectAnswer(questionId, label) {
    setAnswers((current) => ({
      ...current,
      [questionId]: label
    }));
  }

  function goNext() {
    if (step === questions.length - 1) {
      setShowResult(true);
      return;
    }

    setStep((current) => current + 1);
  }

  function retakeQuiz() {
    setStep(0);
    setAnswers({});
    setShowResult(false);
    setShowCallback(false);
    setCallbackSubmitted(false);
  }

  if (showResult) {
    return (
      <div className="glass-panel rounded-[28px] p-6 md:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--emerald)]">
          Your plan match
        </p>
        <h2 className="mt-3 text-3xl font-semibold leading-tight text-[var(--navy)]">
          Based on your answers, these plans are the best fit.
        </h2>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          This is a guidance recommendation only. Revival365 supports diabetes
          management and metabolic health improvement, but it does not replace medical advice.
        </p>

        <div className="mt-6 grid gap-4">
          {rankedPlans.map((plan, index) => (
            <div
              className={`rounded-[24px] border p-5 ${
                index === 0
                  ? "border-transparent bg-[var(--navy)] text-white"
                  : "border-[var(--border)] bg-white"
              }`}
              key={plan.name}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${index === 0 ? "text-[#8db8ff]" : "text-[var(--blue)]"}`}>
                    {resultLabels[index]}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold">{plan.name} Plan</h3>
                  <p className={`mt-2 text-xl font-semibold ${index === 0 ? "text-white" : "text-[var(--navy)]"}`}>
                    {plan.price}
                  </p>
                  <p className={`mt-1 text-sm ${index === 0 ? "text-slate-300" : "text-[var(--muted)]"}`}>
                    {plan.duration}
                  </p>
                  <p className={`mt-2 text-sm leading-7 ${index === 0 ? "text-slate-200" : "text-[var(--muted)]"}`}>
                    {plan.reason}
                  </p>
                </div>
                <div className={`rounded-full px-3 py-1 text-xs font-semibold ${index === 0 ? "bg-white text-[var(--navy)]" : "bg-[var(--blue-soft)] text-[var(--blue)]"}`}>
                  Score {plan.score}
                </div>
              </div>
              <ul className={`mt-4 grid gap-2 text-sm ${index === 0 ? "text-slate-200" : "text-[var(--text)]"}`}>
                {[plan.cgm, plan.labs, plan.consultations, ...plan.includes.slice(0, 3)].map((item) => (
                  <li className="flex items-start gap-2" key={item}>
                    <span className={`mt-1.5 h-2 w-2 rounded-full ${index === 0 ? "bg-[var(--emerald)]" : "bg-[var(--blue)]"}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button onClick={() => setShowCallback(true)} type="button">
            Request a Callback
          </Button>
          <Link className="btn btn-secondary" href="/plans">
            Compare Plans
          </Link>
          <Button onClick={retakeQuiz} type="button" variant="secondary">
            Retake Quiz
          </Button>
        </div>

        {showCallback && !callbackSubmitted ? (
          <CallbackForm onSubmitted={() => setCallbackSubmitted(true)} />
        ) : null}

        {callbackSubmitted ? (
          <div className="mt-5 rounded-[24px] border border-[rgba(15,159,118,0.2)] bg-[var(--emerald-soft)] p-5">
            <p className="text-sm font-semibold text-[var(--emerald)]">
              Your callback email is ready to send. If your email app did not open, email support@revival365.health with your name and phone number.
            </p>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-[28px] p-6 md:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--blue)]">
            Step {step + 1} of {questions.length}
          </p>
          <h2 className="mt-2 text-3xl font-semibold leading-tight text-[var(--navy)]">
            {currentQuestion.prompt}
          </h2>
        </div>
        <div className="h-2 rounded-full bg-[var(--blue-soft)] sm:w-36">
          <div
            className="h-full rounded-full bg-[var(--blue)] transition-all"
            style={{ width: `${((step + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
        {currentQuestion.label}
      </p>

      <div className="mt-5 grid gap-3">
        {currentQuestion.options.map((option) => {
          const isSelected = selectedAnswer === option.label;

          return (
            <button
              className={`rounded-[22px] border p-4 text-left text-base font-semibold transition ${
                isSelected
                  ? "border-transparent bg-[var(--navy)] text-white shadow-[0_16px_36px_rgba(16,33,66,0.16)]"
                  : "border-[var(--border)] bg-white text-[var(--navy)] hover:border-[rgba(44,126,248,0.3)]"
              }`}
              key={option.label}
              onClick={() => selectAnswer(currentQuestion.id, option.label)}
              style={isSelected ? { color: "#ffffff" } : undefined}
              type="button"
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <Button
          disabled={step === 0}
          onClick={() => setStep((current) => Math.max(0, current - 1))}
          type="button"
          variant="secondary"
        >
          Back
        </Button>
        <Button
          className="disabled:cursor-not-allowed disabled:opacity-40"
          disabled={!selectedAnswer}
          onClick={goNext}
          type="button"
        >
          {step === questions.length - 1 ? "See My Match" : "Next"}
        </Button>
      </div>
    </div>
  );
}
