"use client";

import { useState } from "react";
import type { ReservationFormData } from "@/types/templates.types";
import { useDummySubmit } from "@/components/ui/useDummySubmit";
import { Icon } from "@/components/ui/Icon";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";

/** Soft form fields */
const base =
  "w-full appearance-none rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-field)] px-4 text-sm text-[var(--color-heading)] outline-none transition-colors placeholder:text-[var(--color-text-subtle)] focus:border-[var(--color-gold)]";
/** single-line fields and selects share one height */
const field = `${base} h-12`;

const SelectField = ({ name, placeholder, options, required }: { name: string; placeholder: string; options: string[]; required?: boolean }) => {
  const [value, setValue] = useState("");

  return (
    <div className="relative">
      <select
        name={name}
        required={required}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        aria-label={placeholder}
        // shows the placeholder grey until an option is picked
        className={`${field} cursor-pointer pr-10 ${value === "" ? "text-[var(--color-text-subtle)]" : "text-[var(--color-heading)]"}`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option} className="text-[var(--color-heading)]">
            {option}
          </option>
        ))}
      </select>
      <Icon name="LuChevronDown" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-gold)]" strokeWidth={2.2} />
    </div>
  );
};

/** Date picker that shows its label until a date is chosen (a date input has no placeholder of its own) */
const DateField = ({ name, placeholder }: { name: string; placeholder: string }) => {
  const [value, setValue] = useState("");

  return (
    <div className="relative">
      <input
        name={name}
        type="date"
        required
        value={value}
        onChange={(event) => setValue(event.target.value)}
        aria-label={placeholder}
        className={`${field} cursor-pointer ${value === "" ? "text-transparent focus:text-[var(--color-heading)]" : ""}`}
      />
      {value === "" && (
        <span aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[var(--color-text-subtle)] [input:focus+&]:hidden">
          {placeholder}
        </span>
      )}
    </div>
  );
};

/** The table booking form in the reservation section */
export const ReservationForm = ({ data }: { data?: ReservationFormData }) => {
  const submit = useDummySubmit();
  if (!data) return null;
  const { fields } = data;

  // remounting the form (via key) after each send clears every field, including the controlled selects
  return (
    <form
      key={submit.round}
      onSubmit={submit.onSubmit}
      onInput={submit.onInput}
      aria-busy={submit.sending}
      // on desktop the request box takes up any spare height of the reservation card
      className="mt-5 grid gap-3 sm:grid-cols-2 lg:flex-1 lg:grid-rows-[repeat(3,auto)_1fr_auto]"
    >
      <input name="name" required placeholder={fields.name} aria-label={fields.name} autoComplete="name" className={field} />
      <input name="email" type="email" required placeholder={fields.email} aria-label={fields.email} autoComplete="email" className={field} />
      <input name="phone" type="tel" required placeholder={fields.phone} aria-label={fields.phone} autoComplete="tel" className={field} />
      <SelectField name="guests" placeholder={fields.guests} options={data.guestOptions} required />
      <DateField name="date" placeholder={fields.date} />
      <SelectField name="time" placeholder={fields.time} options={data.timeOptions} required />
      <textarea
        name="request"
        rows={2}
        placeholder={fields.request}
        aria-label={fields.request}
        className={`${base} resize-y py-3 sm:col-span-2 lg:h-full lg:resize-none`}
      />
      {/* the thank-you message takes the place of the button, inside the form, so it never covers the fields */}
      {submit.showMessage ? (
        <FormSuccess
          name={submit.name}
          title={data.successTitle}
          message={data.success}
          leaving={submit.status === "leaving"}
          visibleFor={submit.visibleFor}
          onClose={submit.dismiss}
          closeLabel={data.closeLabel}
          className="sm:col-span-2"
        />
      ) : (
        <button
          type="submit"
          disabled={submit.sending}
          className="flex h-12 items-center justify-center gap-3 rounded-full bg-[var(--color-primary)] font-medium tracking-[0.04em] text-[var(--color-white)] transition-colors hover:bg-[var(--color-gold)] disabled:cursor-wait disabled:opacity-80 sm:col-span-2"
        >
          {submit.sending ? (
            <>
              <Spinner className="size-5" />
              {data.sending}
            </>
          ) : (
            <>
              {data.button}
              <Icon name="LuArrowRight" className="size-[1.125rem]" strokeWidth={2.2} />
            </>
          )}
        </button>
      )}
    </form>
  );
};
