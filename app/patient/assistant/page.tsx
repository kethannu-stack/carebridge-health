"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bot, Languages, Send, ShieldAlert, Sparkles, Stethoscope } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  citation?: string;
}

const LANGUAGES = ["English", "Spanish", "Hindi", "Mandarin"] as const;

const TRANSLATION_SAMPLES: Record<
  string,
  { translated: string; uncertaintyFlag: string }
> = {
  Spanish: {
    translated:
      "Tome Metoprolol Succinate 25 mg dos veces al día (8:00 AM y 8:00 PM) con comida. Si siente mareos intensos o dificultad para respirar, comuníquese con su equipo de cardiología.",
    uncertaintyFlag:
      "Note: Preserve exact medication name 'Metoprolol Succinate 25 mg' and confirm evening timing with Dr. Vance's care team.",
  },
  Hindi: {
    translated:
      "मेटोप्रोलोल सक्सिनेट 25 mg की एक गोली सुबह 8:00 बजे और शाम 8:00 बजे भोजन के बाद लें। यदि चक्कर या सांस लेने में कठिनाई हो, तो तुरंत अपने डॉक्टर से संपर्क करें।",
    uncertaintyFlag:
      "Note: Dosage unit '25 mg' preserved verbatim from English clinical instruction. Do not alter dose independently.",
  },
  Mandarin: {
    translated:
      "每日两次（早8:00与晚8:00）随餐服用美托洛尔缓释片 25 mg。如出现明显头晕或呼吸困难，请及时联系心内科团队。",
    uncertaintyFlag:
      "Note: 'Extended-release (Succinate)' formulation distinction preserved; verify tablet brand with pharmacist.",
  },
  English: {
    translated:
      "Take Metoprolol Succinate 25 mg twice daily (8:00 AM and 8:00 PM) with water after meals. Contact Dr. Vance's team if dizziness worsens.",
    uncertaintyFlag: "Source language matches English clinical note directly.",
  },
};

