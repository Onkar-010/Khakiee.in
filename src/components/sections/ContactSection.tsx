"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, AlertCircle, Send } from "lucide-react";
import { artistProfile } from "@/data/artist";
import { useAudioPlayer } from "@/components/AudioContext";

const INQUIRY_CATEGORIES = [
  "Beat Production",
  "Mixing & Mastering",
  "Dance / Breakbeat Production",
  "Artist Collaboration",
  "General Inquiry",
];

interface SubmissionResult {
  delivered: boolean;
  message: string;
}

export function ContactSection() {
  const { selectedInquiryCategory, setSelectedInquiryCategory } =
    useAudioPlayer();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [inquiryType, setInquiryType] = useState(selectedInquiryCategory);
  const [description, setDescription] = useState("");
  const [referenceLinks, setReferenceLinks] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setInquiryType(selectedInquiryCategory);
  }, [selectedInquiryCategory]);

  const formattedBrief = [
    `KHAKIEE BOOKING / PROJECT INQUIRY`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Artist / Organization: ${organization || "N/A"}`,
    `Inquiry Type: ${inquiryType}`,
    `Project Description: ${description}`,
    `Reference Links: ${referenceLinks || "None provided"}`,
  ].join("\n");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setResult(null);

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (description.trim().length < 15) {
      setErrorMsg(
        "Please provide at least 15 characters describing your project."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          organization,
          inquiryType,
          description,
          referenceLinks,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        delivered?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ?? "Unable to process inquiry. Please verify your fields."
        );
      } else {
        setResult({
          delivered: Boolean(data.delivered),
          message:
            data.message ??
            "Inquiry validated. Connect an email service to enable direct delivery.",
        });
        if (data.delivered) {
          setName("");
          setEmail("");
          setOrganization("");
          setDescription("");
          setReferenceLinks("");
        }
      }
    } catch {
      setErrorMsg(
        "Network error while validating inquiry. Please copy your brief and reach out via official channels."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-[#303030] bg-[#0D0D0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left Column: Heading + Direct Official Channels */}
          <div className="flex flex-col justify-between space-y-8">
            <div>
              <p className="font-mono-tech text-xs tracking-[0.24em] text-[#C3B091] uppercase">
                SECTION 08 // BOOKING &amp; STUDIO INQUIRIES
              </p>
              <h2 className="mt-2 font-display text-5xl leading-[0.9] text-[#F2F0EA] sm:text-7xl">
                HAVE SOMETHING IN MIND?
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#929292]">
                For custom beat production, mixing &amp; mastering, dance or
                choreography instrumentals, and artist collaborations — submit a
                structured project brief or connect directly via official
                channels.
              </p>
            </div>

            <div className="space-y-4 border-t border-[#303030] pt-6">
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091] uppercase">
                DIRECT SOCIAL &amp; STREAMING IDENTITY
              </p>

              <div className="space-y-2.5">
                {artistProfile.socials.map((social) => (
                  <div
                    key={social.id}
                    className="flex items-center justify-between border border-[#303030] bg-[#171717] px-4 py-3"
                  >
                    <div>
                      <p className="font-mono-tech text-xs text-[#F2F0EA]">
                        {social.label}
                      </p>
                      <p className="font-mono-tech text-[11px] text-[#929292]">
                        {social.handle}
                      </p>
                    </div>

                    {social.url ? (
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 border border-[#303030] px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#C3B091] transition-colors hover:border-[#C3B091]"
                      >
                        <span>OPEN</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[#929292]">
                        {social.note ?? "URL PENDING"}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Structured Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="border border-[#303030] bg-[#171717] p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#303030] pb-4">
              <span className="font-mono-tech text-xs tracking-[0.2em] text-[#C3B091] uppercase">
                PROJECT BRIEF FORM
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#929292]">
                * REQUIRED FIELDS
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-tech text-[10px] tracking-[0.18em] text-[#929292] uppercase"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full border border-[#303030] bg-[#0D0D0D] px-3.5 py-3 text-sm text-[#F2F0EA] placeholder:text-[#929292]/60 focus:border-[#C3B091] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-tech text-[10px] tracking-[0.18em] text-[#929292] uppercase"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-2 w-full border border-[#303030] bg-[#0D0D0D] px-3.5 py-3 text-sm text-[#F2F0EA] placeholder:text-[#929292]/60 focus:border-[#C3B091] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-org"
                  className="block font-mono-tech text-[10px] tracking-[0.18em] text-[#929292] uppercase"
                >
                  Artist / Organization
                </label>
                <input
                  id="contact-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Artist alias, crew, or label"
                  className="mt-2 w-full border border-[#303030] bg-[#0D0D0D] px-3.5 py-3 text-sm text-[#F2F0EA] placeholder:text-[#929292]/60 focus:border-[#C3B091] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-category"
                  className="block font-mono-tech text-[10px] tracking-[0.18em] text-[#929292] uppercase"
                >
                  Inquiry Type *
                </label>
                <select
                  id="contact-category"
                  value={inquiryType}
                  onChange={(e) => {
                    setInquiryType(e.target.value);
                    setSelectedInquiryCategory(e.target.value);
                  }}
                  className="mt-2 w-full border border-[#303030] bg-[#0D0D0D] px-3.5 py-3 text-sm text-[#F2F0EA] focus:border-[#C3B091] focus:outline-none"
                >
                  {INQUIRY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-description"
                className="block font-mono-tech text-[10px] tracking-[0.18em] text-[#929292] uppercase"
              >
                Project Description *
              </label>
              <textarea
                id="contact-description"
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your sonic direction, stems/track count, tempo/mood, or performance context..."
                className="mt-2 w-full border border-[#303030] bg-[#0D0D0D] px-3.5 py-3 text-sm text-[#F2F0EA] placeholder:text-[#929292]/60 focus:border-[#C3B091] focus:outline-none"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-refs"
                className="block font-mono-tech text-[10px] tracking-[0.18em] text-[#929292] uppercase"
              >
                Reference Links (Optional)
              </label>
              <input
                id="contact-refs"
                type="text"
                value={referenceLinks}
                onChange={(e) => setReferenceLinks(e.target.value)}
                placeholder="YouTube, SoundCloud, or Drive link to demos/references"
                className="mt-2 w-full border border-[#303030] bg-[#0D0D0D] px-3.5 py-3 text-sm text-[#F2F0EA] placeholder:text-[#929292]/60 focus:border-[#C3B091] focus:outline-none"
              />
            </div>

            {/* Validation / Server Feedback */}
            {errorMsg && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 border border-red-500/50 bg-red-950/30 p-3.5 text-sm text-red-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span>{errorMsg}</span>
              </div>
            )}

            {result && (
              <div
                role="status"
                className={`mt-5 space-y-3 border p-4 text-sm ${
                  result.delivered
                    ? "border-[#4B5320] bg-[#4B5320]/20 text-[#F2F0EA]"
                    : "border-[#C3B091]/60 bg-[#C3B091]/10 text-[#F2F0EA]"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C3B091]" />
                  <div>
                    <p className="font-mono-tech text-xs tracking-[0.14em] text-[#C3B091] uppercase">
                      {result.delivered
                        ? "INQUIRY DELIVERED"
                        : "BRIEF PREPARED — BACKEND EMAIL NOT CONNECTED YET"}
                    </p>
                    <p className="mt-1 text-sm text-[#F2F0EA]/90">
                      {result.message}
                    </p>
                  </div>
                </div>

                {!result.delivered && (
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="flex items-center gap-2 border border-[#C3B091] bg-[#0D0D0D] px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#C3B091] transition-colors hover:bg-[#C3B091] hover:text-[#0D0D0D]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copied ? "COPIED BRIEF" : "COPY BRIEF"}</span>
                    </button>

                    <a
                      href="https://www.instagram.com/_khakiee_/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 border border-[#303030] bg-[#171717] px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#F2F0EA] transition-colors hover:border-[#C3B091]"
                    >
                      <span>DM @_KHAKIEE_</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 flex w-full items-center justify-center gap-2.5 border border-[#C3B091] bg-[#C3B091] px-6 py-4 font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#0D0D0D] uppercase transition-colors hover:bg-[#F2F0EA] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              <span>{loading ? "VALIDATING BRIEF..." : "PREPARE & SEND INQUIRY"}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
