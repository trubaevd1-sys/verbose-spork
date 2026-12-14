"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { ServiceId } from "@/content/services";
import { Modal } from "@/components/ui/Modal";
import { LeadForm } from "./LeadForm";

type LeadContextValue = {
  /** Відкрити форму заявки (за потреби — з передвибраною послугою) */
  openLead: (service?: ServiceId) => void;
  closeLead: () => void;
};

const LeadContext = createContext<LeadContextValue | null>(null);

export function useLead(): LeadContextValue {
  const ctx = useContext(LeadContext);
  if (!ctx) throw new Error("useLead має використовуватися всередині <LeadProvider>");
  return ctx;
}

export function LeadProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState<ServiceId | undefined>();
  /** Новий ключ при кожному відкритті → форма скидається до чистого стану */
  const [formKey, setFormKey] = useState(0);

  const openLead = useCallback((s?: ServiceId) => {
    setService(s);
    setFormKey((k) => k + 1);
    setOpen(true);
  }, []);
  const closeLead = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ openLead, closeLead }), [openLead, closeLead]);

  return (
    <LeadContext.Provider value={value}>
      {children}
      <Modal open={open} onClose={closeLead} labelledBy="lead-modal-title">
        <LeadForm
          key={formKey}
          defaultService={service}
          titleId="lead-modal-title"
          onClose={closeLead}
          compact
        />
      </Modal>
    </LeadContext.Provider>
  );
}
