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
  SEED_COMPONENTS,
  SEED_CUSTOMERS,
  SEED_EXPENSES,
  SEED_INQUIRIES,
  SEED_OVERHEAD_EXPENSES,
  SEED_PAYMENTS,
  SEED_PURCHASE_ORDERS,
  SEED_QUOTATIONS,
  SEED_STOCK_MOVEMENTS,
  SEED_SUPPLIERS,
  SEED_TEAM_MEMBERS,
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
  type ComponentItem,
  type Customer,
  type Inquiry,
  type InquiryStage,
  type JobExpense,
  type OverheadExpense,
  type Payment,
  type ProcurementItem,
  type PurchaseOrder,
  type Quotation,
  type StockMovement,
  type StockMovementType,
  type Supplier,
  type TeamMember,
  type UserRole,
  type WorkOrder,
  type WorkOrderStage,
} from "@/types/domain";

const LOCAL_STORAGE_KEY = "sh_workshop_management_v2";

interface LocalStoreState {
  customers: Customer[];
  suppliers: Supplier[];
  components: ComponentItem[];
  inquiries: Inquiry[];
  quotations: Quotation[];
  workOrders: WorkOrder[];
  payments: Payment[];
  expenses: JobExpense[];
  activities: Activity[];
  purchaseOrders: PurchaseOrder[];
  stockMovements: StockMovement[];
  overheadExpenses: OverheadExpense[];
  teamMembers: TeamMember[];
}

function buildSeedState(): LocalStoreState {
  return {
    customers: SEED_CUSTOMERS,
    suppliers: SEED_SUPPLIERS,
    components: SEED_COMPONENTS,
    inquiries: SEED_INQUIRIES,
    quotations: SEED_QUOTATIONS,
    workOrders: SEED_WORK_ORDERS,
    payments: SEED_PAYMENTS,
    expenses: SEED_EXPENSES,
    activities: SEED_ACTIVITIES,
    purchaseOrders: SEED_PURCHASE_ORDERS,
    stockMovements: SEED_STOCK_MOVEMENTS,
    overheadExpenses: SEED_OVERHEAD_EXPENSES,
    teamMembers: SEED_TEAM_MEMBERS,
  };
}

