import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session } from "@supabase/supabase-js";
import {
  SEED_ACTIVITIES,
  SEED_CUSTOMERS,
  SEED_EXPENSES,
  SEED_INQUIRIES,
  SEED_PAYMENTS,
  SEED_QUOTATIONS,
  SEED_SUPPLIERS,
  SEED_WORK_ORDERS,
} from "@/data/seedData";
import {
  addDaysIso,
  genId,
  nextCode,
  todayIso,
} from "@/lib/format";
import {
  isSupabaseConfigured,
  STORAGE_BUCKET,
  supabase,
} from "@/lib/supabase";
import {
  DEFAULT_QC_CHECKLIST,
  INQUIRY_STAGES,
  WORK_ORDER_STAGES,
  type Activity,
  type ActivityKind,
  type AttachmentItem,
  type Customer,
  type Inquiry,
  type InquiryStage,
  type JobExpense,
  type Payment,
  type Quotation,
  type Supplier,
  type UserRole,
  type WorkOrder,
  type WorkOrderStage,
} from "@/types/domain";

const LOCAL_STORAGE_KEY = "sh_workshop_tracker_v1";

interface LocalStoreState {
  customers: Customer[];
  suppliers: Supplier[];
  inquiries: Inquiry[];
  quotations: Quotation[];
  workOrders: WorkOrder[];
  payments: Payment[];
  expenses: JobExpense[];
  activities: Activity[];
}

function buildSeedState(): LocalStoreState {
  return {
    customers: SEED_CUSTOMERS,
    suppliers: SEED_SUPPLIERS,
    inquiries: SEED_INQUIRIES,
    quotations: SEED_QUOTATIONS,
    workOrders: SEED_WORK_ORDERS,
    payments: SEED_PAYMENTS,
    expenses: SEED_EXPENSES,
    activities: SEED_ACTIVITIES,
  };
}

function loadLocalState(): LocalStoreState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      const seed = buildSeedState();
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw) as Partial<LocalStoreState>;
    return {
      customers: Array.isArray(parsed.customers) ? parsed.customers : SEED_CUSTOMERS,
      suppliers: Array.isArray(parsed.suppliers) ? parsed.suppliers : SEED_SUPPLIERS,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      quotations: Array.isArray(parsed.quotations) ? parsed.quotations : [],
      workOrders: Array.isArray(parsed.workOrders) ? parsed.workOrders : [],
      payments: Array.isArray(parsed.payments) ? parsed.payments : [],
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
    };
  } catch {
    return buildSeedState();
  }
}

