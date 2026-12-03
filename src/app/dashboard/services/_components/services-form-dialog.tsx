"use client"

import { type FormEvent, useEffect, useRef, useState } from "react"
import { ApiError } from "@/lib/api"
import type { Service } from "@/lib/types/service"
import { useServices } from "@/lib/context/api/services"
import { btn, ErrorBanner, Field, inputClass } from "./ui"

type Props = { service: Service | null; onClose: () => void }

const ServiceFormDialog = ({ service, onClose }: Props) => {
  const { create, update } = useServices()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const editing = service !== null

  const [values, setValues] = useState({
    name: service?.name ?? "",
    description: service?.description ?? "",
    imageUrl: service?.imageUrl ?? "",
    price: service?.price ?? "",
    currencyCode: service?.currencyCode ?? "UGX",
    durationMinutes: String(service?.durationMinutes ?? 60),
    sortOrder: String(service?.sortOrder ?? 0),
    isActive: service?.isActive ?? true,
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const set =
    <K extends keyof typeof values>(key: K) =>
    (value: (typeof values)[K]) =>
      setValues((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const payload = {
      name: values.name.trim(),
      description: values.description.trim() || null,
      imageUrl: values.imageUrl.trim() || null,
      price: values.price.trim(),
      currencyCode: values.currencyCode.trim(),
      durationMinutes: Number(values.durationMinutes),
      sortOrder: Number(values.sortOrder),
      isActive: values.isActive,
    }

    try {
      if (service) await update(service.id, payload)
      else await create(payload)
      onClose()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not save service")
      setSaving(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="service-form-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg border border-line bg-surface p-0 text-foreground backdrop:bg-foreground/40"
    >
      <form onSubmit={handleSubmit} className="grid gap-4 p-5">
        <h2 id="service-form-title" className="text-base font-semibold">
          {editing ? "Edit service" : "New service"}
        </h2>

        <Field label="Name" htmlFor="svc-name">
          <input
            id="svc-name"
            required
            maxLength={120}
            value={values.name}
            onChange={(e) => set("name")(e.target.value)}
            className={inputClass}
          />
        </Field>

        <Field label="Description" htmlFor="svc-description">
          <textarea
            id="svc-description"
            rows={3}
            maxLength={1000}
            value={values.description}
            onChange={(e) => set("description")(e.target.value)}
            className={`${inputClass} h-auto py-2`}
          />
        </Field>

        <Field label="Image URL" htmlFor="svc-image" hint="Optional">
          <input
            id="svc-image"
            type="url"
            value={values.imageUrl}
            onChange={(e) => set("imageUrl")(e.target.value)}
            className={inputClass}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-[1fr_6rem]">
          <Field label="Price" htmlFor="svc-price" hint="Up to 2 decimals">
            <input
              id="svc-price"
              required
              inputMode="decimal"
              pattern="\d{1,8}(\.\d{1,2})?"
              value={values.price}
              onChange={(e) => set("price")(e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Currency" htmlFor="svc-currency">
            <input
              id="svc-currency"
              required
              maxLength={3}
              pattern="[A-Za-z]{3}"
              value={values.currencyCode}
              onChange={(e) => set("currencyCode")(e.target.value)}
              className={`${inputClass} uppercase`}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Duration (minutes)" htmlFor="svc-duration">
            <input
              id="svc-duration"
              type="number"
              required
              min={5}
              max={1440}
              value={values.durationMinutes}
              onChange={(e) => set("durationMinutes")(e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Sort order" htmlFor="svc-sort" hint="Lower shows first">
            <input
              id="svc-sort"
              type="number"
              required
              min={0}
              max={10000}
              value={values.sortOrder}
              onChange={(e) => set("sortOrder")(e.target.value)}
              className={inputClass}
            />
          </Field>
        </div>

        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={values.isActive}
            onChange={(e) => set("isActive")(e.target.checked)}
            className="size-4 accent-primary"
          />
          Visible to customers
        </label>

        {error && <ErrorBanner>{error}</ErrorBanner>}

        <div className="flex justify-end gap-2 border-t border-line pt-4">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            disabled={saving}
            className={btn.ghost}
          >
            Cancel
          </button>
          <button type="submit" disabled={saving} className={btn.primary}>
            {saving ? "Saving…" : editing ? "Save changes" : "Create service"}
          </button>
        </div>
      </form>
    </dialog>
  )
}

export default ServiceFormDialog