function loadLocalState(): LocalStoreState {
  try {
    const raw =
      localStorage.getItem(LOCAL_STORAGE_KEY) ??
      localStorage.getItem("sh_workshop_tracker_v1");
    if (!raw) {
      const seed = buildSeedState();
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw) as Partial<LocalStoreState>;
    return {
      customers: Array.isArray(parsed.customers) ? parsed.customers : SEED_CUSTOMERS,
      suppliers: Array.isArray(parsed.suppliers) ? parsed.suppliers : SEED_SUPPLIERS,
      components:
        Array.isArray(parsed.components) && parsed.components.length > 0
          ? parsed.components
          : SEED_COMPONENTS,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      quotations: Array.isArray(parsed.quotations) ? parsed.quotations : [],
      workOrders: Array.isArray(parsed.workOrders) ? parsed.workOrders : [],
      payments: Array.isArray(parsed.payments) ? parsed.payments : [],
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
      purchaseOrders: Array.isArray(parsed.purchaseOrders)
        ? parsed.purchaseOrders
        : [],
      stockMovements: Array.isArray(parsed.stockMovements)
        ? parsed.stockMovements
        : [],
      overheadExpenses: Array.isArray(parsed.overheadExpenses)
        ? parsed.overheadExpenses
        : [],
      teamMembers:
        Array.isArray(parsed.teamMembers) && parsed.teamMembers.length > 0
          ? parsed.teamMembers
          : SEED_TEAM_MEMBERS,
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
  components: ComponentItem[];
  inquiries: Inquiry[];
  quotations: Quotation[];
  workOrders: WorkOrder[];
  payments: Payment[];
  expenses: JobExpense[];
  activities: Activity[];
  purchaseOrders: PurchaseOrder[];
  stockMovements: StockMovement[];
  overheadExpenses: OverheadExpense[];
  teamMembers: TeamMember[];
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
  issueBomItemFromStock: (workOrderId: string, bomItemId: string) => Promise<{ ok: boolean; message: string }>;
  // Components & Inventory
  addComponent: (input: Omit<ComponentItem, "id">) => Promise<ComponentItem>;
  updateComponent: (id: string, patch: Partial<ComponentItem>) => Promise<void>;
  adjustComponentStock: (
    componentId: string,
    movementType: StockMovementType,
    qty: number,
    unitCostEgp: number,
    notes: string,
    workOrderId?: string | null,
    purchaseOrderId?: string | null,
  ) => Promise<void>;
  // Purchase Orders
  addPurchaseOrder: (input: Omit<PurchaseOrder, "id" | "po_number" | "created_at" | "updated_at">) => Promise<PurchaseOrder>;
  updatePurchaseOrder: (id: string, patch: Partial<PurchaseOrder>) => Promise<void>;
  receivePurchaseOrder: (poId: string, recordJobExpense: boolean) => Promise<void>;
  markPoPayment: (poId: string, addAmountEgp: number) => Promise<void>;
  deletePurchaseOrder: (id: string) => Promise<void>;
  // Finance
  addPayment: (input: Omit<Payment, "id" | "created_at">) => Promise<void>;
  deletePayment: (id: string) => Promise<void>;
  addExpense: (input: Omit<JobExpense, "id" | "created_at">) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  addOverheadExpense: (input: Omit<OverheadExpense, "id" | "created_at">) => Promise<void>;
  deleteOverheadExpense: (id: string) => Promise<void>;
  // Contacts & Team
  addCustomer: (input: Omit<Customer, "id">) => Promise<Customer>;
  updateCustomer: (id: string, patch: Partial<Customer>) => Promise<void>;
  addSupplier: (input: Omit<Supplier, "id">) => Promise<Supplier>;
  updateSupplier: (id: string, patch: Partial<Supplier>) => Promise<void>;
  addTeamMember: (input: Omit<TeamMember, "id" | "created_at">) => Promise<TeamMember>;
  updateTeamMember: (id: string, patch: Partial<TeamMember>) => Promise<void>;
  deleteTeamMember: (id: string) => Promise<void>;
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
          components: [],
          inquiries: [],
          quotations: [],
          workOrders: [],
          payments: [],
          expenses: [],
          activities: [],
          purchaseOrders: [],
          stockMovements: [],
          overheadExpenses: [],
          teamMembers: [],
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
        componentsRes,
        inquiriesRes,
        quotationsRes,
        workOrdersRes,
        paymentsRes,
        expensesRes,
        activitiesRes,
        posRes,
        movementsRes,
        overheadRes,
        teamRes,
      ] = await Promise.all([
        supabase.from("profiles").select("full_name, role").eq("id", activeSession.user.id).maybeSingle(),
        supabase.from("customers").select("*").order("company_name"),
        supabase.from("suppliers").select("*").order("name"),
        supabase.from("components").select("*").order("category").order("name_ar"),
        supabase.from("inquiries").select("*").order("created_at", { ascending: false }),
        supabase.from("quotations").select("*").order("created_at", { ascending: false }),
        supabase.from("work_orders").select("*").order("created_at", { ascending: false }),
        supabase.from("payments").select("*").order("paid_at", { ascending: false }),
        supabase.from("job_expenses").select("*").order("spent_at", { ascending: false }),
        supabase.from("activities").select("*").order("created_at", { ascending: false }).limit(400),
        supabase.from("purchase_orders").select("*").order("created_at", { ascending: false }),
        supabase.from("stock_movements").select("*").order("created_at", { ascending: false }).limit(400),
        supabase.from("overhead_expenses").select("*").order("spent_at", { ascending: false }),
        supabase.from("team_members").select("*").order("created_at", { ascending: true }),
      ]);

      if (profileRes.data) {
        setUserRole((profileRes.data.role as UserRole) || "owner");
        setUserName(profileRes.data.full_name || activeSession.user.email || "مستخدم");
      }

      const coreErr =
        customersRes.error ||
        suppliersRes.error ||
        inquiriesRes.error ||
        quotationsRes.error ||
        workOrdersRes.error ||
        paymentsRes.error ||
        expensesRes.error ||
        activitiesRes.error;

      if (coreErr) {
        setError(`خطأ في تحميل البيانات من Supabase: ${coreErr.message}`);
      } else {
        setState({
          customers: (customersRes.data ?? []) as Customer[],
          suppliers: (suppliersRes.data ?? []) as Supplier[],
          components: componentsRes.error
            ? SEED_COMPONENTS
            : ((componentsRes.data ?? []) as ComponentItem[]),
          inquiries: (inquiriesRes.data ?? []) as Inquiry[],
          quotations: (quotationsRes.data ?? []) as Quotation[],
          workOrders: (workOrdersRes.data ?? []) as WorkOrder[],
          payments: (paymentsRes.data ?? []) as Payment[],
          expenses: (expensesRes.data ?? []) as JobExpense[],
          activities: (activitiesRes.data ?? []) as Activity[],
          purchaseOrders: posRes.error ? [] : ((posRes.data ?? []) as PurchaseOrder[]),
          stockMovements: movementsRes.error
            ? []
            : ((movementsRes.data ?? []) as StockMovement[]),
          overheadExpenses: overheadRes.error
            ? []
            : ((overheadRes.data ?? []) as OverheadExpense[]),
          teamMembers: teamRes.error
            ? SEED_TEAM_MEMBERS
            : ((teamRes.data ?? []) as TeamMember[]),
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

  // ---------- Components & Stock ----------
  const addComponent = useCallback(
    async (input: Omit<ComponentItem, "id">) => {
      const item: ComponentItem = {
        ...input,
        id: genId(),
        updated_at: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, components: [item, ...prev.components] }));
      if (mode === "supabase" && supabase) {
        await supabase.from("components").insert(item);
      }
      return item;
    },
    [mode],
  );

  const updateComponent = useCallback(
    async (id: string, patch: Partial<ComponentItem>) => {
      const fullPatch = { ...patch, updated_at: new Date().toISOString() };
      setState((prev) => ({
        ...prev,
        components: prev.components.map((c) =>
          c.id === id ? { ...c, ...fullPatch } : c,
        ),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("components").update(fullPatch).eq("id", id);
      }
    },
    [mode],
  );

  const adjustComponentStock = useCallback(
    async (
      componentId: string,
      movementType: StockMovementType,
      qty: number,
      unitCostEgp: number,
      notes: string,
      workOrderId: string | null = null,
      purchaseOrderId: string | null = null,
    ) => {
      const comp = state.components.find((c) => c.id === componentId);
      if (!comp || qty <= 0) return;
      const nextStock =
        movementType === "in"
          ? Number(comp.stock_qty || 0) + qty
          : movementType === "out"
            ? Math.max(0, Number(comp.stock_qty || 0) - qty)
            : qty;

      const movement: StockMovement = {
        id: genId(),
        component_id: componentId,
        work_order_id: workOrderId,
        purchase_order_id: purchaseOrderId,
        movement_type: movementType,
        qty,
        unit_cost_egp: unitCostEgp || comp.typical_price_egp,
        notes,
        created_at: new Date().toISOString(),
      };

      const compPatch: Partial<ComponentItem> = {
        stock_qty: nextStock,
        updated_at: movement.created_at,
        ...(movementType === "in" && unitCostEgp > 0
          ? { typical_price_egp: unitCostEgp }
          : {}),
      };

      setState((prev) => ({
        ...prev,
        components: prev.components.map((c) =>
          c.id === componentId ? { ...c, ...compPatch } : c,
        ),
        stockMovements: [movement, ...prev.stockMovements],
      }));

      if (mode === "supabase" && supabase) {
        await supabase.from("components").update(compPatch).eq("id", componentId);
        await supabase.from("stock_movements").insert(movement);
      }
    },
    [mode, state.components],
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

      const woBom = (quote?.bom_items ?? []).map((item) => ({
        ...item,
        issued_qty: 0,
      }));

      // Auto-check warehouse stock and generate procurement items for shortages
      const autoProcurement: ProcurementItem[] = [];
      for (const b of woBom) {
        if (!b.component_id) {
          autoProcurement.push({
            id: genId(),
            name: b.name,
            supplier_name: "",
            supplier_phone: "",
            status: "needed",
            notes: b.spec || "",
            component_id: null,
            qty: b.qty,
          });
          continue;
        }
        const comp = state.components.find((c) => c.id === b.component_id);
        const available = Number(comp?.stock_qty ?? 0);
        if (available < b.qty) {
          const shortage = Math.max(1, b.qty - available);
          autoProcurement.push({
            id: genId(),
            name: `${b.name} (نقص: ${shortage} ${b.unit})`,
            supplier_name: "",
            supplier_phone: "",
            status: "needed",
            notes: `متاح بالمخزن: ${available} من ${b.qty}`,
            component_id: b.component_id,
            qty: shortage,
          });
        }
      }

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
        estimated_cost_egp: quote?.estimated_cost_egp || 0,
        assigned_to: inq.assigned_to || "السيد هاني",
        bom_items: woBom,
        qc_checklist: { ...DEFAULT_QC_CHECKLIST },
        procurement_items: autoProcurement,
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

      const shortageMsg =
        autoProcurement.length > 0
          ? ` وتم رصد ${autoProcurement.length} بنود نواقص أوتوماتيك للمشتريات.`
          : "";
      await logActivity("inquiry", inquiryId, "stage_change", `تم تعميد الطلب وتحويله إلى أمر شغل ${wo.wo_number}.${shortageMsg}`);
      await logActivity("work_order", wo.id, "stage_change", `تم فتح أمر شغل ${wo.wo_number} من الطلب ${inq.code}.${shortageMsg}`);
      return wo;
    },
    [mode, state.inquiries, state.quotations, state.workOrders, state.components, logActivity],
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

  const issueBomItemFromStock = useCallback(
    async (workOrderId: string, bomItemId: string) => {
      const wo = state.workOrders.find((w) => w.id === workOrderId);
      const bomItem = wo?.bom_items?.find((b) => b.id === bomItemId);
      if (!wo || !bomItem) return { ok: false, message: "البند غير موجود." };
      if (!bomItem.component_id) {
        return { ok: false, message: "هذا البند غير مربوط بكتالوج المخزن." };
      }
      const comp = state.components.find((c) => c.id === bomItem.component_id);
      if (!comp) return { ok: false, message: "المكون غير موجود بالمخزن." };

      const alreadyIssued = Number(bomItem.issued_qty ?? 0);
      const needed = Math.max(0, Number(bomItem.qty) - alreadyIssued);
      if (needed <= 0) return { ok: true, message: "تم صرف الكمية بالكامل مسبقاً." };

      const issueQty = Math.min(needed, Number(comp.stock_qty || 0));
      if (issueQty <= 0) {
        return { ok: false, message: "الرصيد صفر في المخزن — اعمل أمر شراء أولاً." };
      }

      await adjustComponentStock(
        comp.id,
        "out",
        issueQty,
        bomItem.unit_cost_egp || comp.typical_price_egp,
        `صرف لأمر شغل ${wo.wo_number}`,
        wo.id,
      );

      const updatedBom = (wo.bom_items ?? []).map((b) =>
        b.id === bomItemId ? { ...b, issued_qty: alreadyIssued + issueQty } : b,
      );
      await updateWorkOrder(wo.id, { bom_items: updatedBom });

      const cost = issueQty * (bomItem.unit_cost_egp || comp.typical_price_egp);
      if (cost > 0) {
        await addExpense({
          work_order_id: wo.id,
          category: "components",
          supplier_name: "المخزن الداخلي",
          description: `صرف مخزن: ${bomItem.name} (×${issueQty})`,
          amount_egp: cost,
          spent_at: todayIso(),
        });
      }

      await logActivity(
        "work_order",
        wo.id,
        "stock",
        `تم صرف ${issueQty} ${bomItem.unit} من (${bomItem.name}) من المخزن.`,
      );
      return {
        ok: true,
        message: `تم صرف ${issueQty} ${bomItem.unit} من المخزن وتسجيل تكلفتها على اللوحة.`,
      };
    },
    [state.workOrders, state.components, adjustComponentStock, updateWorkOrder, addExpense, logActivity],
  );

  // ---------- Purchase Orders ----------
  const addPurchaseOrder = useCallback(
    async (input: Omit<PurchaseOrder, "id" | "po_number" | "created_at" | "updated_at">) => {
      const now = new Date().toISOString();
      const po: PurchaseOrder = {
        ...input,
        id: genId(),
        po_number: nextCode("SH-PO", state.purchaseOrders.map((p) => p.po_number)),
        created_at: now,
        updated_at: now,
      };
      setState((prev) => ({ ...prev, purchaseOrders: [po, ...prev.purchaseOrders] }));
      if (mode === "supabase" && supabase) {
        await supabase.from("purchase_orders").insert(po);
      }
      if (po.work_order_id) {
        await logActivity(
          "work_order",
          po.work_order_id,
          "po",
          `تم إنشاء أمر شراء ${po.po_number} لدى ${po.supplier_name}.`,
        );
      }
      return po;
    },
    [mode, state.purchaseOrders, logActivity],
  );

  const updatePurchaseOrder = useCallback(
    async (id: string, patch: Partial<PurchaseOrder>) => {
      const fullPatch = { ...patch, updated_at: new Date().toISOString() };
      setState((prev) => ({
        ...prev,
        purchaseOrders: prev.purchaseOrders.map((p) =>
          p.id === id ? { ...p, ...fullPatch } : p,
        ),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("purchase_orders").update(fullPatch).eq("id", id);
      }
    },
    [mode],
  );

  const receivePurchaseOrder = useCallback(
    async (poId: string, recordJobExpense: boolean) => {
      const po = state.purchaseOrders.find((p) => p.id === poId);
      if (!po || po.status === "received") return;
      const receivedAt = todayIso();

      await updatePurchaseOrder(po.id, { status: "received", received_at: receivedAt });

      // Update warehouse stock for linked catalog items
      for (const item of po.items ?? []) {
        if (item.component_id && item.qty > 0) {
          await adjustComponentStock(
            item.component_id,
            "in",
            item.qty,
            item.unit_price_egp,
            `توريد من أمر شراء ${po.po_number} — ${po.supplier_name}`,
            po.work_order_id,
            po.id,
          );
        }
      }

      // Sync linked work order procurement items + optionally log job expense
      if (po.work_order_id) {
        const wo = state.workOrders.find((w) => w.id === po.work_order_id);
        if (wo) {
          const itemCompIds = new Set(
            (po.items ?? []).map((i) => i.component_id).filter(Boolean),
          );
          const itemNames = (po.items ?? []).map((i) => i.name.toLowerCase());
          const updatedProc = (wo.procurement_items ?? []).map((p) => {
            if (
              (p.component_id && itemCompIds.has(p.component_id)) ||
              itemNames.some((n) => p.name.toLowerCase().includes(n))
            ) {
              return { ...p, status: "received" as const };
            }
            return p;
          });
          await updateWorkOrder(wo.id, { procurement_items: updatedProc });
        }

        if (recordJobExpense && po.total_egp > 0) {
          await addExpense({
            work_order_id: po.work_order_id,
            category: "components",
            supplier_name: po.supplier_name,
            description: `توريد أمر شراء ${po.po_number}`,
            amount_egp: po.total_egp,
            spent_at: receivedAt,
          });
        }

        await logActivity(
          "work_order",
          po.work_order_id,
          "po",
          `تم استلام أمر الشراء ${po.po_number} وتحديث المخزن.`,
        );
      }
    },
    [state.purchaseOrders, state.workOrders, updatePurchaseOrder, adjustComponentStock, updateWorkOrder, addExpense, logActivity],
  );

  const markPoPayment = useCallback(
    async (poId: string, addAmountEgp: number) => {
      const po = state.purchaseOrders.find((p) => p.id === poId);
      if (!po || addAmountEgp <= 0) return;
      const nextPaid = Math.min(po.total_egp, Number(po.paid_egp || 0) + addAmountEgp);
      await updatePurchaseOrder(poId, { paid_egp: nextPaid });
    },
    [state.purchaseOrders, updatePurchaseOrder],
  );

  const deletePurchaseOrder = useCallback(
    async (id: string) => {
      setState((prev) => ({
        ...prev,
        purchaseOrders: prev.purchaseOrders.filter((p) => p.id !== id),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("purchase_orders").delete().eq("id", id);
      }
    },
    [mode],
  );

  // ---------- Overhead Expenses ----------
  const addOverheadExpense = useCallback(
    async (input: Omit<OverheadExpense, "id" | "created_at">) => {
      const item: OverheadExpense = {
        ...input,
        id: genId(),
        created_at: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        overheadExpenses: [item, ...prev.overheadExpenses],
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("overhead_expenses").insert(item);
      }
    },
    [mode],
  );

  const deleteOverheadExpense = useCallback(
    async (id: string) => {
      setState((prev) => ({
        ...prev,
        overheadExpenses: prev.overheadExpenses.filter((o) => o.id !== id),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("overhead_expenses").delete().eq("id", id);
      }
    },
    [mode],
  );

  // ---------- Customers, Suppliers & Team ----------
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

  const addTeamMember = useCallback(
    async (input: Omit<TeamMember, "id" | "created_at">) => {
      const item: TeamMember = {
        ...input,
        id: genId(),
        created_at: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, teamMembers: [...prev.teamMembers, item] }));
      if (mode === "supabase" && supabase) {
        await supabase.from("team_members").insert(item);
      }
      return item;
    },
    [mode],
  );

  const updateTeamMember = useCallback(
    async (id: string, patch: Partial<TeamMember>) => {
      setState((prev) => ({
        ...prev,
        teamMembers: prev.teamMembers.map((m) =>
          m.id === id ? { ...m, ...patch } : m,
        ),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("team_members").update(patch).eq("id", id);
      }
    },
    [mode],
  );

  const deleteTeamMember = useCallback(
    async (id: string) => {
      setState((prev) => ({
        ...prev,
        teamMembers: prev.teamMembers.filter((m) => m.id !== id),
      }));
      if (mode === "supabase" && supabase) {
        await supabase.from("team_members").delete().eq("id", id);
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
      app: "sh-workshop-management",
      version: 2,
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
        components: Array.isArray(parsed.components) ? parsed.components : SEED_COMPONENTS,
        inquiries: parsed.inquiries,
        quotations: Array.isArray(parsed.quotations) ? parsed.quotations : [],
        workOrders: parsed.workOrders,
        payments: Array.isArray(parsed.payments) ? parsed.payments : [],
        expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
        activities: Array.isArray(parsed.activities) ? parsed.activities : [],
        purchaseOrders: Array.isArray(parsed.purchaseOrders) ? parsed.purchaseOrders : [],
        stockMovements: Array.isArray(parsed.stockMovements) ? parsed.stockMovements : [],
        overheadExpenses: Array.isArray(parsed.overheadExpenses) ? parsed.overheadExpenses : [],
        teamMembers: Array.isArray(parsed.teamMembers) ? parsed.teamMembers : SEED_TEAM_MEMBERS,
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
      components: state.components,
      inquiries: state.inquiries,
      quotations: state.quotations,
      workOrders: state.workOrders,
      payments: state.payments,
      expenses: state.expenses,
      activities: state.activities,
      purchaseOrders: state.purchaseOrders,
      stockMovements: state.stockMovements,
      overheadExpenses: state.overheadExpenses,
      teamMembers: state.teamMembers,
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
      issueBomItemFromStock,
      addComponent,
      updateComponent,
      adjustComponentStock,
      addPurchaseOrder,
      updatePurchaseOrder,
      receivePurchaseOrder,
      markPoPayment,
      deletePurchaseOrder,
      addPayment,
      deletePayment,
      addExpense,
      deleteExpense,
      addOverheadExpense,
      deleteOverheadExpense,
      addCustomer,
      updateCustomer,
      addSupplier,
      updateSupplier,
      addTeamMember,
      updateTeamMember,
      deleteTeamMember,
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
      issueBomItemFromStock,
      addComponent,
      updateComponent,
      adjustComponentStock,
      addPurchaseOrder,
      updatePurchaseOrder,
      receivePurchaseOrder,
      markPoPayment,
      deletePurchaseOrder,
      addPayment,
      deletePayment,
      addExpense,
      deleteExpense,
      addOverheadExpense,
      deleteOverheadExpense,
      addCustomer,
      updateCustomer,
      addSupplier,
      updateSupplier,
      addTeamMember,
      updateTeamMember,
      deleteTeamMember,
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
