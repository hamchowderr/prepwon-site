"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BETA_QUESTIONS, signInHref, validateStart, type StartErrors } from "@/lib/sign-in";
import { cn } from "@/lib/utils";
import type { Tone } from "./logo";

/** Columns that give a question's choices even rows; any other count sits three across. */
const PICK_COLS: Record<number, string> = { 4: "grid-cols-2", 5: "grid-cols-6", 6: "grid-cols-2" };

/**
 * Company website, plus the work email unless `askEmail` is false. prepwon is
 * a closed beta: on submit it goes to the app's sign-in page with what was
 * typed and join=1, so a new email lands on the waitlist and an approved one
 * gets its sign-in code. Without an email the sign-in page asks for it.
 * A ?ref= share code on this page goes along, so the friend who shared it moves up.
 * With `askQuestions` it also asks the three beta questions as one-tap picks,
 * all required, and sends the answers along.
 */
export function StartForm({
  tone,
  className,
  askEmail = true,
  framed = true,
  askQuestions = false,
}: {
  tone: Tone;
  className?: string;
  askEmail?: boolean;
  /** Night tone draws its own panel around the form; false when the page already puts it in one. */
  framed?: boolean;
  askQuestions?: boolean;
}) {
  const id = useId();
  const [errors, setErrors] = useState<StartErrors>({});
  const night = tone === "night";

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = {
      website: String(data.get("website") ?? ""),
      email: String(data.get("email") ?? ""),
      ...Object.fromEntries(BETA_QUESTIONS.map((q) => [q.name, String(data.get(q.name) ?? "")])),
    };
    const found = validateStart(fields, { email: askEmail, questions: askQuestions });
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    window.location.assign(signInHref(fields, new URLSearchParams(window.location.search).get("ref") ?? ""));
  }

  const input = night
    ? "min-h-[48px] rounded-[10px] border-[rgba(241,236,246,.10)] bg-[rgba(255,255,255,.03)] px-[14px] text-[16px] text-[#f3efe7] placeholder:text-[#9a96aa]/70 focus-visible:ring-[#f2b89a]/40 md:text-[16px]"
    : "min-h-[48px] rounded-[8px] border-[1.5px] border-[#858396] bg-[#fffefa] px-[14px] text-[16px] text-[#1e2033] placeholder:text-[#858396] focus-visible:border-[#b64a1d] focus-visible:ring-[#b64a1d]/25 md:text-[16px]";
  const label = night
    ? "text-[13px] font-normal text-[#9a96aa]"
    : "text-[14px] font-bold text-[#1e2033]";
  const error = night
    ? "text-[13px] text-[#f2b89a]"
    : "text-[13px] font-semibold text-[#b64a1d]";

  return (
    <form
      noValidate
      aria-label="Join the beta"
      onSubmit={onSubmit}
      className={cn(
        "flex flex-col gap-[14px]",
        night && framed && "pn max-w-[560px] rounded-[16px] p-[16px]",
        className,
      )}
    >
      <div
        className={cn(
          "grid gap-[10px]",
          !night && "gap-[16px]",
        )}
      >
        <div className="flex flex-col gap-[6px]">
          <Label htmlFor={`${id}-website`} className={label}>
            Your Company&apos;s Website
          </Label>
          <Input
            id={`${id}-website`}
            name="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="yourcompany.com"
            aria-invalid={errors.website ? true : undefined}
            aria-describedby={
              errors.website ? `${id}-website-error` : undefined
            }
            className={input}
          />
          {errors.website && (
            <p id={`${id}-website-error`} className={error}>
              {errors.website}
            </p>
          )}
        </div>
        {askEmail && (
          <div className="flex flex-col gap-[6px]">
            <Label htmlFor={`${id}-email`} className={label}>
              Work Email
            </Label>
            <Input
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@yourcompany.com"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? `${id}-email-error` : undefined}
              className={input}
            />
            {errors.email && (
              <p id={`${id}-email-error`} className={error}>
                {errors.email}
              </p>
            )}
          </div>
        )}
      </div>
      {askQuestions &&
        BETA_QUESTIONS.map((q) => {
          const err = errors[q.name];
          return (
            <fieldset
              key={q.name}
              aria-describedby={err ? `${id}-${q.name}-error` : undefined}
              className="m-0 flex min-w-0 flex-col gap-[8px] border-0 p-0"
            >
              <legend className={cn(label, "mb-[8px] p-0")}>{q.legend}</legend>
              {/* Even rows: four or six choices sit two across, five sit three across and then two wider ones. */}
              <div data-picks className={cn("grid gap-[6px]", PICK_COLS[q.choices.length] ?? "grid-cols-3")}>
                {q.choices.map((c, i) => (
                  <label
                    key={c.value}
                    className={cn(
                      "flex min-h-[44px] cursor-pointer items-center justify-center rounded-[10px] px-[8px] py-[8px] text-center text-[13.5px] leading-[1.25] text-[#c9c5d6] transition-colors duration-150",
                      "[border:1px_solid_rgba(241,236,246,.10)] bg-[rgba(255,255,255,.03)] hover:bg-[rgba(255,255,255,.06)]",
                      "has-[:checked]:[border-color:#f2b89a] has-[:checked]:bg-[rgba(242,184,154,.14)] has-[:checked]:text-[#f3efe7]",
                      "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#f2b89a]/40",
                      q.choices.length === 5 && (i < 3 ? "col-span-2" : "col-span-3"),
                    )}
                  >
                    <input
                      type="radio"
                      name={q.name}
                      value={c.value}
                      className="sr-only"
                      onChange={() => setErrors((e) => ({ ...e, [q.name]: undefined }))}
                    />
                    {c.label}
                  </label>
                ))}
              </div>
              {err && (
                <p id={`${id}-${q.name}-error`} className={error}>
                  {err}
                </p>
              )}
            </fieldset>
          );
        })}
      <Button
        type="submit"
        className={cn(
          "h-auto w-full cursor-pointer font-bold",
          night
            ? "b bp rounded-[10px] px-[22px] text-[15px] hover:bg-transparent"
            : "btn pri min-h-[48px] rounded-[6px] px-[20px] text-[16px]",
        )}
      >
        {askEmail ? "Join the Waitlist" : "Join the Beta"}{" "}
        {night && <span aria-hidden="true">→</span>}
      </Button>
    </form>
  );
}