interface AppDataContextValue {
  mode: "supabase" | "local";
  loading: boolean;
  error: string | null;
  session: Session | null;
  userRole: UserRole;
  userName: string;
  customers: Customer[];
  suppliers: Supplier[];
  inquiries: Inquiry[];
  quotations: Quotation[];
  workOrders: WorkOrder[];
  payments: Payment[];
  expenses: JobExpense[];
  activities: Activity[];
  // Auth
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (email: string, password: string, fullName: string) => Promise<string | null>;
  signOut: () => Promise<void>;
  // Inquiries
  addInquiry: (input: Omit<Inquiry, "id" | "code" | "created_at" | "updated_at">) => Promise<Inquiry>;
  updateInquiry: (id: string, patch: Partial<Inquiry>) => Promise<void>;
  moveInquiryStage: (id: string, stage: InquiryStage) => Promise<void>;
  snoozeInquiryFollowup: (id: string, days: number) => Promise<void>;
  deleteInquiry: (id: string) => Promise<void>;
  // Quotations
  addQuotation: (input: Omit<Quotation, "id" | "created_at">) => Promise<Quotation>;
  updateQuotation: (id: string, patch: Partial<Quotation>) => Promise<void>;
  deleteQuotation: (id: string) => Promise<void>;
  // Work Orders
  convertInquiryToWorkOrder: (inquiryId: string, quotationId?: string) => Promise<WorkOrder>;
  addManualWorkOrder: (input: Omit<WorkOrder, "id" | "wo_number" | "created_at" | "updated_at">) => Promise<WorkOrder>;
  updateWorkOrder: (id: string, patch: Partial<WorkOrder>) => Promise<void>;
  moveWorkOrderStage: (id: string, stage: WorkOrderStage) => Promise<void>;
  deleteWorkOrder: (id: string) => Promise<void>;
  // Finance
  addPayment: (input: Omit<Payment, "id" | "created_at">) => Promise<void>;
  deletePayment: (id: string) => Promise<void>;
  addExpense: (input: Omit<JobExpense, "id" | "created_at">) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  // Contacts
  addCustomer: (input: Omit<Customer, "id">) => Promise<Customer>;
  updateCustomer: (id: string, patch: Partial<Customer>) => Promise<void>;
  addSupplier: (input: Omit<Supplier, "id">) => Promise<Supplier>;
  updateSupplier: (id: string, patch: Partial<Supplier>) => Promise<void>;
  // Activities & Attachments
  logActivity: (entityType: Activity["entity_type"], entityId: string, kind: ActivityKind, summary: string) => Promise<void>;
  uploadAttachment: (file: File, folder: string) => Promise<AttachmentItem>;
  // Backup / Reset
  exportJsonBackup: () => void;
  importJsonBackup: (file: File) => Promise<{ ok: boolean; message: string }>;
  resetLocalDemoData: () => void;
  refresh: () => Promise<void>;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const mode: "supabase" | "local" = isSupabaseConfigured ? "supabase" : "local";

  const [session, setSession] = useState<Session | null>(null);
  const [userRole, setUserRole] = useState<UserRole>("owner");
  const [userName, setUserName] = useState<string>("السيد هاني");
  const [loading, setLoading] = useState<boolean>(mode === "supabase");
  const [error, setError] = useState<string | null>(null);

  const [state, setState] = useState<LocalStoreState>(() =>
    mode === "local"
      ? loadLocalState()
      : {
          customers: [],
          suppliers: [],
          inquiries: [],
          quotations: [],
          workOrders: [],
          payments: [],
          expenses: [],
          activities: [],
        },
  );

