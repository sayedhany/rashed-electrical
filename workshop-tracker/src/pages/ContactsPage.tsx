import { useMemo, useState, type FormEvent } from "react";
import {
  ClipboardPlus,
  MessageCircle,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useAppData } from "@/context/AppDataContext";
import { QuickInquiryModal } from "@/components/QuickInquiryModal";
import { buildWhatsAppUrl, formatEgp } from "@/lib/format";
import {
  OUTREACH_STATUSES,
  TEAM_ROLE_LABELS,
  type Customer,
  type TeamRole,
} from "@/types/domain";

export function ContactsPage() {
  const {
    customers,
    suppliers,
    teamMembers,
    workOrders,
    updateCustomer,
    addCustomer,
    addSupplier,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember,
  } = useAppData();
  const [tab, setTab] = useState<"customers" | "suppliers" | "team">("customers");
  const [tRole, setTRole] = useState<TeamRole>("technician");
  const [tRate, setTRate] = useState("");
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [catFilter, setCatFilter] = useState("all");

  const [prefillInq, setPrefillInq] = useState<Customer | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  const [fName, setFName] = useState("");
  const [fPhone, setFPhone] = useState("");
  const [fArea, setFArea] = useState("");
  const [fGroup, setFGroup] = useState("");
  const [fNotes, setFNotes] = useState("");

  const priorities = useMemo(
    () => Array.from(new Set(customers.map((c) => c.priority).filter(Boolean))),
    [customers],
  );
  const supplierCategories = useMemo(
    () => Array.from(new Set(suppliers.map((s) => s.category).filter(Boolean))),
    [suppliers],
  );

  const filteredCustomers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      if (priorityFilter !== "all" && c.priority !== priorityFilter) return false;
      if (statusFilter !== "all" && c.outreach_status !== statusFilter) return false;
      if (!q) return true;
      return (
        c.company_name.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.area.toLowerCase().includes(q) ||
        c.sector.toLowerCase().includes(q) ||
        c.phone_whatsapp.includes(q)
      );
    });
  }, [customers, search, priorityFilter, statusFilter]);

  const filteredSuppliers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return suppliers.filter((s) => {
      if (catFilter !== "all" && s.category !== catFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.brands_or_items.toLowerCase().includes(q) ||
        s.area.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.phone_whatsapp.includes(q)
      );
    });
  }, [suppliers, search, catFilter]);

  async function handleAddSubmit(e: FormEvent) {
    e.preventDefault();
    if (!fName.trim()) return;
    if (tab === "customers") {
      await addCustomer({
        name: fName.trim(),
        company_name: fName.trim(),
        phone_whatsapp: fPhone.trim(),
        email: "",
        area: fArea.trim(),
        sector: fGroup.trim(),
        priority: "Tier 1 - High B2B",
        decision_maker: "",
        address_note: "",
        target_products: fNotes.trim(),
        outreach_status: "لم يبدأ",
        next_followup_at: null,
        notes: "",
      });
    } else if (tab === "suppliers") {
      await addSupplier({
        name: fName.trim(),
        category: fGroup.trim() || "مكونات عامة",
        subcategory: "",
        brands_or_items: fNotes.trim(),
        area: fArea.trim(),
        phone_whatsapp: fPhone.trim(),
        email: "",
        website: "",
        address: "",
        used_for_products: "",
        notes: "",
      });
    } else {
      await addTeamMember({
        name: fName.trim(),
        role: tRole,
        phone: fPhone.trim(),
        specialty: fGroup.trim(),
        daily_rate_egp: Number(tRate || 0),
        active: true,
      });
    }
    setFName("");
    setFPhone("");
    setFArea("");
    setFGroup("");
    setFNotes("");
    setTRate("");
    setAddOpen(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F233C]">العملاء والموردين والفريق</h1>
          <p className="text-sm text-[#5A6B7D]">
            قاعدة بيانات SH: {customers.length} عميل B2B • {suppliers.length} مورد • {teamMembers.length} أعضاء فريق.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#F26522] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#D95516] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {tab === "customers" ? "إضافة عميل" : tab === "suppliers" ? "إضافة مورد" : "إضافة عضو فريق"}
        </button>
      </div>

      {/* Tabs & Filters */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3">
        <div className="flex rounded-xl border border-slate-200 bg-[#F4F6F9] p-0.5">
          <button
            type="button"
            onClick={() => {
              setTab("customers");
              setSearch("");
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              tab === "customers" ? "bg-[#0F233C] text-white" : "text-[#5A6B7D]"
            }`}
          >
            العملاء ({customers.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("suppliers");
              setSearch("");
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              tab === "suppliers" ? "bg-[#0F233C] text-white" : "text-[#5A6B7D]"
            }`}
          >
            الموردين ({suppliers.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("team");
              setSearch("");
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              tab === "team" ? "bg-[#0F233C] text-white" : "text-[#5A6B7D]"
            }`}
          >
            الفريق ({teamMembers.length})
          </button>
        </div>

        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              tab === "customers"
                ? "بحث باسم الشركة، المنطقة، القطاع، الموبايل..."
                : "بحث باسم المورد، الماركة (Schneider, ABB, LS...)، المنطقة..."
            }
            className="w-full rounded-xl border border-slate-200 bg-[#F4F6F9] py-2 pr-9 pl-3 text-xs outline-none focus:border-[#F26522] focus:bg-white"
          />
        </div>

        {tab === "team" ? (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {teamMembers.map((m) => {
            const activeJobs = workOrders.filter(
              (w) => w.stage !== "delivered" && w.assigned_to === m.name,
            ).length;
            const waUrl = buildWhatsAppUrl(
              m.phone,
              `أهلاً يا ${m.name}، بخصوص شغل الورشة اليوم.`,
            );
            return (
              <div
                key={m.id}
                className={`rounded-2xl border p-4 bg-white space-y-2 ${
                  m.active ? "border-slate-200" : "border-slate-200 opacity-60"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-[#0F233C]">
                      {TEAM_ROLE_LABELS[m.role]}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#0F233C]">{m.name}</h3>
                    {m.specialty && (
                      <p className="text-xs text-[#5A6B7D]">{m.specialty}</p>
                    )}
                  </div>
                  <div className="flex gap-1.5">
                    {waUrl && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-emerald-600 p-1.5 text-white"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                    )}
                    {m.role !== "owner" && (
                      <button
                        type="button"
                        onClick={() => void deleteTeamMember(m.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-xs">
                  <span>
                    اللوحات النشطة: <strong className="ltr-num text-[#F26522]">{activeJobs}</strong>
                  </span>
                  {m.daily_rate_egp > 0 && (
                    <span className="ltr-num text-[#5A6B7D]">
                      {formatEgp(m.daily_rate_egp)}/يوم
                    </span>
                  )}
                  {m.role !== "owner" && (
                    <button
                      type="button"
                      onClick={() => void updateTeamMember(m.id, { active: !m.active })}
                      className="text-[11px] font-bold text-[#0F233C] underline cursor-pointer"
                    >
                      {m.active ? "إيقاف مؤقت" : "تفعيل"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : tab === "customers" ? (
          <>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold"
            >
              <option value="all">كل الأولويات</option>
              {priorities.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold"
            >
              <option value="all">كل الحالات</option>
              {OUTREACH_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </>
        ) : (
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold"
          >
            <option value="all">كل التصنيفات</option>
            {supplierCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        )}
      </div>

      {tab === "team" ? (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {teamMembers.map((m) => {
            const activeJobs = workOrders.filter(
              (w) => w.stage !== "delivered" && w.assigned_to === m.name,
            ).length;
            const waUrl = buildWhatsAppUrl(
              m.phone,
              `أهلاً يا ${m.name}، بخصوص شغل الورشة اليوم.`,
            );
            return (
              <div
                key={m.id}
                className={`rounded-2xl border p-4 bg-white space-y-2 ${
                  m.active ? "border-slate-200" : "border-slate-200 opacity-60"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-[#0F233C]">
                      {TEAM_ROLE_LABELS[m.role]}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#0F233C]">{m.name}</h3>
                    {m.specialty && (
                      <p className="text-xs text-[#5A6B7D]">{m.specialty}</p>
                    )}
                  </div>
                  <div className="flex gap-1.5">
                    {waUrl && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-emerald-600 p-1.5 text-white"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                    )}
                    {m.role !== "owner" && (
                      <button
                        type="button"
                        onClick={() => void deleteTeamMember(m.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-xs">
                  <span>
                    اللوحات النشطة: <strong className="ltr-num text-[#F26522]">{activeJobs}</strong>
                  </span>
                  {m.daily_rate_egp > 0 && (
                    <span className="ltr-num text-[#5A6B7D]">
                      {formatEgp(m.daily_rate_egp)}/يوم
                    </span>
                  )}
                  {m.role !== "owner" && (
                    <button
                      type="button"
                      onClick={() => void updateTeamMember(m.id, { active: !m.active })}
                      className="text-[11px] font-bold text-[#0F233C] underline cursor-pointer"
                    >
                      {m.active ? "إيقاف مؤقت" : "تفعيل"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : tab === "customers" ? (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[820px] text-right text-xs">
            <thead className="border-b border-slate-200 bg-[#F4F6F9] text-[#5A6B7D]">
              <tr>
                <th className="px-4 py-3 font-bold">الشركة / العميل</th>
                <th className="px-4 py-3 font-bold">القطاع والمنطقة</th>
                <th className="px-4 py-3 font-bold">الأولوية</th>
                <th className="px-4 py-3 font-bold">حالة التواصل</th>
                <th className="px-4 py-3 font-bold">المنتج المستهدف</th>
                <th className="px-4 py-3 font-bold">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCustomers.map((c) => {
                const waUrl = buildWhatsAppUrl(
                  c.phone_whatsapp,
                  `السلام عليكم، معاك السيد هاني من SH للأنظمة الكهربائية والتحكم (جسر السويس). بنجمع ونورّد لوحات التوزيع والتحكم وATS وVFD بأسعار تنافسية وفئتين (اقتصادي/ممتاز). لو عندكم أي مقايسة قريبة يشرفنا نساعدكم.`,
                );
                return (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="font-bold text-[#0F233C]">{c.company_name}</div>
                      {c.phone_whatsapp && (
                        <div className="ltr-num text-[11px] text-[#5A6B7D]">
                          {c.phone_whatsapp}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-700">{c.sector}</div>
                      <div className="text-[11px] text-[#5A6B7D]">{c.area}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-[#0F233C]">
                        {c.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={c.outreach_status}
                        onChange={(e) =>
                          void updateCustomer(c.id, { outreach_status: e.target.value })
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold"
                      >
                        {OUTREACH_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 max-w-[200px] text-[11px] text-slate-700">
                      {c.target_products || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPrefillInq(c)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0F233C] px-2 py-1.5 text-[10px] font-bold text-white hover:bg-[#193456] cursor-pointer"
                          title="فتح طلب عرض سعر"
                        >
                          <ClipboardPlus className="h-3.5 w-3.5" />
                          طلب سعر
                        </button>
                        {waUrl && (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg bg-emerald-600 p-1.5 text-white hover:bg-emerald-700"
                            title="تواصل واتساب"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filteredSuppliers.map((s) => {
            const waUrl = buildWhatsAppUrl(
              s.phone_whatsapp,
              `السلام عليكم، تحياتي لشركة ${s.name}. معاك السيد هاني — ورشة SH للأنظمة الكهربائية والتحكم (جسر السويس). ممكن استعلام عن توفر وأسعار لبعض المكونات؟`,
            );
            return (
              <div
                key={s.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-[#0F233C]">
                        {s.category}
                      </span>
                      <h3 className="mt-1.5 text-sm font-bold text-[#0F233C]">
                        {s.name}
                      </h3>
                    </div>
                    {waUrl && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 rounded-xl bg-emerald-600 p-2 text-white hover:bg-emerald-700"
                        title="واتساب المورد"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-slate-700">{s.brands_or_items}</p>
                  <div className="mt-2 space-y-1 text-[11px] text-[#5A6B7D]">
                    {s.area && <div>المنطقة: {s.area}</div>}
                    {s.phone_whatsapp && (
                      <div className="ltr-num text-right">{s.phone_whatsapp}</div>
                    )}
                    {s.notes && <div className="text-slate-600">{s.notes}</div>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F233C]/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-bold text-[#0F233C]">
                {tab === "customers" ? "إضافة عميل جديد" : tab === "suppliers" ? "إضافة مورد جديد" : "إضافة عضو فريق / فني"}
              </h2>
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                className="rounded-lg p-1 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="space-y-3 p-5">
              <input
                required
                placeholder={tab === "customers" ? "اسم الشركة / العميل" : tab === "suppliers" ? "اسم المورد / الموزع" : "اسم الفني / المهندس"}
                value={fName}
                onChange={(e) => setFName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                dir="ltr"
                placeholder="رقم التليفون / الواتساب"
                value={fPhone}
                onChange={(e) => setFPhone(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-left text-sm"
              />
              {tab === "team" ? (
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={tRole}
                    onChange={(e) => setTRole(e.target.value as TeamRole)}
                    className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs"
                  >
                    {Object.entries(TEAM_ROLE_LABELS).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min="0"
                    dir="ltr"
                    placeholder="اليومية ج.م"
                    value={tRate}
                    onChange={(e) => setTRate(e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-left text-xs ltr-num"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <input
                    placeholder="المنطقة"
                    value={fArea}
                    onChange={(e) => setFArea(e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder={tab === "customers" ? "القطاع" : "التصنيف"}
                    value={fGroup}
                    onChange={(e) => setFGroup(e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              )}
              <input
                placeholder={
                  tab === "customers"
                    ? "المنتج المستهدف"
                    : tab === "suppliers"
                      ? "الماركات أو الأصناف"
                      : "التخصص (تجميع، كنترول، فحص، نحاس...)"
                }
                value={tab === "team" ? fGroup : fNotes}
                onChange={(e) =>
                  tab === "team" ? setFGroup(e.target.value) : setFNotes(e.target.value)
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddOpen(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#F26522] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  حفظ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <QuickInquiryModal
        key={prefillInq?.id ?? "none"}
        open={Boolean(prefillInq)}
        onClose={() => setPrefillInq(null)}
        prefill={
          prefillInq
            ? {
                customer_id: prefillInq.id,
                customer_name: prefillInq.name || prefillInq.company_name,
                company_name: prefillInq.company_name,
                phone_whatsapp: prefillInq.phone_whatsapp,
                area: prefillInq.area,
                notes: prefillInq.target_products,
              }
            : undefined
        }
      />
    </div>
  );
}
