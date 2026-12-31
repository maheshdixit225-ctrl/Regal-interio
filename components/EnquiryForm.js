"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { contactLinks, formKey } from "@/content/site";
import { homeOptions, needOptions, readEnquiry, shortenErrors, stageOptions, validateEnquiry } from "@/lib/enquiry";
import { FORM_SUBJECT, FORM_URL, sendEnquiry } from "@/lib/send-enquiry";
import styles from "./EnquiryForm.module.css";

const STEPS = [
  { title: "Your home", fields: ["home", "stage", "city", "pin"] },
  { title: "Your needs", fields: ["needs", "notes"] },
  { title: "Your details", fields: ["name", "phone", "email"] },
];

const PROBLEMS = {
  failed: "We could not send your request, so it has not reached us. Your answers are still here.",
  limited: "Too many requests have been sent just now, so this one has not reached us. Please wait a few minutes and try again.",
  unsure: "We could not confirm that your request reached us. Your answers are still here, so please check your connection and try again.",
};

// Two forms can be on one page (the pop-up and the section), so every id carries its form's own prefix
const FormId = createContext("");

function Field({ name, label, error, optional, textarea, prefix, ...props }) {
  const id = `${useContext(FormId)}-${name}`;
  const Tag = textarea ? "textarea" : "input";
  const control = (
    <Tag id={id} name={name} required={!optional} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} {...props} />
  );
  return (
    <div className={styles.field}>
      <label htmlFor={id}>
        {label}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>
      {prefix ? <div className={styles.prefixed}><span>{prefix}</span>{control}</div> : control}
      {error && <p id={`${id}-error`} className={styles.error}>{error}</p>}
    </div>
  );
}

function Choice({ name, legend, hint, options, chosen = [], many, error, optional }) {
  const id = `${useContext(FormId)}-${name}`;
  return (
    <fieldset className={styles.choice} aria-describedby={error ? `${id}-error` : undefined}>
      <legend>
        {legend}
        {(hint || optional) && <span className={styles.optional}> ({hint ?? "optional"})</span>}
      </legend>
      <div className={many ? styles.large : styles.options}>
        {options.map((option) => (
          <label key={option}>
            <input type={many ? "checkbox" : "radio"} name={name} value={option} defaultChecked={chosen.includes(option)} aria-invalid={error ? true : undefined} />
            <span>{option}</span>
          </label>
        ))}
      </div>
      {error && <p id={`${id}-error`} className={styles.error}>{error}</p>}
    </fieldset>
  );
}

function Direct({ children }) {
  if (!contactLinks.length) return null;
  return (
    <div className={styles.direct}>
      <p>{children}</p>
      <ul>
        {contactLinks.map(({ kind, label, href }) => <li key={kind}><a href={href} className="text-link">{label}</a></li>)}
      </ul>
    </div>
  );
}

