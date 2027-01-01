import React, { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Landing from "./components/Landing.jsx";
import SelfAssessment from "./components/SelfAssessment.jsx";
import Questionnaire from "./components/Questionnaire.jsx";
import Concepts from "./components/Concepts.jsx";
import Results from "./components/Results.jsx";
import Sandbox from "./components/Sandbox.jsx";
import CodeModal from "./components/CodeModal.jsx";
import NegativeCursor from "./components/NegativeCursor.jsx";
import { SELF_SPHERES } from "./data/axes.js";
import { getQuestionsForLength } from "./data/questions.js";
import { computeAxesFromAnswers, getProfileFromHash } from "./engine/score.js";

const STORAGE_KEY = "tensor20.state.v1";
const THEME_KEY = "tensor20.theme";

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}
const DEFAULT_SELF = Object.fromEntries(SELF_SPHERES.map((s) => [s.id, 5]));

function loadSavedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return {
      screen: [
        "landing",
        "self",
        "quiz",
        "concepts",
        "results",
        "sandbox",
      ].includes(parsed.screen)
        ? parsed.screen
        : "landing",
      testLength: parsed.testLength === "full" ? "full" : "express",
      selfRatings: { ...DEFAULT_SELF, ...(parsed.selfRatings || {}) },
      answers:
        parsed.answers && typeof parsed.answers === "object"
          ? parsed.answers
          : {},
      conceptRatings:
        parsed.conceptRatings && typeof parsed.conceptRatings === "object"
          ? parsed.conceptRatings
          : {},
      axesOverride:
        Array.isArray(parsed.axesOverride) && parsed.axesOverride.length === 20
          ? parsed.axesOverride
          : null,
      isGuest: Boolean(parsed.isGuest),
    };
  } catch {
    return null;
  }
}

function clearHash() {
  if (window.location.hash) {
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
  }
}

export default function App() {
  const [state, setState] = useState(() => {
    const saved = loadSavedState();
    const base = saved || {
      screen: "landing",
      testLength: "express",
      selfRatings: DEFAULT_SELF,
      answers: {},
      conceptRatings: {},
      axesOverride: null,
      isGuest: false,
    };
    const shared = getProfileFromHash();
    if (shared) {
      return {
        ...base,
        axesOverride: shared,
        isGuest: true,
        screen: "results",
      };
    }
    return base;
  });
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  // Тёмная/светлая тема: класс на <html> + запоминание выбора
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Приватный режим браузера
    }
  }, [theme]);

  // Сохранение прогресса
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Игнорируем ограничения приватного режима
    }
  }, [state]);

  // Шаринг через URL-хэш: #profile=...
  useEffect(() => {
    const onHashChange = () => {
      const shared = getProfileFromHash();
      if (shared) {
        setState((prev) => ({
          ...prev,
          axesOverride: shared,
          isGuest: true,
          screen: "results",
        }));
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (state.screen !== "quiz") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [state.screen]);

  const questions = useMemo(
    () => getQuestionsForLength(state.testLength),
    [state.testLength],
  );
  const calculatedAxes = useMemo(
    () => computeAxesFromAnswers(state.answers, questions),
    [state.answers, questions],
  );
  const axes = state.axesOverride || calculatedAxes;

  const update = (patch) => setState((prev) => ({ ...prev, ...patch }));

  const navigate = (screen) => {
    if (screen !== "results" && state.isGuest) {
      clearHash();
      update({ screen, isGuest: false, axesOverride: null });
    } else {
      update({ screen });
    }
  };

  const startSandbox = () => {
    // При входе в песочницу берём текущий профиль за исходную точку
    update({ screen: "sandbox", axesOverride: [...axes] });
  };

  const loadSharedProfile = (profile) => {
    clearHash();
    update({ axesOverride: profile, isGuest: true, screen: "results" });
  };

  const restart = () => {
    clearHash();
    setState({
      screen: "self",
      testLength: state.testLength,
      selfRatings: DEFAULT_SELF,
      answers: {},
      conceptRatings: {},
      axesOverride: null,
      isGuest: false,
    });
  };

  const handleAnswer = (questionId, value) => {
    clearHash();
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value },
      axesOverride: null,
      isGuest: false,
    }));
  };

  const hasTestData = Object.keys(state.answers).length > 0;

  return (
    <div className="relative min-h-screen bg-paper">
      {/* Сильно размытые цветовые поля + плотное зерно */}
      <div className="aurora" aria-hidden="true">
        <span className="aurora__blob aurora__blob--teal" />
        <span className="aurora__blob aurora__blob--amber" />
        <span className="aurora__blob aurora__blob--violet" />
      </div>
      <div className="page-grain" aria-hidden="true" />
      <NegativeCursor />

      <div className="relative z-10 bg-paper/45">
        <Header
          screen={state.screen}
          onNavigate={navigate}
          onSandbox={startSandbox}
          onOpenCode={() => setCodeModalOpen(true)}
          canReturnToResults={hasTestData || Boolean(state.axesOverride)}
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === "dark" ? "light" : "dark"))
          }
        />

        <main className="mx-auto max-w-[1180px] px-4 py-6 sm:px-6 sm:py-8">
          {state.screen === "landing" && (
            <Landing
              testLength={state.testLength}
              setTestLength={(testLength) => update({ testLength })}
              onStart={() => {
                clearHash();
                update({ screen: "self", axesOverride: null, isGuest: false });
              }}
              onSandbox={startSandbox}
            />
          )}

          {state.screen === "self" && (
            <SelfAssessment
              ratings={state.selfRatings}
              onChange={(selfRatings) => update({ selfRatings })}
              onBack={() => navigate("landing")}
              onNext={() => navigate("quiz")}
            />
          )}

          {state.screen === "quiz" && (
            <Questionnaire
              testLength={state.testLength}
              answers={state.answers}
              onAnswer={handleAnswer}
              onBack={() => navigate("self")}
              onFinish={() => {
                clearHash();
                update({ screen: "concepts" });
              }}
            />
          )}

          {state.screen === "concepts" && (
            <Concepts
              ratings={state.conceptRatings}
              onChange={(conceptRatings) => update({ conceptRatings })}
              onBack={() => navigate("quiz")}
              onFinish={() => {
                clearHash();
                update({
                  axesOverride: null,
                  isGuest: false,
                  screen: "results",
                });
              }}
            />
          )}

          {state.screen === "results" && (
            <Results
              axes={axes}
              selfRatings={state.selfRatings}
              conceptRatings={state.conceptRatings}
              isGuest={state.isGuest}
              onSandbox={startSandbox}
              onRestart={restart}
            />
          )}

          {state.screen === "sandbox" && (
            <Sandbox
              axes={axes}
              onChange={(axesOverride) => {
                clearHash();
                update({ axesOverride, isGuest: false });
              }}
              onApply={() => update({ screen: "results" })}
              onOpenCode={() => setCodeModalOpen(true)}
            />
          )}
        </main>

        <footer className="mt-8 border-t-2 border-line bg-surface">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-[9px] font-bold uppercase tracking-[0.14em] text-muted sm:px-6">
            <span>20 осей · нейтральная карта политических взглядов</span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-poleA" />
              <span className="h-2.5 w-2.5 bg-poleB" />
              <span className="h-2.5 w-2.5 bg-accent" />
              расчёты локально в браузере
            </span>
          </div>
        </footer>
      </div>

      <CodeModal
        open={codeModalOpen}
        onClose={() => setCodeModalOpen(false)}
        axes={axes}
        onLoadProfile={loadSharedProfile}
      />
    </div>
  );
}
