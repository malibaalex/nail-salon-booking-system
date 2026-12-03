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

const ServicesView = () => {
  const { services, loading, initialized, error, refresh, update } =
    useServices()
  // null = closed, "new" = create, Service = edit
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
    <>
      <header>
        <h1 className="text-xl font-semibold">Services</h1>
        <p className="text-sm text-subtle">
          Manage what customers can book. Inactive services stay hidden from the
          public site.
        </p>
      </header>

      <ServicesToolbar onCreate={() => setDialog("new")} />

      {(error || actionError) && (
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-0 flex-1">
            <ErrorBanner>{actionError ?? error}</ErrorBanner>
          </div>
          {error && !actionError && (
            <button type="button" onClick={refresh} className={btn.ghost}>
              Retry
            </button>
          )}
        </div>
      )}

      {!initialized ? (
        <p className="rounded-lg border border-line bg-surface p-8 text-center text-sm text-subtle">
          Loading services…
        </p>
      ) : services.length === 0 ? (
        <div className="grid justify-items-center gap-3 rounded-lg border border-dashed border-line-strong bg-surface p-10 text-center">
          <p className="text-sm text-subtle">No services match this filter.</p>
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
          <ServicesTable
            services={services}
            busyId={busyId}
            dimmed={loading}
            onEdit={setDialog}
            onToggle={toggle}
          />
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
    </>
  )
}

const ServicesSection = () => (
  <ServicesProvider>
    <ServicesView />
  </ServicesProvider>
)

export default ServicesSection
