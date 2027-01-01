"use client";

import { FormEvent, useMemo, useState } from "react";
import { enquiryConfig } from "@/lib/enquiry-config";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

type FieldName = "name" | "phone" | "email" | "service" | "message";

const emptyErrors: Record<FieldName, string> = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: ""
};

function payloadFrom(form: HTMLFormElement) {
  const data = new FormData(form);
  return {
    name: String(data.get("name") || "").trim(),
    organisation: String(data.get("organisation") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    email: String(data.get("email") || "").trim(),
    service: String(data.get("service") || "").trim(),
    message: String(data.get("message") || "").trim(),
    page: window.location.pathname
  };
}

export function EnquiryForm({
  prefix,
  defaultService = ""
}: {
  prefix: string;
  defaultService?: string;
}) {
  const initialService = useMemo(() => {
    const match = services.find(
      (service) => service.title === defaultService || service.id === defaultService
    );
    return match?.title || "";
  }, [defaultService]);

  const [errors, setErrors] = useState(emptyErrors);
  const [status, setStatus] = useState<{ kind: "success" | "error" | ""; message: string }>({
    kind: "",
    message: ""
  });
  const [sending, setSending] = useState(false);

  function validate(payload: ReturnType<typeof payloadFrom>) {
    const next = { ...emptyErrors };
    if (!payload.name) next.name = "Enter your name.";
    if (!payload.phone) next.phone = "Enter a phone number we can call.";
    else if (!/^[0-9+\-\s()]{8,20}$/.test(payload.phone)) next.phone = "Enter a valid phone number.";
    if (!payload.email) next.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) next.email = "Enter a valid email address.";
    if (!payload.service) next.service = "Choose the service you need.";
    if (!payload.message) next.message = "Describe the machine and what you need.";
    setErrors(next);
    return (Object.keys(next) as FieldName[]).find((key) => next[key]) || "";
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ kind: "", message: "" });
    const payload = payloadFrom(form);
    const problem = validate(payload);
    if (problem) {
      setStatus({ kind: "error", message: "Check the highlighted fields, then send the enquiry again." });
      const field = form.querySelector<HTMLElement>(`[name="${problem}"]`);
      field?.focus();
      field?.scrollIntoView({ block: "center", behavior: "auto" });
      return;
    }

    const honeypot = form.querySelector<HTMLInputElement>("[name='bot-field']");
    if (honeypot?.value) {
      form.reset();
      setErrors(emptyErrors);
      setStatus({ kind: "success", message: "Enquiry sent. YRB Service Centre will reply by phone or email." });
      return;
    }

    setSending(true);
    try {
      let response: Response;
      if (enquiryConfig.endpoint) {
        response = await fetch(enquiryConfig.endpoint, {
          method: enquiryConfig.method,
          headers: enquiryConfig.headers,
          body: JSON.stringify(payload)
        });
      } else {
        const data = new FormData(form);
        data.set("form-name", enquiryConfig.netlifyFormName);
        const encoded = new URLSearchParams();
        data.forEach((value, key) => encoded.append(key, String(value)));
        response = await fetch(enquiryConfig.netlifyAction, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encoded.toString()
        });
      }
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setErrors(emptyErrors);
      setStatus({
        kind: "success",
        message: `Enquiry sent. YRB Service Centre will reply by phone, WhatsApp, or email. You can also call ${site.phoneDisplay} or email ${site.email}.`
      });
    } catch {
      setStatus({
        kind: "error",
        message: `The enquiry could not be sent. Call ${site.phoneDisplay}, WhatsApp the same number, or email ${site.email}.`
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="form" name="enquiry" method="POST" data-enquiry-form noValidate onSubmit={onSubmit}>
      <input type="hidden" name="form-name" value="enquiry" />
      <div className="form-grid">
        <label>
          Name
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={`${prefix}-error-name`}
          />
          <span className="field-error" id={`${prefix}-error-name`} hidden={!errors.name}>
            {errors.name}
          </span>
        </label>
        <label>
          <span className="label-text">
            Organisation <span className="opt">(optional)</span>
          </span>
          <input name="organisation" type="text" autoComplete="organization" />
        </label>
        <label>
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={`${prefix}-error-phone`}
          />
          <span className="field-error" id={`${prefix}-error-phone`} hidden={!errors.phone}>
            {errors.phone}
          </span>
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={`${prefix}-error-email`}
          />
          <span className="field-error" id={`${prefix}-error-email`} hidden={!errors.email}>
            {errors.email}
          </span>
        </label>
        <label className="full">
          Service
          <select
            name="service"
            required
            defaultValue={initialService}
            aria-invalid={errors.service ? true : undefined}
            aria-describedby={`${prefix}-error-service`}
          >
            <option value="">Choose a service</option>
            {services.map((service) => (
              <option key={service.id}>{service.title}</option>
            ))}
          </select>
          <span className="field-error" id={`${prefix}-error-service`} hidden={!errors.service}>
            {errors.service}
          </span>
        </label>
        <label className="full">
          Message
          <textarea
            name="message"
            rows={4}
            required
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={`${prefix}-error-message`}
          />
          <span className="field-error" id={`${prefix}-error-message`} hidden={!errors.message}>
            {errors.message}
          </span>
        </label>
      </div>
      <p className="hp">
        <label>
          Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <button className="btn btn-amber" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send enquiry"}
      </button>
      <p
        className={`status${status.message ? " is-visible" : ""}${status.kind === "success" ? " status-success" : ""}${status.kind === "error" ? " status-error" : ""}`}
        data-enquiry-status
        tabIndex={-1}
        role={status.kind === "error" ? "alert" : "status"}
      >
        {status.message}
      </p>
    </form>
  );
}
