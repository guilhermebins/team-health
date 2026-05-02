import { useState } from "react";

type EmotionOption = {
  id: string;
  emoji: string;
  bgClass: string;
  ringClass: string;
};

const emotionOptions: EmotionOption[] = [
  { id: "very-sad", emoji: "🤮", bgClass: "bg-lime-800", ringClass: "ring-lime-500" },
  { id: "sad", emoji: "🤢", bgClass: "bg-lime-700", ringClass: "ring-lime-400" },
  { id: "very-bad", emoji: "😡", bgClass: "bg-red-500", ringClass: "ring-red-300" },
  { id: "bad", emoji: "😕", bgClass: "bg-orange-500", ringClass: "ring-orange-300" },
  { id: "ok", emoji: "😐", bgClass: "bg-yellow-400", ringClass: "ring-yellow-300" },
  { id: "good", emoji: "🙂", bgClass: "bg-lime-400", ringClass: "ring-lime-300" },
  { id: "great", emoji: "😄", bgClass: "bg-green-500", ringClass: "ring-green-300" },
  { id: "silly", emoji: "🤪", bgClass: "bg-cyan-500", ringClass: "ring-cyan-300" },
];

function App() {
  const [selectedEmotionId, setSelectedEmotionId] = useState<string | null>(null);
  const selectedEmotion = emotionOptions.find((emotion) => emotion.id === selectedEmotionId);
  const selectedEmoji = selectedEmotion?.emoji ?? "😶";
  const selectedBackgroundClass =
    selectedEmotionId === "very-sad"
      ? "bg-lime-800/50"
      : selectedEmotionId === "sad"
        ? "bg-lime-700/50"
        : selectedEmotionId === "very-bad"
      ? "bg-red-500/50"
      : selectedEmotionId === "bad"
        ? "bg-orange-500/50"
        : selectedEmotionId === "ok"
          ? "bg-yellow-400/50"
          : selectedEmotionId === "good"
            ? "bg-lime-400/50"
            : selectedEmotionId === "silly"
              ? "tricolor-animated-bg"
            : selectedEmotionId === "great"
              ? "bg-green-500/50"
              : "bg-slate-200";

  return (
    <main className="min-h-screen bg-slate-200 px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-[390px] rounded-[3rem] bg-black p-2.5 shadow-2xl ring-2 ring-slate-800">
        <div className="relative aspect-[390/844] overflow-hidden rounded-[2.6rem] bg-slate-100">
          <div className="pointer-events-none absolute left-1/2 top-2.5 z-10 h-7 w-32 -translate-x-1/2 rounded-full bg-black" />

          <section
            className={`flex h-full w-full flex-col items-center justify-center px-4 pb-14 pt-16 transition-colors duration-300 sm:px-5 ${selectedBackgroundClass}`}
          >
            <h1 className="text-center text-2xl font-bold text-slate-800">How are you feeling now?</h1>
            <p className="mt-2 text-center text-sm text-slate-600">
              Click the emoji that matches your current emotion.
            </p>

            <div className="mt-5 flex flex-col items-center">
              <span className="text-7xl leading-none" aria-live="polite" aria-atomic="true">
                {selectedEmoji}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {emotionOptions.map((emotion) => {
                const isSelected = emotion.id === selectedEmotionId;

                return (
                  <button
                    key={emotion.id}
                    type="button"
                    onClick={() => setSelectedEmotionId(emotion.id)}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-xl transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${emotion.ringClass} ${
                      isSelected ? "bg-slate-50 shadow-md" : "bg-white"
                    } cursor-pointer`}
                    aria-pressed={isSelected}
                  >
                    <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${emotion.bgClass}`}>
                      {emotion.emoji}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-center text-base text-slate-700">Tap one emoji to select your current emotion.</p>
          </section>

          <div className="pointer-events-none absolute bottom-2.5 left-1/2 h-1.5 w-28 -translate-x-1/2 rounded-full bg-slate-300" />
        </div>
      </div>
    </main>
  );
}

export default App;
