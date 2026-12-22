"use client";

import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";
import Reveal from "./Reveal";
import { SITE_COPY } from "@/lib/content";
import {
  LeadSubmissionError,
  submitLead,
  type LeadData,
} from "@/lib/submitLead";
import {
  validateField,
  validateLead,
  type FieldName,
  type ValidationErrors,
} from "@/lib/validators";

const initialValues: LeadData = {
  fullName: "",
  email: "",
  whatsapp: "",
  businessName: "",
  website: "",
  message: "",
  companyWebsite: "",
};

type InputField = {
  name: FieldName;
  type: "text" | "email" | "tel" | "url";
  autoComplete: string;
  inputMode?: "email" | "tel" | "url" | "text";
};

const inputFields: InputField[] = [
  { name: "fullName", type: "text", autoComplete: "name", inputMode: "text" },
  { name: "email", type: "email", autoComplete: "email", inputMode: "email" },
  { name: "whatsapp", type: "tel", autoComplete: "tel", inputMode: "tel" },
  { name: "businessName", type: "text", autoComplete: "organization", inputMode: "text" },
  { name: "website", type: "url", autoComplete: "url", inputMode: "url" },
];

export default function CTAForm() {
  const router = useRouter();
  const { form } = SITE_COPY;
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const setField = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as keyof LeadData;
    const value = event.target.value;
    setValues((current) => ({ ...current, [name]: value }));

    if (name !== "companyWebsite" && touched[name]) {
      setErrors((current) => ({
        ...current,
        [name]: validateField(name, value),
      }));
    }
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as FieldName;
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors((current) => ({
      ...current,
      [name]: validateField(name, event.target.value),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");

    const nextErrors = validateLead(values);
    setErrors(nextErrors);
    setTouched({
      fullName: true,
      email: true,
      whatsapp: true,
      businessName: true,
      website: true,
      message: true,
    });

    const firstInvalid = Object.keys(nextErrors)[0] as FieldName | undefined;
    if (firstInvalid) {
      document.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      await submitLead(values);
      router.push("/thank-you");
    } catch (error) {
      console.error(error);

      if (error instanceof LeadSubmissionError) {
        if (error.code === "configuration") {
          setSubmitError(form.submissionErrors.configuration);
        } else if (error.code === "network") {
          setSubmitError(form.submissionErrors.network);
        } else if (
          error.code === "service" ||
          error.code === "invalid-response"
        ) {
          setSubmitError(form.submissionErrors.service);
        } else {
          setSubmitError(form.failure);
        }
      } else {
        setSubmitError(form.failure);
      }

      setIsSubmitting(false);
    }
  };

  return (
    <section id="book" className="scroll-mt-24 border-t border-line bg-soft/70 px-5 py-16 sm:py-20" aria-labelledby="form-heading">
      <Reveal className="mx-auto max-w-6xl">
        <div className="grid items-start gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
        <div className="text-center lg:sticky lg:top-28 lg:pt-8 lg:text-left">
          <p className="section-eyebrow">{form.eyebrow}</p>
          <h2 id="form-heading" className="mt-3 text-balance text-3xl font-extrabold leading-tight tracking-[-0.035em] text-ink sm:text-4xl lg:text-5xl">
            {form.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg lg:mx-0">{form.description}</p>
          <ul className="mt-7 flex flex-col items-center gap-3 text-sm font-semibold text-muted lg:items-start">
            {form.points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5 text-primary">
                  <path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-line bg-white p-5 shadow-soft sm:p-8"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            {inputFields.map(({ name, type, autoComplete, inputMode }) => {
              const copy = form.fields[name];
              const optional = "optional" in copy ? copy.optional : undefined;
              const error = errors[name];

              return (
                <div key={name} className={name === "website" ? "sm:col-span-2" : ""}>
                  <label htmlFor={name} className="form-label">
                    {copy.label}
                    {optional ? <span className="ml-1 font-normal text-muted">({optional})</span> : null}
                  </label>
                  <input
                    id={name}
                    name={name}
                    type={type}
                    inputMode={inputMode}
                    autoComplete={autoComplete}
                    value={values[name]}
                    onChange={setField}
                    onBlur={handleBlur}
                    placeholder={copy.placeholder}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${name}-error` : undefined}
                    className={`form-input ${error ? "border-danger focus:border-danger focus:ring-danger/15" : ""}`}
                  />
                  {error ? (
                    <p id={`${name}-error`} className="form-error" role="alert">
                      {error}
                    </p>
                  ) : null}
                </div>
              );
            })}

            <div className="sm:col-span-2">
              <label htmlFor="message" className="form-label">
                {form.fields.message.label}
                <span className="ml-1 font-normal text-muted">({form.fields.message.optional})</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={setField}
                onBlur={handleBlur}
                placeholder={form.fields.message.placeholder}
                className="form-input min-h-32 resize-y"
              />
            </div>
          </div>

          <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="companyWebsite">{form.honeypotLabel}</label>
            <input
              id="companyWebsite"
              name="companyWebsite"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.companyWebsite}
              onChange={setField}
            />
          </div>

          {submitError ? (
            <div className="mt-6 rounded-xl border border-danger/20 bg-danger/5 p-4 text-sm font-medium text-danger" role="alert">
              {submitError}
            </div>
          ) : null}

          <Button type="submit" fullWidth disabled={isSubmitting} className="mt-7">
            {isSubmitting ? (
              <>
                <span className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none" />
                {form.submitting}
              </>
            ) : (
              form.submit
            )}
          </Button>
          <p className="mt-3 text-center text-sm text-muted">{form.trust}</p>
        </form>
        </div>
      </Reveal>
    </section>
  );
}
