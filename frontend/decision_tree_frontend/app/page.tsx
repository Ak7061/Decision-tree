"use client";

import { FormEvent, useMemo, useState } from "react";

type StudentFeatures = {
  cgpa: number;
  internships: number;
  projects: number;
  aptitude_score: number;
  communication_score: number;
  backlogs: number;
};

type PlacementResponse = {
  placed: boolean;
  probability: number;
  model: string;
};

type SalaryResponse = {
  expected_salary_lpa: number;
  model: string;
};

const initialFeatures: StudentFeatures = {
  cgpa: 8.1,
  internships: 2,
  projects: 4,
  aptitude_score: 78,
  communication_score: 82,
  backlogs: 0,
};

const fields: Array<{
  key: keyof StudentFeatures;
  label: string;
  min: number;
  max: number;
  step: number;
  suffix?: string;
}> = [
  { key: "cgpa", label: "CGPA", min: 0, max: 10, step: 0.1 },
  { key: "internships", label: "Internships", min: 0, max: 6, step: 1 },
  { key: "projects", label: "Projects", min: 0, max: 10, step: 1 },
  {
    key: "aptitude_score",
    label: "Aptitude",
    min: 0,
    max: 100,
    step: 1,
    suffix: "%",
  },
  {
    key: "communication_score",
    label: "Communication",
    min: 0,
    max: 100,
    step: 1,
    suffix: "%",
  },
  { key: "backlogs", label: "Backlogs", min: 0, max: 10, step: 1 },
];

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ??
  "http://localhost:8000";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function localPlacementScore(features: StudentFeatures) {
  const score =
    (features.cgpa / 10) * 0.35 +
    (features.aptitude_score / 100) * 0.25 +
    (features.communication_score / 100) * 0.2 +
    (Math.min(features.internships, 3) / 3) * 0.1 +
    (Math.min(features.projects, 5) / 5) * 0.1 -
    (Math.min(features.backlogs, 5) / 5) * 0.2;

  return clamp(Math.round(score * 100), 0, 100);
}

function localSalaryEstimate(features: StudentFeatures) {
  const salary =
    2.5 +
    features.cgpa * 0.45 +
    features.internships * 0.35 +
    features.projects * 0.2 +
    features.aptitude_score * 0.015 +
    features.communication_score * 0.012 -
    features.backlogs * 0.3;

  return Math.max(0, salary);
}

function formatNumber(value: number, digits = 1) {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value);
}

