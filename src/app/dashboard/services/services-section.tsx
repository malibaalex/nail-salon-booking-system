"use client"

import { useState } from "react"
import { ApiError } from "@/lib/api"
import type { Service } from "@/lib/types/service"
import { ServicesProvider, useServices } from "@/lib/context/api/services"
import ServicesToolbar from "./_components/services-tool-bar"
import { btn, ErrorBanner } from "./_components/ui"
import ServicesTable from "./_components/services-table"
import Pagination from "./_components/pagination"
import ServiceFormDialog from "./_components/services-form-dialog"
import { formatDuration, formatPrice } from "./_components/format"

type ServiceCardProps = {
  service: Service
  busy: boolean
  onEdit: (service: Service) => void
  onToggle: (service: Service) => void
}

const ServiceCard = ({ service, busy, onEdit, onToggle }: ServiceCardProps) => (
  <article className="flex min-w-0 flex-col rounded-xl border border-line bg-surface p-4 shadow-sm">
    <div className="flex min-w-0 items-start justify-between gap-3">
      <div className="min-w-0">
        <h2 className="break-words text-sm font-semibold leading-5 text-foreground">
          {service.name}
        </h2>

        {service.description && (
          <p className="mt-1 line-clamp-2 text-xs leading-5 text-subtle">
            {service.description}
          </p>
        )}
      </div>

      <span
        className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
          service.isActive
            ? "bg-primary-tint text-primary"
            : "bg-muted text-subtle"
        }`}
      >
        {service.isActive ? "Active" : "Inactive"}
      </span>
    </div>

    <div className="mt-4 grid grid-cols-2 gap-2">
      <div className="min-w-0 rounded-lg bg-muted/50 px-3 py-2.5">
        <p className="text-[11px] font-medium text-subtle">Price</p>
        <p className="mt-1 truncate text-sm font-semibold tabular-nums text-foreground">
          {formatPrice(service.price, service.currencyCode)}
        </p>
      </div>

      <div className="min-w-0 rounded-lg bg-muted/50 px-3 py-2.5">
        <p className="text-[11px] font-medium text-subtle">Duration</p>
        <p className="mt-1 truncate text-sm font-semibold tabular-nums text-foreground">
          {formatDuration(service.durationMinutes)}
        </p>
      </div>
    </div>

    <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3">
      <button
        type="button"
        onClick={() => onEdit(service)}
        className={`${btn.ghost} h-9 px-3 text-xs`}
      >
        Edit service
      </button>

      <button
        type="button"
        disabled={busy}
        onClick={() => onToggle(service)}
        className={`h-9 rounded-lg px-3 text-xs font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50 ${
          service.isActive
            ? "text-danger hover:bg-danger-tint"
            : "text-primary hover:bg-primary-tint"
        }`}
      >
        {busy ? "Saving…" : service.isActive ? "Deactivate" : "Activate"}
      </button>
    </div>
  </article>
)

const ServicesView = () => {
  const { services, loading, initialized, error, refresh, update } =
    useServices()

  const [dialog, setDialog] = useState<Service | "new" | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const toggle = async (service: Service) => {
    setBusyId(service.id)
    setActionError(null)

    try {
      await update(service.id, { isActive: !service.isActive })
    } catch (err) {
      setActionError(
        err instanceof ApiError ? err.message : "Could not update service",
      )
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="grid min-w-0 gap-6">
      <header>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Services
        </h1>
        <p className="mt-1 text-sm text-subtle">
          Manage the services customers can book.
        </p>
      </header>

      <ServicesToolbar onCreate={() => setDialog("new")} />

      {(error || actionError) && (
        <div className="flex min-w-0 flex-wrap items-start gap-3">
          <div className="min-w-0 flex-1">
            <ErrorBanner>{actionError ?? error}</ErrorBanner>
          </div>

          {error && !actionError && (
            <button
              type="button"
              onClick={refresh}
              className={`${btn.ghost} h-9 shrink-0 px-3 text-xs`}
            >
              Retry
            </button>
          )}
        </div>
      )}

      {!initialized ? (
        <div className="rounded-xl border border-line bg-surface px-5 py-12 text-center">
          <p className="text-sm text-subtle">Loading services…</p>
        </div>
      ) : services.length === 0 ? (
        <div className="grid justify-items-center gap-3 rounded-xl border border-dashed border-line-strong bg-surface px-5 py-12 text-center">
          <div>
            <p className="font-medium text-foreground">No services found</p>
            <p className="mt-1 text-sm text-subtle">
              Add a service to make it available for customers to book.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setDialog("new")}
            className={btn.primary}
          >
            Add a service
          </button>
        </div>
      ) : (
        <>
          <div
            aria-busy={loading}
            className={`grid min-w-0 grid-cols-1 gap-4 transition-opacity md:grid-cols-2 xl:hidden ${
              loading ? "opacity-60" : ""
            }`}
          >
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                busy={busyId === service.id}
                onEdit={setDialog}
                onToggle={toggle}
              />
            ))}
          </div>

          <div
            aria-busy={loading}
            className={`hidden min-w-0 transition-opacity xl:block ${
              loading ? "opacity-60" : ""
            }`}
          >
            <ServicesTable
              services={services}
              busyId={busyId}
              dimmed={loading}
              onEdit={setDialog}
              onToggle={toggle}
            />
          </div>

          <Pagination />
        </>
      )}

      {dialog && (
        <ServiceFormDialog
          key={dialog === "new" ? "new" : dialog.id}
          service={dialog === "new" ? null : dialog}
          onClose={() => setDialog(null)}
        />
      )}
    </div>
  )
}

const ServicesSection = () => (
  <ServicesProvider>
    <ServicesView />
  </ServicesProvider>
)

export default ServicesSection