export default function EnquiryForm({ long = false, needs = [], direct = true, compact = false }) {
  const formId = useId();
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
    const problems = validateEnquiry(values);
    const found = compact ? shortenErrors(problems, values) : problems;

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
    if (status === "sent") try { sessionStorage.setItem("enquired", "1"); } catch {} // the pop-up then stays away
    setState({ status, name: values.name, phone: values.phone });
  };

  if (state.status === "sent" && compact) {
    return (
      <div ref={message} tabIndex={-1} className={styles.sent} role="status">
        <p className="display text-sub text-oxblood">Thank you, {state.name}.</p>
        <p>Your request has reached us. We will call you on {state.phone} to fix a time for the consultation.</p>
      </div>
    );
  }
  if (state.status === "sent") {
    return (
      <div ref={message} tabIndex={-1} className={styles.sent} role="status">
        <p className="display text-section text-oxblood">Thank you, {state.name}.</p>
        <p className="text-lead">Your request has reached us.</p>
        <h3>What happens next</h3>
        <ol>
          <li>We call you on {state.phone} to fix a time for the consultation.</li>
          <li>Keep your floor plan ready if you have one, and a few photographs of the rooms.</li>
          <li>Talk it over at home first, so that everyone&apos;s needs are on the list.</li>
        </ol>
        <Direct>Is the number wrong, or is it urgent? Reach us directly.</Direct>
      </div>
    );
  }

  const needsField = <Choice name="needs" legend="What do you need?" hint="choose one or more" options={needOptions} chosen={needs} many error={errors.needs} />;
  const city = <Field name="city" label="City" autoComplete="address-level2" autoCapitalize="words" error={errors.city} maxLength={80} />;
  const pin = <Field name="pin" label="PIN code" inputMode="numeric" autoComplete="postal-code" error={errors.pin} maxLength={10} />;
  const name = <Field name="name" label="Name" autoComplete="name" autoCapitalize="words" error={errors.name} maxLength={80} />;
  const phone = <Field name="phone" label="Phone" prefix="+91" type="tel" inputMode="tel" autoComplete="tel-national" error={errors.phone} maxLength={24} />;
  const submit = (
    <div className={styles.submit}>
      <button type="submit" className="button" aria-busy={pending} aria-disabled={pending || undefined}>
        {pending ? "Sending" : "Book a consultation"}
      </button>
      <p>We use these details to call you about your home. <Link href="/privacy">Privacy</Link></p>
    </div>
  );

  return (
    <FormId value={formId}>
      <form ref={form} action={FORM_URL} method="POST" onSubmit={onSubmit} noValidate={ready} className={compact ? `${styles.form} ${styles.compact}` : styles.form}>
        <input type="hidden" name="access_key" value={formKey} />
        <input type="hidden" name="subject" value={FORM_SUBJECT} />
        {PROBLEMS[state.status] && (
          <div ref={message} tabIndex={-1} className={styles.failed} role="alert">
            <p>{PROBLEMS[state.status]}</p>
          </div>
        )}

        {long ? (
          <>
            <div className={styles.progress} data-js-only>
              <ol aria-hidden="true">
                {STEPS.map(({ title }, i) => <li key={title} data-state={i < step ? "done" : i === step ? "now" : undefined}>{title}</li>)}
              </ol>
              <h2 ref={stepTitle} tabIndex={-1} className="display text-sub">
                {STEPS[step].title}
                <span className={styles.count}>Step {step + 1} of {STEPS.length}</span>
              </h2>
            </div>
            <noscript>
              {/* In the first layer, because an !important rule there outranks Tailwind's own reset for [hidden] */}
              <style>{`@layer theme{[data-panel][hidden]{display:grid!important}[data-js-only]{display:none!important}}`}</style>
            </noscript>
            <div data-panel hidden={step !== 0} className={styles.panel}>
              <Choice name="home" legend="What kind of home is it?" options={homeOptions} optional />
              <Choice name="stage" legend="Where are you with it?" options={stageOptions} optional />
              <div className={styles.pair}>{city}{pin}</div>
            </div>
            <div data-panel hidden={step !== 1} className={styles.panel}>
              {needsField}
              <Field name="notes" label="Anything we should know?" optional textarea rows={4} maxLength={1500} />
            </div>
            <div data-panel hidden={step !== 2} className={styles.panel}>
              {name}
              {phone}
              <Field name="email" label="Email" type="email" inputMode="email" optional autoComplete="email" error={errors.email} maxLength={120} />
              {submit}
            </div>
            <div className={styles.steps} data-js-only>
              {step < last && <button type="submit" className="button">Continue</button>}
              {step > 0 && <button type="button" className="text-link" onClick={() => goTo(step - 1)}>Back</button>}
            </div>
          </>
        ) : (
          <>
            {needsField}
            <div className={styles.pair}>{name}{phone}{city}{pin}</div>
            {submit}
          </>
        )}

        <div className={styles.trap} aria-hidden="true">
          <label htmlFor={`${formId}-botcheck`}>Leave this empty</label>
          <input type="checkbox" id={`${formId}-botcheck`} name="botcheck" tabIndex={-1} autoComplete="off" />
        </div>
      </form>
      {direct && <Direct>Would you sooner talk now?</Direct>}
    </FormId>
  );
}