export default function Home() {
  const [features, setFeatures] = useState<StudentFeatures>(initialFeatures);
  const [placement, setPlacement] = useState<PlacementResponse | null>(null);
  const [salary, setSalary] = useState<SalaryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const readiness = useMemo(() => localPlacementScore(features), [features]);
  const salaryPreview = useMemo(() => localSalaryEstimate(features), [features]);
  const topSignals = useMemo(
    () => [
      {
        label: "Academic",
        value: Math.round((features.cgpa / 10) * 100),
        color: "bg-emerald-600",
      },
      {
        label: "Aptitude",
        value: Math.round(features.aptitude_score),
        color: "bg-sky-600",
      },
      {
        label: "Communication",
        value: Math.round(features.communication_score),
        color: "bg-violet-600",
      },
      {
        label: "Practical",
        value: Math.round(
          ((Math.min(features.internships, 3) / 3 +
            Math.min(features.projects, 5) / 5) /
            2) *
            100,
        ),
        color: "bg-amber-500",
      },
    ],
    [features],
  );

  function updateFeature(key: keyof StudentFeatures, value: number) {
    const field = fields.find((item) => item.key === key);
    if (!field) return;

    const nextValue = clamp(value, field.min, field.max);
    setFeatures((current) => ({
      ...current,
      [key]: field.step === 1 ? Math.round(nextValue) : nextValue,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const [placementResponse, salaryResponse] = await Promise.all([
        fetch(`${apiBaseUrl}/predict/placement`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(features),
        }),
        fetch(`${apiBaseUrl}/predict/salary`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(features),
        }),
      ]);

      if (!placementResponse.ok || !salaryResponse.ok) {
        throw new Error("Prediction API returned an error.");
      }

      setPlacement((await placementResponse.json()) as PlacementResponse);
      setSalary((await salaryResponse.json()) as SalaryResponse);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to reach the prediction API.",
      );
      setPlacement(null);
      setSalary(null);
    } finally {
      setIsLoading(false);
    }
  }

  const probability = placement
    ? Math.round(placement.probability * 100)
    : readiness;
  const expectedSalary = salary?.expected_salary_lpa ?? salaryPreview;
  const outcome = placement
    ? placement.placed
      ? "Placement likely"
      : "Needs improvement"
    : "Preview score";

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-zinc-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 border-b border-zinc-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-emerald-700">
              Student Placement In    telligence
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-zinc-950 sm:text-4xl">
              Candidate sco9844recard
            </h1>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Metric label="Readiness" value={`${probability}%`} />
            <Metric label="Package" value={`${formatNumber(expectedSalary)} LPA`} />
            <Metric label="Projects" value={String(features.projects)} />
            <Metric label="Backlogs" value={String(features.backlogs)} />
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:p-5"
          >
            <div className="flex items-center justify-between gap-4 border-b border-zinc-100 pb-4">
              <div>
                <h2 className="text-lg font-semibold">Student profile</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  {apiBaseUrl.replace(/^https?:\/\//, "")}
                </p>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="h-10 rounded-md bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
              >
                {isLoading ? "Analyzing" : "Analyze"}
              </button>
            </div>

            {error ? (
              <div className="mt-4 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                {error}
              </div>
            ) : null}

            <div className="mt-5 grid gap-5">
              {fields.map((field) => (
                <label
                  key={field.key}
                  className="grid gap-2 rounded-md border border-zinc-100 bg-zinc-50 p-3"
                >
                  <span className="flex items-center justify-between gap-3 text-sm font-medium text-zinc-700">
                    <span>{field.label}</span>
                    <span className="text-zinc-950">
                      {features[field.key]}
                      {field.suffix ?? ""}
                    </span>
                  </span>
                  <div className="grid grid-cols-[minmax(0,1fr)_76px] items-center gap-3">
                    <input
                      type="range"
                      min={field.min}
                      max={field.max}
                      step={field.step}
                      value={features[field.key]}
                      onChange={(event) =>
                        updateFeature(field.key, Number(event.target.value))
                      }
                      className="h-2 w-full accent-emerald-700"
                    />
                    <input
                      type="number"
                      min={field.min}
                      max={field.max}
                      step={field.step}
                      value={features[field.key]}
                      onChange={(event) =>
                        updateFeature(field.key, Number(event.target.value))
                      }
                      className="h-9 rounded-md border border-zinc-200 bg-white px-2 text-right text-sm outline-none focus:border-emerald-600"
                    />
                  </div>
                </label>
              ))}
            </div>
          </form>

          <div className="grid gap-6">
            <section className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-zinc-500">Outcome</p>
                  <h2 className="mt-1 text-2xl font-semibold">{outcome}</h2>
                </div>
                <div className="flex size-28 items-center justify-center rounded-full border-[10px] border-emerald-600 bg-emerald-50 text-2xl font-semibold text-emerald-800">
                  {probability}%
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <ResultTile
                  label="Placement probability"
                  value={`${probability}%`}
                  tone={probability >= 55 ? "emerald" : "amber"}
                />
                <ResultTile
                  label="Expected package"
                  value={`${formatNumber(expectedSalary)} LPA`}
                  tone="sky"
                />
              </div>

              <div className="mt-5 space-y-3">
                {topSignals.map((signal) => (
                  <SignalBar key={signal.label} {...signal} />
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-zinc-500">
                    Decision path
                  </p>
                  <h2 className="mt-1 text-lg font-semibold">
                    Current student routing
                  </h2>
                </div>
                <span className="rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600">
                  {placement?.model ?? "local-preview"}
                </span>
              </div>

              <div className="mt-5 grid gap-3">
                <DecisionStep
                  label="CGPA threshold"
                  value={`${features.cgpa} / 10`}
                  active={features.cgpa >= 7}
                />
                <DecisionStep
                  label="Aptitude threshold"
                  value={`${features.aptitude_score} / 100`}
                  active={features.aptitude_score >= 65}
                />
                <DecisionStep
                  label="Practical profile"
                  value={`${features.internships} internships, ${features.projects} projects`}
                  active={features.internships + features.projects >= 4}
                />
                <DecisionStep
                  label="Backlog risk"
                  value={`${features.backlogs} active`}
                  active={features.backlogs <= 1}
                />
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-md border border-zinc-200 bg-white px-3 py-2 shadow-sm">
      <p className="text-xs font-medium text-zinc-500">{label}</p>
      <p className="mt-1 truncate text-lg font-semibold text-zinc-950">
        {value}
      </p>
    </div>
  );
}

function ResultTile({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "emerald" | "amber" | "sky";
}) {
  const toneClass = {
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-800",
    amber: "border-amber-200 bg-amber-50 text-amber-800",
    sky: "border-sky-200 bg-sky-50 text-sky-800",
  }[tone];

  return (
    <div className={`rounded-md border p-3 ${toneClass}`}>
      <p className="text-xs font-medium opacity-80">{label}</p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
    </div>
  );
}

function SignalBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="font-medium text-zinc-700">{label}</span>
        <span className="text-zinc-500">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-zinc-100">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${clamp(value, 0, 100)}%` }}
        />
      </div>
    </div>
  );
}

function DecisionStep({
  label,
  value,
  active,
}: {
  label: string;
  value: string;
  active: boolean;
}) {
  return (
    <div className="grid grid-cols-[20px_minmax(0,1fr)_auto] items-center gap-3 rounded-md border border-zinc-100 bg-zinc-50 px-3 py-3">
      <span
        className={`size-3 rounded-full ${
          active ? "bg-emerald-600" : "bg-amber-500"
        }`}
      />
      <span className="min-w-0 text-sm font-medium text-zinc-700">{label}</span>
      <span className="text-right text-sm text-zinc-500">{value}</span>
    </div>
  );
}
