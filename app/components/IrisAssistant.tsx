"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "iris";
  content: string;
};

type IrisPosition = {
  x: number;
  y: number;
  rotate: number;
};

const IRIS_GREETING =
  "Hello! I'm IRIS. I'm here to help you better know Utkarsh Vanjari.";

export default function IrisAssistant() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  const [irisPosition, setIrisPosition] =
    useState<IrisPosition>({
      x: 0,
      y: 0,
      rotate: 0,
    });

  const messagesEndRef =
    useRef<HTMLDivElement | null>(null);

  const greetingPlayed =
    useRef(false);

  /*
  ============================================================
  SMOOTH BALLOON-LIKE FLOATING
  ============================================================
  */

  useEffect(() => {
    let animationFrame = 0;

    let currentX =
      window.innerWidth * 0.78;

    let currentY =
      window.innerHeight * 0.70;

    let currentRotate = 0;

    let targetX = currentX;
    let targetY = currentY;
    let targetRotate = 0;

    /*
    IRIS slowly travels through
    different areas of the portfolio.
    */

    const path = [
      {
        x: 0.82,
        y: 0.72,
        rotate: -2,
      },
      {
        x: 0.14,
        y: 0.25,
        rotate: 2,
      },
      {
        x: 0.82,
        y: 0.30,
        rotate: -2,
      },
      {
        x: 0.14,
        y: 0.68,
        rotate: 2,
      },
      {
        x: 0.78,
        y: 0.54,
        rotate: -2,
      },
      {
        x: 0.18,
        y: 0.38,
        rotate: 2,
      },
      {
        x: 0.76,
        y: 0.70,
        rotate: -1,
      },
    ];

    const easeInOut = (
      value: number
    ) => {
      return (
        value *
        value *
        (3 - 2 * value)
      );
    };

    const updateTarget = () => {
      const scrollTop =
        window.scrollY;

      const maxScroll =
        document.documentElement
          .scrollHeight -
        window.innerHeight;

      const progress =
        maxScroll > 0
          ? Math.min(
              Math.max(
                scrollTop /
                  maxScroll,
                0
              ),
              1
            )
          : 0;

      const scaled =
        progress *
        (path.length - 1);

      const index = Math.min(
        Math.floor(scaled),
        path.length - 2
      );

      const localProgress =
        scaled - index;

      const start =
        path[index];

      const end =
        path[index + 1];

      const eased =
        easeInOut(
          localProgress
        );

      const pathX =
        start.x +
        (end.x - start.x) *
          eased;

      const pathY =
        start.y +
        (end.y - start.y) *
          eased;

      const pathRotate =
        start.rotate +
        (end.rotate -
          start.rotate) *
          eased;

      /*
      Character is bigger now,
      so adjust its anchor.
      */

      targetX =
        pathX *
          window.innerWidth -
        52;

      targetY =
        pathY *
          window.innerHeight -
        55;

      targetRotate =
        pathRotate;
    };

    /*
    Natural floating motion.
    Very soft and slow,
    like a balloon.
    */

    const animate = (
      time: number
    ) => {
      const balloonX =
        Math.sin(
          time / 2800
        ) * 14;

      const balloonY =
        Math.sin(
          time / 1800
        ) * 16;

      const softX =
        Math.cos(
          time / 3900
        ) * 6;

      const softY =
        Math.cos(
          time / 3100
        ) * 7;

      const balloonRotate =
        Math.sin(
          time / 3200
        ) * 2.2;

      /*
      Smooth interpolation.
      Lower number = smoother.
      */

      const followSpeed =
        0.022;

      currentX +=
        (targetX +
          balloonX +
          softX -
          currentX) *
        followSpeed;

      currentY +=
        (targetY +
          balloonY +
          softY -
          currentY) *
        followSpeed;

      currentRotate +=
        (targetRotate +
          balloonRotate -
          currentRotate) *
        0.012;

      setIrisPosition({
        x: currentX,
        y: currentY,
        rotate: currentRotate,
      });

      animationFrame =
        requestAnimationFrame(
          animate
        );
    };

    updateTarget();

    window.addEventListener(
      "scroll",
      updateTarget,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "resize",
      updateTarget
    );

    animationFrame =
      requestAnimationFrame(
        animate
      );

    return () => {
      cancelAnimationFrame(
        animationFrame
      );

      window.removeEventListener(
        "scroll",
        updateTarget
      );

      window.removeEventListener(
        "resize",
        updateTarget
      );
    };
  }, []);

  /*
  ============================================================
  GET BEST VOICE
  ============================================================
  */

  const getBestVoice =
    async (): Promise<SpeechSynthesisVoice | null> => {
      if (
        typeof window ===
          "undefined" ||
        !(
          "speechSynthesis" in
          window
        )
      ) {
        return null;
      }

      const synth =
        window.speechSynthesis;

      let voices =
        synth.getVoices();

      if (!voices.length) {
        voices =
          await new Promise<
            SpeechSynthesisVoice[]
          >((resolve) => {
            let finished = false;

            const finish = (
              result: SpeechSynthesisVoice[]
            ) => {
              if (finished) {
                return;
              }

              finished = true;
              resolve(result);
            };

            const timeout =
              window.setTimeout(
                () => {
                  finish(
                    synth.getVoices()
                  );
                },
                1200
              );

            synth.onvoiceschanged =
              () => {
                window.clearTimeout(
                  timeout
                );

                finish(
                  synth.getVoices()
                );
              };
          });
      }

      if (!voices.length) {
        return null;
      }

      /*
      Friendly female voices first.
      */

      const preferredVoices = [
        "Microsoft Aria",
        "Microsoft Jenny",
        "Microsoft Ava",
        "Microsoft Zira",
        "Google US English Female",
        "Google UK English Female",
        "Samantha",
        "Karen",
      ];

      for (
        const preferred of
          preferredVoices
      ) {
        const voice =
          voices.find(
            (item) =>
              item.name
                .toLowerCase()
                .includes(
                  preferred.toLowerCase()
                )
          );

        if (voice) {
          return voice;
        }
      }

      return (
        voices.find(
          (voice) =>
            voice.lang
              .toLowerCase()
              .startsWith("en")
        ) || voices[0]
      );
    };

  /*
  ============================================================
  SPEAK TEXT
  ============================================================
  */

  const speakText = async (
    text: string
  ) => {
    if (
      !voiceEnabled
    ) {
      return false;
    }

    if (
      typeof window ===
        "undefined" ||
      !(
        "speechSynthesis" in
        window
      )
    ) {
      console.warn(
        "IRIS: Speech synthesis is not supported."
      );

      return false;
    }

    const synth =
      window.speechSynthesis;

    synth.cancel();

    const cleanText =
      text
        .replace(
          /https?:\/\/\S+/g,
          ""
        )
        .replace(
          /\*\*/g,
          ""
        )
        .replace(
          /[*_`#]/g,
          ""
        )
        .replace(
          /\n+/g,
          " "
        )
        .trim();

    if (!cleanText) {
      return false;
    }

    const voice =
      await getBestVoice();

    const utterance =
      new SpeechSynthesisUtterance(
        cleanText
      );

    /*
    Cute / friendly voice.
    */

    utterance.rate =
      0.88;

    utterance.pitch =
      1.20;

    utterance.volume =
      1.0;

    if (voice) {
      utterance.voice =
        voice;

      utterance.lang =
        voice.lang;
    } else {
      utterance.lang =
        "en-US";
    }

    utterance.onstart =
      () => {
        setIsSpeaking(
          true
        );
      };

    utterance.onend =
      () => {
        setIsSpeaking(
          false
        );
      };

    utterance.onerror =
      (event) => {
        setIsSpeaking(
          false
        );

        console.warn(
          "IRIS voice could not start:",
          event.error ||
            "unknown"
        );
      };

    synth.resume();

    try {
      synth.speak(
        utterance
      );

      return true;
    } catch (error) {
      console.warn(
        "IRIS speech could not be started.",
        error
      );

      return false;
    }
  };

  /*
  ============================================================
  AUTO SCROLL CHAT
  ============================================================
  */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView(
      {
        behavior: "smooth",
      }
    );
  }, [
    messages,
    isTyping,
  ]);

  /*
  ============================================================
  CLEANUP VOICE
  ============================================================
  */

  useEffect(() => {
    return () => {
      if (
        typeof window !==
          "undefined" &&
        "speechSynthesis" in
          window
      ) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  /*
  ============================================================
  SEND MESSAGE
  ============================================================
  */

  const sendMessage = async (
    question?: string
  ) => {
    const userMessage =
      (
        question ??
        message
      ).trim();

    if (
      !userMessage ||
      isTyping
    ) {
      return;
    }

    setMessage("");

    setMessages(
      (previous) => [
        ...previous,
        {
          role: "user",
          content:
            userMessage,
        },
      ]
    );

    setIsTyping(true);

    try {
      const response =
        await fetch(
          "/api/iris",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              message:
                userMessage,
            }),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "IRIS could not process your request."
        );
      }

      const answer =
        typeof data?.answer ===
        "string"
          ? data.answer
          : "Sorry, I couldn't generate a response.";

      setMessages(
        (previous) => [
          ...previous,
          {
            role: "iris",
            content:
              answer,
          },
        ]
      );

      if (
        voiceEnabled
      ) {
        window.setTimeout(
          () => {
            speakText(
              answer
            );
          },
          150
        );
      }
    } catch (error) {
      console.error(
        "IRIS request error:",
        error
      );

      const errorMessage =
        "I'm having trouble connecting to my local AI engine. Please make sure Ollama is running and try again.";

      setMessages(
        (previous) => [
          ...previous,
          {
            role: "iris",
            content:
              errorMessage,
          },
        ]
      );

      if (
        voiceEnabled
      ) {
        window.setTimeout(
          () => {
            speakText(
              errorMessage
            );
          },
          150
        );
      }
    } finally {
      setIsTyping(false);
    }
  };

  /*
  ============================================================
  QUICK QUESTIONS
  ============================================================
  */

  const quickQuestions = [
    "Who is Utkarsh?",
    "What are his cybersecurity skills?",
    "What AI skills does he have?",
    "Tell me about his projects",
    "What certifications does he have?",
    "How can I contact him?",
  ];

  /*
  ============================================================
  OPEN IRIS
  ============================================================
  */

  const openIris = () => {
    setOpen(true);

    /*
    Welcome voice only on
    first IRIS click.
    */

    if (
      !greetingPlayed.current
    ) {
      greetingPlayed.current =
        true;

      window.setTimeout(
        () => {
          speakText(
            IRIS_GREETING
          );
        },
        150
      );
    }
  };

  /*
  ============================================================
  CLOSE IRIS
  ============================================================
  */

  const closeIris = () => {
    setOpen(false);

    if (
      typeof window !==
        "undefined" &&
      "speechSynthesis" in
        window
    ) {
      window.speechSynthesis.cancel();
    }

    setIsSpeaking(false);
  };

  /*
  ============================================================
  VOICE TOGGLE
  ============================================================
  */

  const toggleVoice = () => {
    if (voiceEnabled) {
      if (
        typeof window !==
          "undefined" &&
        "speechSynthesis" in
          window
      ) {
        window.speechSynthesis.cancel();
      }

      setIsSpeaking(false);
      setVoiceEnabled(false);

      return;
    }

    setVoiceEnabled(true);

    window.setTimeout(
      () => {
        speakText(
          "Hi! I'm IRIS. I'm here to help you explore Utkarsh's portfolio."
        );
      },
      100
    );
  };

  /*
  ============================================================
  UI
  ============================================================
  */

  return (
    <>
      {/* =====================================================
          FLOATING IRIS
      ====================================================== */}

      <div
        className="pointer-events-auto fixed z-[9998] will-change-transform"
        style={{
          left: `${irisPosition.x}px`,
          top: `${irisPosition.y}px`,
          transform:
            `translate3d(0,0,0) rotate(${irisPosition.rotate}deg)`,
        }}
      >

        {/* ==================================================
            IRIS CHARACTER
        =================================================== */}

        <button
          onClick={
            open
              ? closeIris
              : openIris
          }
          aria-label="Open IRIS AI Assistant"
          className="group relative flex h-[112px] w-[100px] items-center justify-center outline-none"
        >

          {/* Main glow */}

          <span
            className={`absolute inset-[-30px] rounded-full blur-[35px] transition-all duration-700 ${
              isSpeaking
                ? "scale-110 bg-cyan-400/[0.28]"
                : "bg-cyan-400/[0.08] group-hover:bg-cyan-400/[0.18]"
            }`}
          />

          {/* Soft violet secondary glow */}

          <span
            className={`absolute inset-[-18px] rounded-full blur-[28px] ${
              isSpeaking
                ? "bg-violet-400/[0.12]"
                : "bg-violet-400/[0.04]"
            }`}
          />

          {/* Floating energy ring */}

          <span
            className={`absolute inset-[2px] rounded-full border transition-all duration-700 ${
              isSpeaking
                ? "scale-110 border-cyan-300/30"
                : "border-cyan-300/[0.08]"
            }`}
          />

          {/* Character */}

          <img
            src="/images/iris.png"
            alt="IRIS AI Assistant"
            draggable={false}
            className={`relative z-10 h-[108px] w-[96px] select-none object-contain transition-all duration-500 ${
              isSpeaking
                ? "scale-[1.045] drop-shadow-[0_0_30px_rgba(34,211,238,0.65)]"
                : "drop-shadow-[0_0_22px_rgba(34,211,238,0.38)] group-hover:scale-[1.045] group-hover:drop-shadow-[0_0_28px_rgba(34,211,238,0.55)]"
            }`}
          />

          {/* Speaking pulse */}

          {isSpeaking && (
            <>
              <span className="absolute inset-[-4px] rounded-full border border-cyan-300/30 animate-ping" />

              <span className="absolute inset-[-10px] rounded-full border border-cyan-400/15" />
            </>
          )}

          {/* Tiny floating particles */}

          <span className="absolute -left-3 top-4 h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />

          <span className="absolute -right-4 top-8 h-1 w-1 animate-pulse rounded-full bg-violet-300 shadow-[0_0_8px_rgba(167,139,250,0.9)] [animation-delay:500ms]" />

          <span className="absolute bottom-5 -left-2 h-1 w-1 animate-pulse rounded-full bg-cyan-400 [animation-delay:900ms]" />

          <span className="absolute bottom-2 right-[-5px] h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300 [animation-delay:700ms]" />

          {/* Online / speaking status */}

          <span
            className={`absolute right-[2px] top-[8px] z-30 h-3.5 w-3.5 rounded-full border-2 border-[#020617] transition-all ${
              isSpeaking
                ? "bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,1)]"
                : "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,.85)]"
            }`}
          />

        </button>
      </div>

      {/* =====================================================
          CHAT WINDOW
      ====================================================== */}

      {open && (
        <div className="fixed bottom-6 right-5 z-[9999] flex max-h-[min(650px,calc(100vh-48px))] w-[calc(100vw-40px)] max-w-[400px] flex-col overflow-hidden rounded-[1.5rem] border border-cyan-400/15 bg-[#030811]/[0.98] shadow-[0_30px_100px_rgba(0,0,0,.7),0_0_60px_rgba(34,211,238,.07)] backdrop-blur-2xl sm:bottom-8 sm:right-8">

          {/* Header */}

          <div className="flex shrink-0 items-center justify-between border-b border-white/[0.07] px-5 py-4">

            <div className="flex items-center gap-3">

              <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05]">

                <img
                  src="/images/iris.png"
                  alt="IRIS"
                  className="h-9 w-9 object-contain"
                />

              </div>

              <div>

                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-white">
                  IRIS
                </p>

                <p className="mt-0.5 font-mono text-[7px] tracking-[0.15em] text-emerald-400">
                  ● PORTFOLIO AI
                </p>

              </div>

            </div>

            <div className="flex items-center gap-2">

              {/* Voice */}

              <button
                onClick={
                  toggleVoice
                }
                className={`flex h-8 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-[8px] transition ${
                  voiceEnabled
                    ? "border-cyan-400/20 bg-cyan-400/[0.05] text-cyan-300"
                    : "border-white/[0.07] bg-white/[0.02] text-zinc-600"
                }`}
              >
                {voiceEnabled
                  ? "🔊 VOICE"
                  : "🔇 MUTED"}
              </button>

              {/* Close */}

              <button
                onClick={
                  closeIris
                }
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] text-zinc-500 transition hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
              >
                ×
              </button>

            </div>

          </div>

          {/* Chat Body */}

          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">

            {/* Welcome */}

            <div className="rounded-2xl rounded-tl-md border border-cyan-400/10 bg-cyan-400/[0.035] p-4">

              <div className="mb-3 flex items-center gap-2">

                <img
                  src="/images/iris.png"
                  alt="IRIS"
                  className="h-8 w-8 object-contain"
                />

                <span className="font-mono text-[9px] tracking-[0.15em] text-cyan-300">
                  IRIS ONLINE
                </span>

              </div>

              <p className="text-sm leading-6 text-zinc-300">

                Hello! I&apos;m{" "}

                <span className="text-cyan-300">
                  IRIS
                </span>
                .

              </p>

              <p className="mt-2 text-xs leading-5 text-zinc-500">

                I&apos;m here to help
                you better know
                Utkarsh Vanjari.
                Ask me anything
                about his portfolio.

              </p>

            </div>

            {/* Messages */}

            {messages.length > 0 && (
              <div className="mt-5 space-y-4">

                {messages.map(
                  (
                    item,
                    index
                  ) => (
                    <div
                      key={`${item.role}-${index}`}
                      className={`flex ${
                        item.role ===
                        "user"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >

                      <div
                        className={`max-w-[88%] rounded-2xl px-4 py-3 ${
                          item.role ===
                          "user"
                            ? "rounded-br-md border border-cyan-400/20 bg-cyan-400/[0.08]"
                            : "rounded-bl-md border border-white/[0.07] bg-white/[0.025]"
                        }`}
                      >

                        <p
                          className={`whitespace-pre-wrap text-xs leading-5 ${
                            item.role ===
                            "user"
                              ? "text-cyan-100"
                              : "text-zinc-300"
                          }`}
                        >
                          {
                            item.content
                          }
                        </p>

                        {/* Speak again */}

                        {item.role ===
                          "iris" && (
                          <button
                            onClick={() =>
                              speakText(
                                item.content
                              )
                            }
                            disabled={
                              !voiceEnabled
                            }
                            className="mt-3 font-mono text-[8px] uppercase tracking-[0.12em] text-zinc-600 transition hover:text-cyan-400 disabled:opacity-40"
                          >
                            🔊 Speak
                            again
                          </button>
                        )}

                      </div>

                    </div>
                  )
                )}

              </div>
            )}

            {/* Quick Questions */}

            {messages.length ===
              0 && (
              <div className="mt-5">

                <p className="mb-3 font-mono text-[8px] uppercase tracking-[0.2em] text-zinc-600">
                  TRY ASKING
                </p>

                <div className="flex flex-wrap gap-2">

                  {quickQuestions.map(
                    (
                      question
                    ) => (
                      <button
                        key={
                          question
                        }
                        onClick={() =>
                          sendMessage(
                            question
                          )
                        }
                        disabled={
                          isTyping
                        }
                        className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-left text-[10px] text-zinc-400 transition hover:border-cyan-400/20 hover:bg-cyan-400/[0.04] hover:text-cyan-300 disabled:opacity-50"
                      >
                        {
                          question
                        }
                      </button>
                    )
                  )}

                </div>

              </div>
            )}

            {/* Thinking */}

            {isTyping && (
              <div className="mt-5 flex items-center gap-2">

                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />

                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400 [animation-delay:150ms]" />

                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400 [animation-delay:300ms]" />

                <span className="ml-1 font-mono text-[8px] text-zinc-600">
                  IRIS IS THINKING...
                </span>

              </div>
            )}

            <div
              ref={
                messagesEndRef
              }
            />

          </div>

          {/* Input */}

          <div className="shrink-0 border-t border-white/[0.07] bg-black/20 p-4">

            <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] p-2 focus-within:border-cyan-400/25">

              <input
                value={message}
                onChange={(
                  event
                ) =>
                  setMessage(
                    event.target
                      .value
                  )
                }
                onKeyDown={(
                  event
                ) => {
                  if (
                    event.key ===
                      "Enter" &&
                    !event.shiftKey
                  ) {
                    event.preventDefault();

                    sendMessage();
                  }
                }}
                disabled={
                  isTyping
                }
                placeholder="Ask IRIS anything..."
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-xs text-zinc-200 outline-none placeholder:text-zinc-700"
              />

              <button
                onClick={() =>
                  sendMessage()
                }
                disabled={
                  !message.trim() ||
                  isTyping
                }
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-400 text-black transition hover:bg-cyan-300 disabled:opacity-30"
              >
                {isTyping
                  ? "..."
                  : "→"}
              </button>

            </div>

            <div className="mt-3 flex items-center justify-between">

              <p className="font-mono text-[7px] tracking-[0.12em] text-zinc-700">
                IRIS // LOCAL AI
              </p>

              {isSpeaking && (
                <p className="font-mono text-[7px] tracking-[0.12em] text-cyan-400">
                  🔊 SPEAKING
                </p>
              )}

            </div>

          </div>

        </div>
      )}
    </>
  );
}