export default function AssistantTranslatorPage() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<"assistant" | "translator">("assistant");
  const [language, setLanguage] = useState<(typeof LANGUAGES)[number]>("English");
  const [energy, setEnergy] = useState<"Low" | "Mild Fatigue" | "Steady">("Mild Fatigue");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m1",
      sender: "user",
      text: "I took my morning Metoprolol at 8:00 AM, and I'm feeling a little more tired than usual this afternoon. Should I adjust my evening dose?",
    },
    {
      id: "m2",
      sender: "assistant",
      text: "Mild afternoon fatigue can occur while adjusting to Metoprolol Succinate (25 mg). Keep your prescribed 8:00 PM dose as directed in your Oct 14 discharge summary—do not skip or adjust medication without speaking to Dr. Vance. Rest, stay hydrated, and use Urgent Care / SOS if you feel chest pain or fainting.",
      citation: "Cited: Discharge Summary · Oct 14, Section 3 (Demo guidance — not a diagnosis)",
    },
  ]);

  const [sourceClinicalText, setSourceClinicalText] = useState(
    "Take Metoprolol Succinate 25mg BID with food. Report dizziness or shortness of breath to Cardiology Care."
  );
  const [targetLang, setTargetLang] = useState<(typeof LANGUAGES)[number]>("Spanish");

  const sendMessage = (promptText?: string) => {
    const content = (promptText ?? input).trim();
    if (!content) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: "user", text: content };
    const replyText =
      language === "English"
        ? `Based on your approved CareBridge discharge plan (Demo): keep taking your prescribed medications on schedule and log your afternoon energy (${energy}). Contact Dr. Elena Vance before making any clinical change.`
        : `[${language} Plain-Language Guidance · Demo] Keep your prescribed schedule from Dr. Vance's Oct 14 plan and consult your clinician for any symptom changes.`;
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: "assistant",
      text: replyText,
      citation: "Approved Care Plan Reference · No diagnostic claims",
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const translatedBlock = TRANSLATION_SAMPLES[targetLang];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="secondary" className="mb-2">Post-Discharge Care · Plain-Language Guidance</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            AI Assistant &amp; Translator
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Plain-language explanations grounded in your approved discharge plan, plus source-preserving medical translation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-full glass-panel">
            <button
              type="button"
              onClick={() => setActiveTab("assistant")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${
                activeTab === "assistant" ? "bg-primary text-on-primary" : "text-on-surface-variant"
              }`}
            >
              <Bot className="w-3.5 h-3.5" /> Health Assistant
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("translator")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${
                activeTab === "translator" ? "bg-primary text-on-primary" : "text-on-surface-variant"
              }`}
            >
              <Languages className="w-3.5 h-3.5" /> Medical Translator
            </button>
          </div>
          <Link
            href="/patient/sos"
            className="inline-flex items-center gap-1.5 rounded-full bg-error-container text-on-error-container px-4 py-2 text-xs font-semibold"
          >
            <ShieldAlert className="w-3.5 h-3.5" /> Urgent Care / SOS
          </Link>
        </div>
      </div>

      {activeTab === "assistant" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-4">
            {/* Companion Card matching Stitch */}
            <GlassCard strong className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src="/images/stitch/carebridge_ai_health_assistant/img-0.jpg"
                  alt="CareBridge AI companion orb"
                  className="w-16 h-16 rounded-2xl object-cover shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-editorial text-lg font-semibold text-on-surface">CareBridge Companion</h2>
                    <Badge tone="primary">Demo Context</Badge>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1">
                    Reviewing your Oct 14 discharge summary from Dr. Elena Vance. Does not diagnose or alter doses.
                  </p>
                </div>
              </div>
              <select
                aria-label="Assistant language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as (typeof LANGUAGES)[number])}
                className="rounded-full bg-surface-container px-3.5 py-2 text-xs font-semibold text-on-surface"
              >
                {LANGUAGES.map((l) => (
                  <option key={l} value={l}>
                    Language: {l}
                  </option>
                ))}
              </select>
            </GlassCard>

            {/* Chat Feed */}
            <GlassCard strong className="space-y-4">
              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-2xl p-4 text-sm ${
                      m.sender === "user"
                        ? "bg-primary text-on-primary ml-6 sm:ml-14"
                        : "bg-surface-container/80 text-on-surface mr-4 sm:mr-10"
                    }`}
                  >
                    <p className="leading-relaxed">{m.text}</p>
                    {m.citation && (
                      <p className="text-[11px] text-primary mt-2 font-medium flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> {m.citation}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {["Explain my lab results", "Medication schedule", "When to call my doctor"].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-high text-xs font-medium text-on-surface cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a follow-up question about your recovery..."
                  aria-label="Ask follow-up question"
                  className="flex-1 rounded-full bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface"
                />
                <Button type="submit" aria-label="Send message">
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </GlassCard>
          </div>

          {/* Right Column: Daily Recovery Check-In */}
          <div className="lg:col-span-4 space-y-5">
            <GlassCard strong className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-editorial text-lg font-semibold text-on-surface">Daily Recovery Check-in</h3>
                <Badge tone="secondary">Due Now</Badge>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant mb-2">How is your energy level this afternoon?</p>
                <div className="grid grid-cols-3 gap-2">
                  {(["Low", "Mild Fatigue", "Steady"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setEnergy(lvl)}
                      className={`py-2 px-2 rounded-2xl text-xs font-semibold border cursor-pointer ${
                        energy === lvl
                          ? "border-primary bg-primary-fixed text-primary"
                          : "border-outline-variant/35 bg-surface-container/60 text-on-surface-variant"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2 text-xs pt-2 border-t border-outline-variant/25">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Resting Heart Rate</span>
                  <span className="font-semibold text-on-surface">68 bpm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Blood Pressure</span>
                  <span className="font-semibold text-on-surface">118/76 mmHg</span>
                </div>
              </div>
              <Button
                className="w-full"
                onClick={() =>
                  showToast({
                    type: "success",
                    title: "Daily Recovery Check-in Saved (Demo)",
                    description: `Logged '${energy}' energy level to your Care Continuity record.`,
                  })
                }
              >
                Save Check-in to Chart
              </Button>
            </GlassCard>

            <GlassCard strong>
              <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-1">
                <Stethoscope className="w-4 h-4" /> Escalate to Clinician
              </div>
              <p className="text-xs text-on-surface-variant mb-3">
                Questions about medication changes are always routed to Dr. Elena Vance.
              </p>
              <Link
                href="/patient/appointments"
                className="inline-flex items-center justify-center w-full rounded-full bg-surface-container hover:bg-surface-high py-2 text-xs font-semibold text-on-surface"
              >
                Message / Book Follow-up
              </Link>
            </GlassCard>
          </div>
        </div>
      ) : (
        <GlassCard strong className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-xl font-semibold text-on-surface">
                Medical Communication Translator
              </h2>
              <p className="text-xs text-on-surface-variant">
                Always preserves original clinical text side-by-side and flags dosage/terminology uncertainty.
              </p>
            </div>
            <select
              aria-label="Target translation language"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value as (typeof LANGUAGES)[number])}
              className="rounded-full bg-surface-container px-4 py-2 text-xs font-semibold text-on-surface"
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>
                  Translate to: {l}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="source-note" className="block text-xs font-semibold text-on-surface-variant mb-2">
                Preserved Source Clinical Note (English)
              </label>
              <textarea
                id="source-note"
                rows={5}
                value={sourceClinicalText}
                onChange={(e) => setSourceClinicalText(e.target.value)}
                className="w-full rounded-2xl bg-surface-low border border-outline-variant/45 p-4 text-sm text-on-surface"
              />
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-primary">
                Translated Plain-Language View ({targetLang} · Demo)
              </p>
              <div className="rounded-2xl bg-surface-container/80 p-4 text-sm text-on-surface leading-relaxed">
                {translatedBlock.translated}
              </div>
              <div className="rounded-2xl bg-tertiary-fixed/50 border border-tertiary/20 p-3 text-xs text-on-surface">
                {translatedBlock.uncertaintyFlag}
              </div>
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
}