  // Persist local mode automatically
  useEffect(() => {
    if (mode !== "local") return;
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [mode, state]);

  const fetchSupabaseAll = useCallback(async (activeSession: Session | null) => {
    if (!supabase || !activeSession) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const [
        profileRes,
        customersRes,
        suppliersRes,
        inquiriesRes,
        quotationsRes,
        workOrdersRes,
        paymentsRes,
        expensesRes,
        activitiesRes,
      ] = await Promise.all([
        supabase.from("profiles").select("full_name, role").eq("id", activeSession.user.id).maybeSingle(),
        supabase.from("customers").select("*").order("company_name"),
        supabase.from("suppliers").select("*").order("name"),
        supabase.from("inquiries").select("*").order("created_at", { ascending: false }),
        supabase.from("quotations").select("*").order("created_at", { ascending: false }),
        supabase.from("work_orders").select("*").order("created_at", { ascending: false }),
        supabase.from("payments").select("*").order("paid_at", { ascending: false }),
        supabase.from("job_expenses").select("*").order("spent_at", { ascending: false }),
        supabase.from("activities").select("*").order("created_at", { ascending: false }).limit(400),
      ]);

      if (profileRes.data) {
        setUserRole((profileRes.data.role as UserRole) || "owner");
        setUserName(profileRes.data.full_name || activeSession.user.email || "مستخدم");
      }

      const firstErr =
        customersRes.error ||
        suppliersRes.error ||
        inquiriesRes.error ||
        quotationsRes.error ||
        workOrdersRes.error ||
        paymentsRes.error ||
        expensesRes.error ||
        activitiesRes.error;

      if (firstErr) {
        setError(`خطأ في تحميل البيانات من Supabase: ${firstErr.message}`);
      } else {
        setState({
          customers: (customersRes.data ?? []) as Customer[],
          suppliers: (suppliersRes.data ?? []) as Supplier[],
          inquiries: (inquiriesRes.data ?? []) as Inquiry[],
          quotations: (quotationsRes.data ?? []) as Quotation[],
          workOrders: (workOrdersRes.data ?? []) as WorkOrder[],
          payments: (paymentsRes.data ?? []) as Payment[],
          expenses: (expensesRes.data ?? []) as JobExpense[],
          activities: (activitiesRes.data ?? []) as Activity[],
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "فشل الاتصال بـ Supabase");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (mode !== "supabase" || !supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      void fetchSupabaseAll(data.session);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession) {
        void fetchSupabaseAll(nextSession);
      } else {
        setLoading(false);
      }
    });
    return () => sub.subscription.unsubscribe();
  }, [mode, fetchSupabaseAll]);

  const refresh = useCallback(async () => {
    if (mode === "supabase") {
      await fetchSupabaseAll(session);
    } else {
      setState(loadLocalState());
    }
  }, [mode, session, fetchSupabaseAll]);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) return "Supabase غير مُعد.";
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    return err ? err.message : null;
  }, []);

  const signUp = useCallback(async (email: string, password: string, fullName: string) => {
    if (!supabase) return "Supabase غير مُعد.";
    const { error: err } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    return err ? err.message : null;
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  }, []);

  const logActivity = useCallback(
    async (
      entityType: Activity["entity_type"],
      entityId: string,
      kind: ActivityKind,
      summary: string,
    ) => {
      const act: Activity = {
        id: genId(),
        entity_type: entityType,
        entity_id: entityId,
        kind,
        summary,
        created_at: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, activities: [act, ...prev.activities] }));
      if (mode === "supabase" && supabase) {
        await supabase.from("activities").insert(act);
      }
    },
    [mode],
  );

  // ---------- Inquiries ----------
  const addInquiry = useCallback(
    async (input: Omit<Inquiry, "id" | "code" | "created_at" | "updated_at">) => {
      const now = new Date().toISOString();
      const item: Inquiry = {
        ...input,
        id: genId(),
        code: nextCode("SH-INQ", state.inquiries.map((i) => i.code)),
        created_at: now,
        updated_at: now,
      };
      setState((prev) => ({ ...prev, inquiries: [item, ...prev.inquiries] }));
      if (mode === "supabase" && supabase) {
        await supabase.from("inquiries").insert(item);
      }
      await logActivity("inquiry", item.id, "note", `تم تسجيل طلب جديد (${item.code}) من ${item.customer_name}.`);
      return item;
    },
    [mode, state.inquiries, logActivity],
  );

  const updateInquiry = useCallback(
    async (id: string, patch: Partial<Inquiry>) => {
      const updatedPatch = { ...patch, updated_at: new Date().toISOString() };
      setState((prev) => ({
        ...prev,
        inquiries: prev.inquiries.map((i) =>
          i.id === id ? { ...i, ...updatedPatch } : i,
        ),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("inquiries").update(updatedPatch).eq("id", id);
      }
    },
    [mode],
  );

  const moveInquiryStage = useCallback(
    async (id: string, stage: InquiryStage) => {
      const label = INQUIRY_STAGES.find((s) => s.id === stage)?.label ?? stage;
      await updateInquiry(id, { stage });
      await logActivity("inquiry", id, "stage_change", `تم تغيير المرحلة إلى: ${label}`);
    },
    [updateInquiry, logActivity],
  );

  const snoozeInquiryFollowup = useCallback(
    async (id: string, days: number) => {
      const target = addDaysIso(todayIso(), days);
      await updateInquiry(id, { next_followup_at: target });
      await logActivity("inquiry", id, "note", `تم تأجيل المتابعة إلى ${target}`);
    },
    [updateInquiry, logActivity],
  );

  const deleteInquiry = useCallback(
    async (id: string) => {
      setState((prev) => ({
        ...prev,
        inquiries: prev.inquiries.filter((i) => i.id !== id),
        quotations: prev.quotations.filter((q) => q.inquiry_id !== id),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("inquiries").delete().eq("id", id);
      }
    },
    [mode],
  );

  // ---------- Quotations ----------
  const addQuotation = useCallback(
    async (input: Omit<Quotation, "id" | "created_at">) => {
      const item: Quotation = {
        ...input,
        id: genId(),
        created_at: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        quotations: [item, ...prev.quotations],
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("quotations").insert(item);
      }
      // Keep inquiry estimated_value synced
      if (item.selected_price_egp > 0) {
        await updateInquiry(item.inquiry_id, {
          estimated_value_egp: item.selected_price_egp,
        });
      }
      await logActivity(
        "inquiry",
        item.inquiry_id,
        "quote",
        `تم إنشاء عرض السعر ${item.quote_number} (${item.revision}) بقيمة ${Math.round(item.selected_price_egp).toLocaleString("en-US")} ج.م.`,
      );
      return item;
    },
    [mode, updateInquiry, logActivity],
  );

  const updateQuotation = useCallback(
    async (id: string, patch: Partial<Quotation>) => {
      setState((prev) => ({
        ...prev,
        quotations: prev.quotations.map((q) =>
          q.id === id ? { ...q, ...patch } : q,
        ),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("quotations").update(patch).eq("id", id);
      }
      if (patch.selected_price_egp !== undefined) {
        const existing = state.quotations.find((q) => q.id === id);
        if (existing) {
          await updateInquiry(existing.inquiry_id, {
            estimated_value_egp: patch.selected_price_egp,
          });
        }
      }
    },
    [mode, state.quotations, updateInquiry],
  );

  const deleteQuotation = useCallback(
    async (id: string) => {
      setState((prev) => ({
        ...prev,
        quotations: prev.quotations.filter((q) => q.id !== id),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("quotations").delete().eq("id", id);
      }
    },
    [mode],
  );

  // ---------- Work Orders ----------
  const convertInquiryToWorkOrder = useCallback(
    async (inquiryId: string, quotationId?: string) => {
      const inq = state.inquiries.find((i) => i.id === inquiryId);
      if (!inq) throw new Error("الطلب غير موجود");
      const relatedQuotes = state.quotations.filter((q) => q.inquiry_id === inquiryId);
      const quote =
        (quotationId ? relatedQuotes.find((q) => q.id === quotationId) : undefined) ??
        relatedQuotes.find((q) => q.status === "accepted") ??
        relatedQuotes[0];

      const now = new Date().toISOString();
      const wo: WorkOrder = {
        id: genId(),
        wo_number: nextCode("SH-WO", state.workOrders.map((w) => w.wo_number)),
        inquiry_id: inq.id,
        quotation_id: quote?.id ?? null,
        customer_id: inq.customer_id,
        customer_name: inq.customer_name,
        company_name: inq.company_name,
        phone_whatsapp: inq.phone_whatsapp,
        panel_title: quote?.title || `${inq.customer_name} ${inq.power_rating}`.trim(),
        panel_type: inq.panel_type,
        quantity: 1,
        stage: "procurement",
        due_date: addDaysIso(todayIso(), 10),
        delivered_at: null,
        warranty_end_date: null,
        contract_value_egp: quote?.selected_price_egp || inq.estimated_value_egp || 0,
        assigned_to: inq.assigned_to || "السيد هاني",
        qc_checklist: { ...DEFAULT_QC_CHECKLIST },
        procurement_items: [],
        photos: [],
        notes: inq.notes,
        created_at: now,
        updated_at: now,
      };

      setState((prev) => ({
        ...prev,
        workOrders: [wo, ...prev.workOrders],
        inquiries: prev.inquiries.map((i) =>
          i.id === inquiryId ? { ...i, stage: "approved", next_followup_at: null, updated_at: now } : i,
        ),
        quotations: quote
          ? prev.quotations.map((q) =>
              q.id === quote.id ? { ...q, status: "accepted" } : q,
            )
          : prev.quotations,
      }));

      if (mode === "supabase" && supabase) {
        await supabase.from("work_orders").insert(wo);
        await supabase
          .from("inquiries")
          .update({ stage: "approved", next_followup_at: null, updated_at: now })
          .eq("id", inquiryId);
        if (quote) {
          await supabase.from("quotations").update({ status: "accepted" }).eq("id", quote.id);
        }
      }

      await logActivity("inquiry", inquiryId, "stage_change", `تم تعميد الطلب وتحويله إلى أمر شغل ${wo.wo_number}.`);
      await logActivity("work_order", wo.id, "stage_change", `تم فتح أمر شغل ${wo.wo_number} من الطلب ${inq.code}.`);
      return wo;
    },
    [mode, state.inquiries, state.quotations, state.workOrders, logActivity],
  );

  const addManualWorkOrder = useCallback(
    async (input: Omit<WorkOrder, "id" | "wo_number" | "created_at" | "updated_at">) => {
      const now = new Date().toISOString();
      const wo: WorkOrder = {
        ...input,
        id: genId(),
        wo_number: nextCode("SH-WO", state.workOrders.map((w) => w.wo_number)),
        created_at: now,
        updated_at: now,
      };
      setState((prev) => ({ ...prev, workOrders: [wo, ...prev.workOrders] }));
      if (mode === "supabase" && supabase) {
        await supabase.from("work_orders").insert(wo);
      }
      await logActivity("work_order", wo.id, "stage_change", `تم إنشاء أمر شغل يدوي ${wo.wo_number}.`);
      return wo;
    },
    [mode, state.workOrders, logActivity],
  );

  const updateWorkOrder = useCallback(
    async (id: string, patch: Partial<WorkOrder>) => {
      const updatedPatch = { ...patch, updated_at: new Date().toISOString() };
      setState((prev) => ({
        ...prev,
        workOrders: prev.workOrders.map((w) =>
          w.id === id ? { ...w, ...updatedPatch } : w,
        ),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("work_orders").update(updatedPatch).eq("id", id);
      }
    },
    [mode],
  );

  const moveWorkOrderStage = useCallback(
    async (id: string, stage: WorkOrderStage) => {
      const current = state.workOrders.find((w) => w.id === id);
      const patch: Partial<WorkOrder> = { stage };
      if (stage === "delivered" && !current?.delivered_at) {
        const delivered = todayIso();
        patch.delivered_at = delivered;
        patch.warranty_end_date = addDaysIso(delivered, 365);
      }
      const label = WORK_ORDER_STAGES.find((s) => s.id === stage)?.label ?? stage;
      await updateWorkOrder(id, patch);
      await logActivity(
        "work_order",
        id,
        "stage_change",
        stage === "delivered"
          ? `تم التسليم للعميل وبدء ضمان سنة حتى ${patch.warranty_end_date ?? current?.warranty_end_date ?? ""}.`
          : `تم نقل اللوحة إلى مرحلة: ${label}`,
      );
    },
    [state.workOrders, updateWorkOrder, logActivity],
  );

  const deleteWorkOrder = useCallback(
    async (id: string) => {
      setState((prev) => ({
        ...prev,
        workOrders: prev.workOrders.filter((w) => w.id !== id),
        payments: prev.payments.filter((p) => p.work_order_id !== id),
        expenses: prev.expenses.filter((e) => e.work_order_id !== id),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("work_orders").delete().eq("id", id);
      }
    },
    [mode],
  );

  // ---------- Payments & Expenses ----------
  const addPayment = useCallback(
    async (input: Omit<Payment, "id" | "created_at">) => {
      const item: Payment = {
        ...input,
        id: genId(),
        created_at: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, payments: [item, ...prev.payments] }));
      if (mode === "supabase" && supabase) {
        await supabase.from("payments").insert(item);
      }
      await logActivity(
        "work_order",
        item.work_order_id,
        "payment",
        `تم تسجيل دفعة (${item.label}) بقيمة ${Math.round(item.amount_egp).toLocaleString("en-US")} ج.م.`,
      );
    },
    [mode, logActivity],
  );

  const deletePayment = useCallback(
    async (id: string) => {
      setState((prev) => ({
        ...prev,
        payments: prev.payments.filter((p) => p.id !== id),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("payments").delete().eq("id", id);
      }
    },
    [mode],
  );

  const addExpense = useCallback(
    async (input: Omit<JobExpense, "id" | "created_at">) => {
      const item: JobExpense = {
        ...input,
        id: genId(),
        created_at: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, expenses: [item, ...prev.expenses] }));
      if (mode === "supabase" && supabase) {
        await supabase.from("job_expenses").insert(item);
      }
      await logActivity(
        "work_order",
        item.work_order_id,
        "expense",
        `تم تسجيل مصروف (${item.description || item.category}) بقيمة ${Math.round(item.amount_egp).toLocaleString("en-US")} ج.م.`,
      );
    },
    [mode, logActivity],
  );

  const deleteExpense = useCallback(
    async (id: string) => {
      setState((prev) => ({
        ...prev,
        expenses: prev.expenses.filter((e) => e.id !== id),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("job_expenses").delete().eq("id", id);
      }
    },
    [mode],
  );

  // ---------- Customers & Suppliers ----------
  const addCustomer = useCallback(
    async (input: Omit<Customer, "id">) => {
      const item: Customer = { ...input, id: genId() };
      setState((prev) => ({ ...prev, customers: [item, ...prev.customers] }));
      if (mode === "supabase" && supabase) {
        await supabase.from("customers").insert(item);
      }
      return item;
    },
    [mode],
  );

  const updateCustomer = useCallback(
    async (id: string, patch: Partial<Customer>) => {
      setState((prev) => ({
        ...prev,
        customers: prev.customers.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("customers").update(patch).eq("id", id);
      }
    },
    [mode],
  );

  const addSupplier = useCallback(
    async (input: Omit<Supplier, "id">) => {
      const item: Supplier = { ...input, id: genId() };
      setState((prev) => ({ ...prev, suppliers: [item, ...prev.suppliers] }));
      if (mode === "supabase" && supabase) {
        await supabase.from("suppliers").insert(item);
      }
      return item;
    },
    [mode],
  );

  const updateSupplier = useCallback(
    async (id: string, patch: Partial<Supplier>) => {
      setState((prev) => ({
        ...prev,
        suppliers: prev.suppliers.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("suppliers").update(patch).eq("id", id);
      }
    },
    [mode],
  );

  // ---------- Attachments ----------
  const uploadAttachment = useCallback(
    async (file: File, folder: string): Promise<AttachmentItem> => {
      const safeName = file.name.replace(/[^a-zA-Z0-9._\u0600-\u06FF-]/g, "_");
      if (mode === "supabase" && supabase) {
        const path = `${folder}/${Date.now()}-${safeName}`;
        const { error: uploadErr } = await supabase.storage
          .from(STORAGE_BUCKET)
          .upload(path, file, { upsert: false });
        if (!uploadErr) {
          const { data } = await supabase.storage
            .from(STORAGE_BUCKET)
            .createSignedUrl(path, 60 * 60 * 24 * 365);
          return {
            id: genId(),
            name: file.name,
            url: data?.signedUrl || path,
            type: file.type,
            added_at: new Date().toISOString(),
          };
        }
      }
      // Fallback for local mode (small images/notes stored as data URL; large PDFs store filename only)
      if (file.size <= 1_200_000) {
        const dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ""));
          reader.onerror = () => resolve("");
          reader.readAsDataURL(file);
        });
        return {
          id: genId(),
          name: file.name,
          url: dataUrl,
          type: file.type,
          added_at: new Date().toISOString(),
        };
      }
      return {
        id: genId(),
        name: file.name,
        url: "",
        type: file.type,
        added_at: new Date().toISOString(),
      };
    },
    [mode],
  );

  // ---------- Backup / Reset ----------
  const exportJsonBackup = useCallback(() => {
    const payload = {
      exported_at: new Date().toISOString(),
      app: "sh-workshop-tracker",
      version: 1,
      ...state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sh-workshop-backup-${todayIso()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importJsonBackup = useCallback(async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<LocalStoreState>;
      if (!Array.isArray(parsed.inquiries) || !Array.isArray(parsed.workOrders)) {
        return { ok: false, message: "ملف النسخة الاحتياطية غير صالح." };
      }
      setState({
        customers: Array.isArray(parsed.customers) ? parsed.customers : SEED_CUSTOMERS,
        suppliers: Array.isArray(parsed.suppliers) ? parsed.suppliers : SEED_SUPPLIERS,
        inquiries: parsed.inquiries,
        quotations: Array.isArray(parsed.quotations) ? parsed.quotations : [],
        workOrders: parsed.workOrders,
        payments: Array.isArray(parsed.payments) ? parsed.payments : [],
        expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
        activities: Array.isArray(parsed.activities) ? parsed.activities : [],
      });
      return { ok: true, message: "تم استعادة النسخة الاحتياطية بنجاح." };
    } catch {
      return { ok: false, message: "تعذّر قراءة ملف JSON." };
    }
  }, []);

  const resetLocalDemoData = useCallback(() => {
    const seed = buildSeedState();
    setState(seed);
    if (mode === "local") {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(seed));
    }
  }, [mode]);

  const value = useMemo<AppDataContextValue>(
    () => ({
      mode,
      loading,
      error,
      session,
      userRole,
      userName,
      customers: state.customers,
      suppliers: state.suppliers,
      inquiries: state.inquiries,
      quotations: state.quotations,
      workOrders: state.workOrders,
      payments: state.payments,
      expenses: state.expenses,
      activities: state.activities,
      signIn,
      signUp,
      signOut,
      addInquiry,
      updateInquiry,
      moveInquiryStage,
      snoozeInquiryFollowup,
      deleteInquiry,
      addQuotation,
      updateQuotation,
      deleteQuotation,
      convertInquiryToWorkOrder,
      addManualWorkOrder,
      updateWorkOrder,
      moveWorkOrderStage,
      deleteWorkOrder,
      addPayment,
      deletePayment,
      addExpense,
      deleteExpense,
      addCustomer,
      updateCustomer,
      addSupplier,
      updateSupplier,
      logActivity,
      uploadAttachment,
      exportJsonBackup,
      importJsonBackup,
      resetLocalDemoData,
      refresh,
    }),
    [
      mode,
      loading,
      error,
      session,
      userRole,
      userName,
      state,
      signIn,
      signUp,
      signOut,
      addInquiry,
      updateInquiry,
      moveInquiryStage,
      snoozeInquiryFollowup,
      deleteInquiry,
      addQuotation,
      updateQuotation,
      deleteQuotation,
      convertInquiryToWorkOrder,
      addManualWorkOrder,
      updateWorkOrder,
      moveWorkOrderStage,
      deleteWorkOrder,
      addPayment,
      deletePayment,
      addExpense,
      deleteExpense,
      addCustomer,
      updateCustomer,
      addSupplier,
      updateSupplier,
      logActivity,
      uploadAttachment,
      exportJsonBackup,
      importJsonBackup,
      resetLocalDemoData,
      refresh,
    ],
  );

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used inside AppDataProvider");
  return ctx;
}
