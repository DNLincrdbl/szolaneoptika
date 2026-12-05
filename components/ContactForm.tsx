"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { SITE } from "@/lib/site";

type State = { kind: "idle" | "sending" | "ok" | "error"; message?: string };

const field =
  "w-full rounded-2xl border border-line bg-paper px-5 py-4 text-[16px] text-ink placeholder:text-ink/40 transition-colors focus:border-emerald focus:outline-none";

/** The enquiry form. Spam is turned away with a hidden field and a minimum fill time. */
export default function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });
  const startedAt = useRef<number>(0);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("startedAt", String(startedAt.current || Date.now()));
    data.set("submittedAt", String(Date.now()));
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/kapcsolat", { method: "POST", body: data });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Az üzenetet most nem sikerült elküldeni.");
      form.reset();
      setState({ kind: "ok" });
    } catch (err) {
      setState({ kind: "error", message: (err as Error).message });
    }
  }

  if (state.kind === "ok") {
    return (
      <div className="rounded-[2rem] bg-emerald p-10 text-paper">
        <p className="font-display text-4xl">Köszönjük, megkaptuk!</p>
        <p className="mt-3 text-paper/80">Üzenetét bizalmasan kezeljük, és hamarosan jelentkezünk.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} onFocus={() => (startedAt.current ||= Date.now())} className="grid gap-3 sm:grid-cols-2" noValidate={false}>
      <label className="sm:col-span-1">
        <span className="mb-1.5 block text-sm text-mist">Név</span>
        <input name="name" required minLength={2} maxLength={100} autoComplete="name" className={field} />
      </label>
      <label>
        <span className="mb-1.5 block text-sm text-mist">E-mail cím</span>
        <input name="email" type="email" required maxLength={254} autoComplete="email" className={field} />
      </label>
      <label>
        <span className="mb-1.5 block text-sm text-mist">Telefonszám</span>
        <input name="phone" type="tel" maxLength={40} autoComplete="tel" className={field} />
      </label>
      <label>
        <span className="mb-1.5 block text-sm text-mist">Tárgy</span>
        <input name="subject" maxLength={150} className={field} />
      </label>
      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-sm text-mist">Üzenet</span>
        <textarea name="message" required minLength={8} maxLength={5000} rows={6} className={`${field} resize-y`} />
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="flex items-start gap-3 text-sm text-ink/75 sm:col-span-2">
        <input type="checkbox" name="privacy" required className="mt-0.5 h-5 w-5 accent-[var(--emerald)]" />
        <span>
          Elolvastam és elfogadom az{" "}
          <Link href="/adatkezeles" className="underline underline-offset-4">
            adatkezelési tájékoztatót
          </Link>
          .
        </span>
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={state.kind === "sending"}
          className="rounded-full bg-emerald px-8 py-4 text-paper transition-colors duration-300 hover:bg-emerald-2 disabled:opacity-60"
        >
          {state.kind === "sending" ? "Küldés…" : "Üzenet küldése"}
        </button>
        {state.kind === "error" && (
          <p role="alert" className="text-sm text-[#9b2c2c]">
            {state.message} Hívjon minket: <a href={SITE.phones[0].href} className="underline">{SITE.phones[0].label}</a>
          </p>
        )}
      </div>
    </form>
  );
}
