"use client";

import { useRef, useState, FormEvent } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { GlassButton } from "@/components/ui/glass-button";

type FieldKey = "name" | "contact" | "goal";

export function CtaCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useTransform(rotateX, (v) => v);
  const springY = useTransform(rotateY, (v) => v);

  const [focusedInput, setFocusedInput] = useState<FieldKey | null>(null);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 10);
    rotateX.set(py * -10);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const contact = String(form.get("contact") || "").trim();

    const nextErrors: Partial<Record<FieldKey, string>> = {};
    if (!name) nextErrors.name = "Contanos tu nombre.";
    if (!contact) nextErrors.contact = "Dejanos un email o teléfono.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Integración GHL pendiente — placeholder hasta confirmar mecanismo con la cuenta de Mauro.
    setStatus("success");
  };

  const inputClass = (field: FieldKey) =>
    `w-full rounded-xl border bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#a78bfa] ${
      focusedInput === field
        ? "border-[#a78bfa]/60"
        : errors[field]
          ? "border-red-400/60"
          : "border-white/10"
    }`;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 800 }}
      className="relative w-full max-w-md rounded-2xl border border-white/[0.05] bg-black/40 p-8 backdrop-blur-xl"
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl"
        style={{
          boxShadow:
            "0 0 60px -10px rgba(167,139,250,0.4), inset 0 0 0 1px rgba(255,255,255,0.05)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mb-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#a78bfa]">
          Astra
        </p>
        <h3 className="mt-2 text-2xl font-semibold text-white">
          Agendá tu llamada
        </h3>
      </div>

      {status === "success" ? (
        <p
          role="status"
          aria-live="polite"
          className="relative z-10 text-center text-sm text-white/80"
        >
          Listo, recibimos tu info. Te contactamos a la brevedad.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="relative z-10 space-y-4" noValidate>
          <div>
            <label htmlFor="name" className="mb-1.5 block text-xs text-white/70">
              Nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              className={inputClass("name")}
              onFocus={() => setFocusedInput("name")}
              onBlur={() => setFocusedInput(null)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-1 text-xs text-red-400">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact" className="mb-1.5 block text-xs text-white/70">
              Email o teléfono
            </label>
            <input
              id="contact"
              name="contact"
              type="text"
              autoComplete="email"
              className={inputClass("contact")}
              onFocus={() => setFocusedInput("contact")}
              onBlur={() => setFocusedInput(null)}
              aria-invalid={Boolean(errors.contact)}
              aria-describedby={errors.contact ? "contact-error" : undefined}
            />
            {errors.contact && (
              <p id="contact-error" className="mt-1 text-xs text-red-400">
                {errors.contact}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="goal" className="mb-1.5 block text-xs text-white/70">
              ¿Qué querés lograr con tu web? <span className="text-white/40">(opcional)</span>
            </label>
            <input
              id="goal"
              name="goal"
              type="text"
              className={inputClass("goal")}
              onFocus={() => setFocusedInput("goal")}
              onBlur={() => setFocusedInput(null)}
            />
          </div>

          <GlassButton type="submit" size="lg" className="mt-2 w-full">
            Agendá tu llamada
          </GlassButton>
        </form>
      )}
    </motion.div>
  );
}
