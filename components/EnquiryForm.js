"use client";

import { useEffect, useRef, useState } from "react";
import { formKey } from "@/content/site";
import { homeOptions, readEnquiry, roomOptions, stageOptions, validateEnquiry } from "@/lib/enquiry";
import { FORM_SUBJECT, FORM_URL, sendEnquiry } from "@/lib/send-enquiry";
import styles from "./EnquiryForm.module.css";

const STEPS = [
  { title: "The room", fields: ["room", "notes"] },
  { title: "The home", fields: ["home", "stage", "city"] },
  { title: "Your details", fields: ["name", "phone", "email"] },
];

const PROBLEMS = {
  failed: "We could not send your request, so it has not reached us. Your answers are still here.",
  limited: "Too many requests have been sent just now, so this one has not reached us. Please wait a few minutes and try again.",
  unsure: "We could not confirm that your request reached us. Your answers are still here, so please check your connection and try again.",
};

function Field({ name, label, error, optional, textarea, ...props }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <div className={styles.field}>
      <label htmlFor={name}>
        {label}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>
      <Tag id={name} name={name} required={!optional} aria-invalid={error ? true : undefined} aria-describedby={error ? `${name}-error` : undefined} {...props} />
      {error && <p id={`${name}-error`} className={styles.error}>{error}</p>}
    </div>
  );
}

function Choice({ name, legend, options, value, error, optional }) {
  return (
    <fieldset className={styles.choice} aria-describedby={error ? `${name}-error` : undefined}>
      <legend>
        {legend}
        {optional && <span className={styles.optional}> (optional)</span>}
      </legend>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option}>
            <input type="radio" name={name} value={option} required={!optional} defaultChecked={value === option} />
            <span>{option}</span>
          </label>
        ))}
      </div>
      {error && <p id={`${name}-error`} className={styles.error}>{error}</p>}
    </fieldset>
  );
}

export default function EnquiryForm({ long = false, room = "", links = [] }) {
  const [state, setState] = useState({ status: "idle" });
  const [ready, setReady] = useState(false); // without JavaScript the browser checks and posts the form itself
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);
  const form = useRef(null);
  const message = useRef(null);
  const stepTitle = useRef(null);
  const last = STEPS.length - 1;
  const pending = state.status === "sending";

  const showErrors = (found) => {
    setErrors(found);
    const first = [...form.current.elements].find((el) => found[el.name]);
    if (!first) return;
    if (long) setStep(STEPS.findIndex((s) => s.fields.includes(first.name)));
    requestAnimationFrame(() => first.focus());
  };

  const goTo = (next) => {
    setStep(next);
    requestAnimationFrame(() => stepTitle.current?.focus());
  };

  useEffect(() => {
    if (state.status !== "idle" && state.status !== "sending") message.current?.focus();
  }, [state]);
  useEffect(() => setReady(true), []);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(form.current);
    const values = readEnquiry(data);
    const found = validateEnquiry(values);

    if (long && step < last) {
      const here = Object.fromEntries(Object.entries(found).filter(([key]) => STEPS[step].fields.includes(key)));
      if (Object.keys(here).length) return showErrors(here);
      setErrors({});
      return goTo(step + 1);
    }
    if (Object.keys(found).length) return showErrors(found);
    setErrors({});
    setState({ status: "sending" });
    // People never see the botcheck box. Reported as a failure, never as a success.
    const status = data.get("botcheck") ? "failed" : await sendEnquiry(values);
    setState({ status, name: values.name });
  };

  if (state.status === "sent") {
    return (
      <div ref={message} tabIndex={-1} className={styles.sent} role="status">
        <p className="display text-sub">Thank you, {state.name}.</p>
        <p>Your request has reached us. We will call you to arrange the consultation.</p>
      </div>
    );
  }

  const roomField = <Choice name="room" legend="Which room?" options={roomOptions} value={room} error={errors.room} />;
  const city = <Field name="city" label="City" autoComplete="address-level2" error={errors.city} maxLength={80} />;
  const name = <Field name="name" label="Name" autoComplete="name" error={errors.name} maxLength={80} />;
  const phone = <Field name="phone" label="Phone" type="tel" autoComplete="tel" inputMode="tel" error={errors.phone} maxLength={24} />;
  const submit = (
    <button type="submit" className="button" aria-busy={pending} aria-disabled={pending || undefined} data-page-consult>
      {pending ? "Sending" : "Book a consultation"}
    </button>
  );

  return (
    <form ref={form} action={FORM_URL} method="POST" onSubmit={onSubmit} noValidate={ready} className={styles.form}>
      <input type="hidden" name="access_key" value={formKey} />
      <input type="hidden" name="subject" value={FORM_SUBJECT} />
      {PROBLEMS[state.status] && (
        <div ref={message} tabIndex={-1} className={styles.failed} role="alert">
          <p>{PROBLEMS[state.status]}</p>
          {links.length > 0 && (
            <p>
              You can reach us directly:{" "}
              {links.map((link, i) => (
                <span key={link.kind}>{i > 0 && " or "}<a href={link.href}>{link.short}</a></span>
              ))}
              .
            </p>
          )}
        </div>
      )}

      {long ? (
        <>
          <p ref={stepTitle} tabIndex={-1} className={`display text-sub ${styles.stepTitle}`}>
            {STEPS[step].title}
            <span className={styles.count}>Step {step + 1} of {STEPS.length}</span>
          </p>
          <noscript>
            {/* In the first layer, because an !important rule there outranks Tailwind's own reset for [hidden] */}
            <style>{`@layer theme{[data-panel][hidden]{display:grid!important}[data-js-only]{display:none!important}}`}</style>
          </noscript>
          <div data-panel hidden={step !== 0} className={styles.panel}>
            {roomField}
            <Field name="notes" label="Anything we should know about it?" optional textarea rows={4} maxLength={1500} />
          </div>
          <div data-panel hidden={step !== 1} className={styles.panel}>
            <Choice name="home" legend="What kind of home is it?" options={homeOptions} optional />
            <Choice name="stage" legend="Where are you with it?" options={stageOptions} optional />
            {city}
          </div>
          <div data-panel hidden={step !== 2} className={styles.panel}>
            {name}
            {phone}
            <Field name="email" label="Email" type="email" optional autoComplete="email" error={errors.email} maxLength={120} />
            {submit}
          </div>
          <div className={styles.steps} data-js-only>
            {step < last && <button type="submit" className="button">Continue</button>}
            {step > 0 && <button type="button" className="text-link" onClick={() => goTo(step - 1)}>Back</button>}
          </div>
        </>
      ) : (
        <>
          {roomField}
          {name}
          <div className={styles.pair}>{phone}{city}</div>
          {submit}
        </>
      )}

      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="botcheck">Leave this empty</label>
        <input type="checkbox" id="botcheck" name="botcheck" tabIndex={-1} autoComplete="off" />
      </div>
    </form>
  );
}
