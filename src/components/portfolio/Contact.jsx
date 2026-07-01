import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Send, Loader2 } from "lucide-react";
import { API } from "@/hooks/useProfile";

const initial = { name: "", email: "", subject: "", message: "" };

export default function Contact({ profile }) {
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  const update = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Name, email, and message are required.");
      return;
    }

    setSubmitting(true);

    try {
      await axios.post(`${API}/contact`, {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim() || null,
        message: form.message.trim(),
      });

      toast.success("Message sent. I'll be in touch.");
      setForm(initial);
    } catch (err) {
      const detail =
        err?.response?.data?.detail ||
        (Array.isArray(err?.response?.data) &&
          err.response.data[0]?.msg) ||
        "Could not send message. Try again.";

      toast.error(
        typeof detail === "string"
          ? detail
          : "Could not send message."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-24 md:py-40 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-5">
            <div className="label-overline mb-6 flex items-center gap-3">
              <span className="font-mono">05 / Contact</span>
              <span className="inline-block w-12 h-px bg-white/30" />
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white mb-8">
              Let's build
              <br />
              something
              <span className="text-[#FF3333]">.</span>
            </h2>

            <p className="text-white/65 max-w-md mb-10">
              Got a project, a role, or a wild idea? Drop a message — I read
              everything and reply within 48 hours.
            </p>

            <div className="space-y-4">
              <ContactLine label="Email" value={profile.email} />
              <ContactLine label="Based in" value={profile.location} />
              <ContactLine label="Response" value="< 48h" />
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            data-testid="contact-form"
            className="md:col-span-7 space-y-2"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
              <Field label="01 · Name">
                <input
                  data-testid="contact-input-name"
                  className="brutal-input"
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={update("name")}
                  required
                />
              </Field>

              <Field label="02 · Email">
                <input
                  data-testid="contact-input-email"
                  className="brutal-input"
                  type="email"
                  placeholder="you@domain.com"
                  value={form.email}
                  onChange={update("email")}
                  required
                />
              </Field>
            </div>

            <Field label="03 · Subject (optional)">
              <input
                data-testid="contact-input-subject"
                className="brutal-input"
                type="text"
                placeholder="Project, role, idea…"
                value={form.subject}
                onChange={update("subject")}
              />
            </Field>

            <Field label="04 · Message">
              <textarea
                data-testid="contact-input-message"
                className="brutal-input resize-none"
                rows={5}
                placeholder="Tell me about it. Timeline, budget, the dream."
                value={form.message}
                onChange={update("message")}
                required
              />
            </Field>

            <div className="pt-8">
              <button
                type="submit"
                data-testid="contact-submit"
                disabled={submitting}
                className="inline-flex items-center gap-3 bg-[#FF3333] text-white px-8 py-5 font-mono text-xs tracking-[0.25em] uppercase font-bold hover:bg-white hover:text-black transition-colors duration-200 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    {" "}Sending…
                  </>
                ) : (
                  <>
                    Send transmission <Send size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block py-4">
      <span className="label-overline block mb-1">{label}</span>
      {children}
    </label>
  );
}

function ContactLine({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 py-3">
      <span className="label-overline">{label}</span>
      <span className="font-mono text-sm text-white">{value}</span>
    </div>
  );
}