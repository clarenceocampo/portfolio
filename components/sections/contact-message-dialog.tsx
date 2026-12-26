"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, X } from "lucide-react";
import { MessageSquare } from "@/components/icons";

type DialogState = "form" | "sending" | "sent" | "error";

const MAX_MESSAGE_LENGTH = 2000;

interface ContactMessageDialogProps {
  contactEmail: string;
}

export function ContactMessageDialog({
  contactEmail,
}: ContactMessageDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const successCloseRef = useRef<HTMLButtonElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState<DialogState>("form");
  const [messageLength, setMessageLength] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      if (state === "form" || state === "error") nameRef.current?.focus();
      if (state === "sent") successCloseRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen, state]);

  const closeDialog = () => setIsOpen(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === "sending") return;

    const formData = new FormData(event.currentTarget);
    setState("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });

      if (!response.ok) throw new Error("Message delivery failed.");
      setState("sent");
    } catch {
      setState("error");
    }
  };

  const sendAnotherMessage = () => {
    formRef.current?.reset();
    setMessageLength(0);
    setState("form");
    requestAnimationFrame(() => nameRef.current?.focus());
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setState("form");
          setIsOpen(true);
        }}
        className="button-hover inline-flex min-h-11 cursor-pointer items-center justify-center gap-gutter-sm rounded bg-primary px-gutter-lg py-gutter-sm font-body text-label-lg text-on-primary transition-colors duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none"
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" />
        Send a message
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="contact-dialog-heading"
        aria-describedby="contact-dialog-description"
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog();
        }}
        className="m-auto w-[min(100%-2rem,30rem)] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl border border-outline-variant bg-surface-container-low p-0 text-on-surface shadow-2xl backdrop:bg-surface-container-lowest/75"
      >
        <div className="relative p-gutter-lg sm:p-8">
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close message form"
            className="absolute right-gutter-md top-gutter-md inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-outline-variant text-on-surface-variant transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          {state === "sent" ? (
            <div className="flex min-h-[18rem] flex-col items-center justify-center gap-gutter-md text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Check className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h2
                  id="contact-dialog-heading"
                  className="font-headline text-headline-md text-on-surface"
                >
                  Message sent
                </h2>
                <p
                  id="contact-dialog-description"
                  className="font-body text-body-sm leading-relaxed text-on-surface-variant"
                >
                  Thanks for reaching out. I&apos;ll reply to the email address you
                  provided.
                </p>
              </div>
              <div className="mt-gutter-sm flex w-full flex-col gap-gutter-sm">
                <button
                  ref={successCloseRef}
                  type="button"
                  onClick={closeDialog}
                  className="button-hover inline-flex min-h-11 cursor-pointer items-center justify-center rounded bg-primary px-gutter-lg py-gutter-sm font-body text-label-lg text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={sendAnotherMessage}
                  className="button-hover inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md border border-outline-variant px-gutter-lg py-gutter-sm font-label text-label-md text-on-surface transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Send another message
                </button>
              </div>
              <p className="sr-only" role="status" aria-live="polite">
                Message sent. I&apos;ll reply to the email address you provided.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-gutter-lg flex flex-col gap-gutter-xs pr-12">
                <p className="font-label text-label-sm uppercase tracking-wider text-primary">
                  Get in touch
                </p>
                <h2
                  id="contact-dialog-heading"
                  className="font-headline text-headline-md text-on-surface"
                >
                  Send me a message
                </h2>
                <p
                  id="contact-dialog-description"
                  className="font-body text-body-sm leading-relaxed text-on-surface-variant"
                >
                  Tell me about an opportunity, a project, or feedback on my work.
                </p>
              </div>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="flex flex-col gap-gutter-md"
              >
                <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-name"
                    className="font-label text-label-sm uppercase tracking-wider text-primary"
                  >
                    Name
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    required
                    disabled={state === "sending"}
                    placeholder="Your name"
                    className="min-h-11 w-full rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface placeholder:text-on-surface-variant/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-email"
                    className="font-label text-label-sm uppercase tracking-wider text-primary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    disabled={state === "sending"}
                    placeholder="you@example.com"
                    className="min-h-11 w-full rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface placeholder:text-on-surface-variant/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <label
                      htmlFor="contact-message"
                      className="font-label text-label-sm uppercase tracking-wider text-primary"
                    >
                      Message
                    </label>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {messageLength} / {MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={MAX_MESSAGE_LENGTH}
                    disabled={state === "sending"}
                    onChange={(event) => setMessageLength(event.target.value.length)}
                    placeholder="What would you like to talk about?"
                    rows={5}
                    className="w-full resize-none overflow-y-auto rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-sm leading-relaxed text-on-surface placeholder:text-on-surface-variant/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
                  />
                </div>

                {state === "error" && (
                  <div
                    role="alert"
                    className="rounded-md border border-error/50 bg-error/5 p-gutter-md font-body text-body-sm text-on-surface"
                  >
                    <p className="font-title text-title-md">Couldn&apos;t send your message.</p>
                    <p className="mt-1 text-on-surface-variant">
                      Please try again, or email{" "}
                      <a
                        href={`mailto:${contactEmail}`}
                        className="break-all font-label text-label-sm text-primary underline underline-offset-2"
                      >
                        {contactEmail}
                      </a>{" "}
                      directly.
                    </p>
                  </div>
                )}

                <p className="sr-only" role="status" aria-live="polite">
                  {state === "sending" ? "Sending your message." : ""}
                </p>

                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="button-hover mt-gutter-xs inline-flex min-h-11 cursor-pointer items-center justify-center rounded bg-primary px-gutter-lg py-gutter-sm font-body text-label-lg text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-wait disabled:opacity-60"
                >
                  {state === "sending" ? "Sending…" : "Send message"}
                </button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
