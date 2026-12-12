"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { profile } from "@/content/site";

const EMPTY = { name: "", email: "", subject: "", message: "", company: "" };

export default function ContactForm() {
  const id = useId(); // unique ids: Next keeps hidden pages in the DOM
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState("");
  const sentRef = useRef(false);

  // After a successful send, start fresh the next time this page is shown.
  useLayoutEffect(
    () => () => {
      if (sentRef.current) {
        sentRef.current = false;
        setStatus("idle");
        setValues(EMPTY);
      }
    },
    []
  );

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!values.name.trim()) er.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) er.email = "Please enter a valid email.";
    if (values.message.trim().length < 10) er.message = "A few more words, please (10+ characters).";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      sentRef.current = true;
      setStatus("sent");
    } catch (err) {
      setErrorMsg(err.message);
      setStatus("error");
    }
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject || "Hello from your portfolio")}&body=${encodeURIComponent(values.message)}`;

  return (
    <div className="card relative overflow-hidden p-6 md:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[420px] flex-col items-start justify-center gap-4"
          >
            <CheckCircle2 size={36} className="text-ok" />
            <h3 className="font-serif text-4xl">Message sent.</h3>
            <p className="text-muted">Thanks, {values.name.split(" ")[0]}! I’ll get back to you at {values.email}, usually within a day.</p>
            <button
              type="button"
              className="btn mt-2"
              onClick={() => {
                sentRef.current = false;
                setValues(EMPTY);
                setStatus("idle");
              }}
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" noValidate onSubmit={submit} exit={{ opacity: 0, y: -8 }} className="space-y-5">
            <div>
              <h3 className="font-serif text-[2rem] leading-none">Send a message</h3>
              <p className="mt-2 text-sm text-muted">Fields marked * are required.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id={`${id}-name`} label="Name *" error={errors.name}>
                <input id={`${id}-name`} value={values.name} onChange={set("name")} autoComplete="name" placeholder="Your name" />
              </Field>
              <Field id={`${id}-email`} label="Email *" error={errors.email}>
                <input id={`${id}-email`} type="email" value={values.email} onChange={set("email")} autoComplete="email" placeholder="you@example.com" />
              </Field>
            </div>
            <Field id={`${id}-subject`} label="Subject">
              <input id={`${id}-subject`} value={values.subject} onChange={set("subject")} placeholder="A role, a project, a question…" />
            </Field>
            <Field id={`${id}-message`} label="Message *" error={errors.message}>
              <textarea id={`${id}-message`} rows={6} value={values.message} onChange={set("message")} placeholder="Tell me a bit about it." />
            </Field>
            {/* Honeypot: hidden from people, bots fill it in */}
            <input type="text" tabIndex={-1} autoComplete="off" value={values.company} onChange={set("company")} className="hidden" aria-hidden="true" />

            <AnimatePresence>
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  role="alert"
                  className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm"
                >
                  {errorMsg}{" "}
                  <a href={mailto} className="link-underline">
                    Email me directly instead
                  </a>
                  .
                </motion.p>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[0.72rem] text-muted">Usually replies within a day</span>
              <button type="submit" disabled={status === "sending"} className="btn btn-primary group disabled:opacity-70">
                {status === "sending" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    Send message <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <div
        className={`[&>*]:w-full [&>*]:rounded-xl [&>*]:border [&>*]:bg-bg [&>*]:px-4 [&>*]:py-3 [&>*]:outline-none [&>*]:transition-colors [&>*]:placeholder:text-muted/70 [&>*:focus]:border-accent ${
          error ? "[&>*]:border-accent" : "[&>*]:border-line"
        }`}
      >
        {children}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 text-[0.8rem] text-accent">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
