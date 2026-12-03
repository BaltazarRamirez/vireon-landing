import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  FileCheck2,
  FileWarning,
  Plus,
  RotateCcw,
  Search,
  UserX,
  LayoutDashboard,
  Settings,
  Stethoscope,
  UserCog,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import logo from "./logo.png";

/**
 * Demo interactiva de Vida Plena (gestión clínica). Replica la interfaz real
 * (~/Desktop/Trabajos/vida-plena): tema claro, celeste como color primario,
 * tarjetas redondeadas. Pacientes, profesionales, turnos y autorizaciones son
 * de ejemplo. Diseño fijo de 1280×800: se muestra dentro de ScaledFrame.
 */

const cn = (...classes) => classes.filter(Boolean).join(" ");

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { label: "Pacientes", icon: Users },
  { id: "agenda", label: "Agenda", icon: CalendarDays },
  { label: "Sesiones", icon: ClipboardList },
  { label: "Profesionales", icon: Stethoscope },
  { label: "Obras Sociales", icon: Building2 },
  { id: "autorizaciones", label: "Autorizaciones", icon: FileCheck2 },
  { label: "Pagos", icon: Wallet },
  { label: "Reportes", icon: BarChart3 },
  { label: "Usuarios", icon: UserCog },
  { label: "Configuración", icon: Settings },
];

const PROFESSIONALS = [
  { name: "Lic. Paula Díaz", role: "Kinesiología" },
  { name: "Lic. Martín Sosa", role: "Traumatología" },
  { name: "Dra. Laura Ibáñez", role: "Neurología" },
];

const HOURS = ["08:00", "09:00", "10:00", "11:00", "12:00", "15:00", "16:00", "17:00"];

const INITIAL_APPOINTMENTS = [
  { id: "a1", time: "08:00", patient: "Rosa Medina", area: "Kinesiología", pro: 0, insurance: "PAMI", status: "attended" },
  { id: "a2", time: "09:00", patient: "Julián Torres", area: "Traumatología", pro: 1, insurance: "OSDE", status: "attended" },
  { id: "a3", time: "10:00", patient: "Elena Ruiz", area: "Neurología", pro: 2, insurance: "Subsidio de Salud", status: "present" },
  { id: "a4", time: "10:00", patient: "Carlos Benítez", area: "Kinesiología", pro: 0, insurance: "PAMI", status: "confirmed" },
  { id: "a5", time: "11:00", patient: "Ana Paz", area: "Fonoaudiología", pro: 2, insurance: "Swiss Medical", status: "confirmed" },
  { id: "a6", time: "09:00", patient: "Hugo Ferreyra", area: "Kinesiología", pro: 0, insurance: "IOSFA", status: "absent" },
  { id: "a7", time: "15:00", patient: "Diego Luna", area: "Traumatología", pro: 1, insurance: "OSDE", status: "pending" },
  { id: "a8", time: "16:00", patient: "Marta Gómez", area: "Kinesiología", pro: 0, insurance: "Subsidio de Salud", status: "confirmed" },
  { id: "a9", time: "11:00", patient: "Pablo Correa", area: "Traumatología", pro: 1, insurance: "PAMI", status: "confirmed" },
  { id: "a10", time: "16:00", patient: "Lucía Herrera", area: "Neurología", pro: 2, insurance: "OSDE", status: "pending" },
  { id: "a11", time: "08:00", patient: "Sergio Vera", area: "Neurología", pro: 2, insurance: "PAMI", status: "attended" },
];

const INITIAL_AUTHS = [
  { id: "z1", patient: "Elena Ruiz", insurance: "Subsidio de Salud", affiliate: "20-31455872-0", number: "AUT-58231", from: "01/11", to: "04/12", used: 8, total: 10, kind: "Pack de sesiones", status: "expiring" },
  { id: "z2", patient: "Carlos Benítez", insurance: "PAMI", affiliate: "150418877302", number: "OME-99102", from: "01/10", to: "30/11", used: 10, total: 10, kind: "Orden médica", status: "expired" },
  { id: "z3", patient: "Ana Paz", insurance: "Swiss Medical", affiliate: "80022314/01", number: "SW-44810", from: "15/11", to: "26/12", used: 3, total: 12, kind: "Pack de sesiones", status: "active" },
  { id: "z4", patient: "Diego Luna", insurance: "OSDE", affiliate: "61 203 882 9 01", number: "—", from: "—", to: "—", used: 0, total: 10, kind: "Pack de sesiones", status: "pending" },
  { id: "z5", patient: "Rosa Medina", insurance: "PAMI", affiliate: "150399120548", number: "OME-98877", from: "20/11", to: "12/01", used: 5, total: 15, kind: "Orden médica", status: "active" },
  { id: "z6", patient: "Lucía Herrera", insurance: "OSDE", affiliate: "61 118 024 3 02", number: "OS-30571", from: "01/12", to: "31/12", used: 1, total: 8, kind: "Módulo neuro mensual", status: "active" },
  { id: "z7", patient: "Hugo Ferreyra", insurance: "IOSFA", affiliate: "4402987", number: "IOS-1204", from: "10/11", to: "10/12", used: 9, total: 10, kind: "Pack de sesiones", status: "expiring" },
];

const APPOINTMENT_STATUS = {
  pending: { label: "Pendiente", className: "bg-slate-50 text-slate-600 ring-slate-200", block: "border-slate-200 bg-slate-50" },
  confirmed: { label: "Confirmado", className: "bg-sky-50 text-sky-700 ring-sky-200", block: "border-sky-200 bg-sky-50" },
  present: { label: "Presente", className: "bg-amber-50 text-amber-800 ring-amber-200", block: "border-amber-200 bg-amber-50" },
  attended: { label: "Atendido", className: "bg-emerald-50 text-emerald-700 ring-emerald-200", block: "border-emerald-200 bg-emerald-50" },
  absent: { label: "Ausente", className: "bg-red-50 text-red-700 ring-red-200", block: "border-red-200 bg-red-50" },
};

// Próximo paso de cada turno al tocarlo en la agenda.
const NEXT_STATUS = { pending: "confirmed", confirmed: "present", present: "attended" };

const AUTH_STATUS = {
  active: { label: "Vigente", className: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  expiring: { label: "Por vencer", className: "bg-amber-50 text-amber-800 ring-amber-200" },
  expired: { label: "Vencida", className: "bg-red-50 text-red-700 ring-red-200" },
  pending: { label: "En trámite", className: "bg-blue-50 text-blue-700 ring-blue-200" },
};

const SESSIONS_BY_MONTH = [
  { label: "Jul", value: 412 },
  { label: "Ago", value: 468 },
  { label: "Sep", value: 455 },
  { label: "Oct", value: 521 },
  { label: "Nov", value: 548 },
  { label: "Dic", value: 96 },
];

function Pill({ className, children }) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset", className)}>{children}</span>;
}

function Card({ children, className }) {
  return <div className={cn("rounded-2xl border border-[#e4ebf2] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_1px_3px_rgba(15,23,42,0.06)]", className)}>{children}</div>;
}

function PageTitle({ title, subtitle }) {
  return (
    <div className="mb-5">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
      <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}

function Sidebar({ screen, onNavigate, alerts }) {
  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-[#e4ebf2] bg-white">
      <div className="flex justify-center border-b border-[#e4ebf2] px-3 py-3">
        <img src={logo} alt="Vida Plena" className="h-16 w-auto" />
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Menú de la demo">
        {NAV.map((item) => {
          const active = item.id === screen;
          const enabled = Boolean(item.id);
          return (
            <button
              key={item.label}
              type="button"
              disabled={!enabled}
              onClick={() => enabled && onNavigate(item.id)}
              title={enabled ? undefined : "Disponible en el sistema completo"}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition",
                active ? "bg-sky-100 text-sky-700" : enabled ? "text-slate-600 hover:bg-slate-50" : "cursor-default text-slate-300",
              )}
            >
              <item.icon className="size-4 shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.id === "autorizaciones" && alerts > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1.5 text-[11px] font-bold text-white">{alerts}</span>
              )}
            </button>
          );
        })}
      </nav>
      <div className="border-t border-[#e4ebf2] px-4 py-4">
        <p className="text-[11px] leading-relaxed text-slate-500">Instituto de Rehabilitación Integral</p>
      </div>
    </aside>
  );
}

function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#e4ebf2] bg-white px-7">
      <p className="text-sm text-slate-500">
        Martes 2 de diciembre · <span className="font-medium text-slate-700">Instituto de Rehabilitación Integral</span>
      </p>
      <div className="flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-full bg-sky-500 text-xs font-semibold text-white">AD</span>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-slate-800">Administración</p>
          <p className="text-xs text-slate-500">Recepción</p>
        </div>
      </div>
    </header>
  );
}

/* -------------------------------- Dashboard ------------------------------- */

function DashboardScreen({ appointments, auths, onNavigate }) {
  const attended = appointments.filter((a) => a.status === "attended").length;
  const alerts = auths.filter((a) => a.status === "expiring" || a.status === "expired").length;
  const max = Math.max(...SESSIONS_BY_MONTH.map((m) => m.value));
  const kpis = [
    { title: "Pacientes activos", value: "186", subtitle: "en tratamiento", icon: Users, tone: "bg-sky-100 text-sky-600" },
    { title: "Turnos de hoy", value: String(appointments.length), subtitle: `${attended} atendidos`, icon: CalendarDays, tone: "bg-violet-100 text-violet-600" },
    { title: "Sesiones del mes", value: "96", subtitle: `${attended} hoy`, icon: ClipboardList, tone: "bg-emerald-100 text-emerald-600" },
    { title: "Alertas operativas", value: String(alerts), subtitle: "autorizaciones / órdenes", icon: AlertTriangle, tone: "bg-amber-100 text-amber-600" },
  ];

  return (
    <>
      <PageTitle title="Dashboard" subtitle="Lo que pasa hoy en el instituto: turnos, sesiones y autorizaciones." />
      <div className="grid grid-cols-4 gap-3">
        {kpis.map((card) => (
          <Card key={card.title} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-500">{card.title}</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{card.value}</p>
                <p className="mt-1 text-xs text-slate-500">{card.subtitle}</p>
              </div>
              <div className={cn("flex size-11 items-center justify-center rounded-xl", card.tone)}>
                <card.icon className="size-5" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-4 gap-3">
        {[
          { label: "Nuevos este mes", value: 9, icon: UserPlus },
          { label: "Profesionales", value: 12, icon: Stethoscope },
          { label: "Obras sociales", value: 14, icon: Building2 },
          { label: "Áreas", value: 5, icon: ClipboardList },
        ].map((item) => (
          <Card key={item.label} className="flex items-center gap-3 px-4 py-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <item.icon className="size-4" />
            </div>
            <div>
              <p className="text-xs text-slate-500">{item.label}</p>
              <p className="text-lg font-semibold text-slate-900">{item.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-[1.15fr_1fr] gap-4">
        <Card>
          <div className="flex items-center justify-between border-b border-[#e4ebf2] px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Agenda de hoy</h3>
              <p className="mt-0.5 text-xs text-slate-500">{appointments.length} turnos programados</p>
            </div>
            <button type="button" onClick={() => onNavigate("agenda")} className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:underline">
              Ver agenda <ArrowRight className="size-3.5" />
            </button>
          </div>
          <ul className="divide-y divide-[#e4ebf2]">
            {[...appointments].sort((x, y) => x.time.localeCompare(y.time)).slice(0, 6).map((apt) => (
              <li key={apt.id} className="flex items-center gap-3 px-5 py-2.5">
                <div className="flex w-14 flex-col items-center rounded-xl bg-sky-50 px-2 py-1.5">
                  <Clock3 className="mb-0.5 size-3.5 text-sky-700" />
                  <span className="text-xs font-semibold text-sky-700">{apt.time}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">{apt.patient}</p>
                  <p className="text-xs text-slate-500">
                    {apt.area} · {PROFESSIONALS[apt.pro].name}
                  </p>
                </div>
                <Pill className={APPOINTMENT_STATUS[apt.status].className}>{APPOINTMENT_STATUS[apt.status].label}</Pill>
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="text-sm font-semibold text-slate-900">Sesiones por mes</h3>
            <div className="mt-4 flex h-32 items-end gap-3">
              {SESSIONS_BY_MONTH.map((month) => (
                <div key={month.label} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className={cn("w-full rounded-t-lg", month.label === "Dic" ? "bg-sky-200" : "bg-sky-500")} style={{ height: `${(month.value / max) * 100}px` }} />
                  <span className="text-[11px] text-slate-500">{month.label}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="border-amber-200 bg-amber-50/60 p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-amber-900">{alerts} autorizaciones necesitan atención</p>
                <p className="mt-1 text-xs text-amber-800">Vencidas o por vencer esta semana. Se avisan antes de que el paciente llegue al turno.</p>
                <button type="button" onClick={() => onNavigate("autorizaciones")} className="mt-3 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 ring-1 ring-amber-200 hover:bg-amber-100">
                  Revisar autorizaciones
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

/* --------------------------------- Agenda --------------------------------- */

const selectClass = "rounded-xl border border-[#e4ebf2] bg-white px-3 py-2 text-sm text-slate-700";

function AgendaScreen({ appointments, onStatus, onCreate }) {
  const [pro, setPro] = useState("all");
  const [area, setArea] = useState("all");
  const [status, setStatus] = useState("all");
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ patient: "", pro: 0, time: "12:00" });

  const visible = appointments.filter((a) => (pro === "all" || a.pro === Number(pro)) && (area === "all" || (area === "neuro" ? a.pro === 2 : a.pro !== 2)) && (status === "all" || a.status === status));
  const columns = PROFESSIONALS.map((p, index) => ({ ...p, index })).filter((p) => pro === "all" || p.index === Number(pro));
  const stats = [
    { label: "Turnos de hoy", value: appointments.length, icon: CalendarDays, tone: "bg-sky-100 text-sky-600" },
    { label: "Atendidos", value: appointments.filter((a) => a.status === "attended").length, icon: CheckCircle2, tone: "bg-emerald-100 text-emerald-600" },
    { label: "Ausencias", value: appointments.filter((a) => a.status === "absent").length, icon: UserX, tone: "bg-red-100 text-red-600" },
    { label: "Reprogramados", value: 1, icon: RotateCcw, tone: "bg-violet-100 text-violet-600" },
  ];

  const create = () => {
    if (!form.patient.trim()) return;
    onCreate({ ...form, patient: form.patient.trim() });
    setForm({ patient: "", pro: 0, time: "12:00" });
    setCreating(false);
  };

  return (
    <>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Agenda</h1>
          <p className="mt-1 text-sm text-slate-500">Una columna por profesional. Tocá un turno para avanzarlo: confirmado → presente → atendido.</p>
        </div>
        <button type="button" onClick={() => setCreating((v) => !v)} className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-600">
          <Plus className="size-4" /> Nuevo turno
        </button>
      </div>

      {creating && (
        <Card className="mb-4 flex items-end gap-3 p-4">
          <label className="flex-1 text-xs font-medium text-slate-500">
            Paciente
            <input autoFocus value={form.patient} onChange={(e) => setForm((f) => ({ ...f, patient: e.target.value }))} placeholder="Nombre y apellido" className={cn(selectClass, "mt-1 w-full")} />
          </label>
          <label className="text-xs font-medium text-slate-500">
            Profesional
            <select value={form.pro} onChange={(e) => setForm((f) => ({ ...f, pro: Number(e.target.value) }))} className={cn(selectClass, "mt-1 block")}>
              {PROFESSIONALS.map((p, i) => (
                <option key={p.name} value={i}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-medium text-slate-500">
            Hora
            <select value={form.time} onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))} className={cn(selectClass, "mt-1 block")}>
              {HOURS.map((h) => (
                <option key={h}>{h}</option>
              ))}
            </select>
          </label>
          <button type="button" onClick={create} disabled={!form.patient.trim()} className="rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40">
            Guardar turno
          </button>
        </Card>
      )}

      <div className="mb-4 grid grid-cols-4 gap-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="flex items-center gap-3 px-4 py-3">
            <div className={cn("flex size-10 items-center justify-center rounded-xl", stat.tone)}>
              <stat.icon className="size-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">{stat.label}</p>
              <p className="text-xl font-semibold text-slate-900">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mb-4 flex items-center gap-3 p-3">
        <span className="rounded-xl border border-[#e4ebf2] px-3 py-2 text-sm text-slate-700">02/12/2026</span>
        <select value={pro} onChange={(e) => setPro(e.target.value)} className={selectClass}>
          <option value="all">Todos los profesionales</option>
          {PROFESSIONALS.map((p, i) => (
            <option key={p.name} value={i}>
              {p.role} · {p.name}
            </option>
          ))}
        </select>
        <select value={area} onChange={(e) => setArea(e.target.value)} className={selectClass}>
          <option value="all">Especialidad</option>
          <option value="kine">Kinesiología</option>
          <option value="neuro">Neurología</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={selectClass}>
          <option value="all">Estado</option>
          {Object.entries(APPOINTMENT_STATUS).map(([id, meta]) => (
            <option key={id} value={id}>
              {meta.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => {
            setPro("all");
            setArea("all");
            setStatus("all");
          }}
          className="ml-auto rounded-xl px-3 py-2 text-xs font-medium text-slate-500 hover:bg-slate-50"
        >
          Limpiar filtros
        </button>
      </Card>

      <Card className="overflow-hidden">
        <div className="grid border-b border-[#e4ebf2] bg-slate-50/80" style={{ gridTemplateColumns: `64px repeat(${columns.length}, minmax(0, 1fr))` }}>
          <span />
          {columns.map((p) => (
            <div key={p.name} className="border-l border-[#e4ebf2] px-3 py-2.5">
              <p className="text-sm font-semibold text-slate-900">{p.name}</p>
              <p className="text-xs text-slate-500">{p.role}</p>
            </div>
          ))}
        </div>
        {HOURS.map((hour) => (
          <div key={hour} className="grid border-b border-[#eef2f6] last:border-0" style={{ gridTemplateColumns: `64px repeat(${columns.length}, minmax(0, 1fr))` }}>
            <span className="px-3 py-2 text-xs font-semibold text-slate-400 tabular-nums">{hour}</span>
            {columns.map((p) => {
              const items = visible.filter((a) => a.pro === p.index && a.time === hour);
              return (
                <div key={p.name} className="min-h-[46px] space-y-1 border-l border-[#eef2f6] p-1">
                  {items.map((apt) => {
                    const meta = APPOINTMENT_STATUS[apt.status];
                    const next = NEXT_STATUS[apt.status];
                    return (
                      <div key={apt.id} className={cn("flex items-center gap-2 rounded-lg border px-2.5 py-1.5", meta.block)}>
                        <button type="button" disabled={!next} onClick={() => next && onStatus(apt.id, next)} className="min-w-0 flex-1 text-left" title={next ? `Pasar a ${APPOINTMENT_STATUS[next].label}` : undefined}>
                          <p className="truncate text-xs font-semibold text-slate-900">{apt.patient}</p>
                          <p className="truncate text-[11px] text-slate-500">
                            {apt.insurance} · {meta.label}
                          </p>
                        </button>
                        {apt.status === "attended" ? (
                          <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
                        ) : apt.status !== "absent" ? (
                          <button type="button" onClick={() => onStatus(apt.id, "absent")} className="shrink-0 rounded-md p-1 text-slate-300 hover:bg-white hover:text-red-500" title="Marcar ausente">
                            <UserX className="size-3.5" />
                          </button>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        ))}
      </Card>
    </>
  );
}

/* ----------------------------- Autorizaciones ----------------------------- */

function Field({ label, value }) {
  return (
    <div>
      <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-slate-800">{value}</p>
    </div>
  );
}

function AuthorizationsScreen({ auths, onRenew }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [insurance, setInsurance] = useState("all");
  const [selectedId, setSelectedId] = useState("z1");

  const visible = auths.filter(
    (a) =>
      (filter === "all" || a.status === filter) &&
      (insurance === "all" || a.insurance === insurance) &&
      `${a.patient} ${a.insurance} ${a.number}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const selected = auths.find((a) => a.id === selectedId);
  const kpis = [
    { id: "active", title: "Activas", icon: CheckCircle2, tone: "bg-emerald-50 text-emerald-600" },
    { id: "expiring", title: "Por vencer", icon: Clock3, tone: "bg-amber-50 text-amber-600" },
    { id: "expired", title: "Vencidas", icon: FileWarning, tone: "bg-red-50 text-red-600" },
    { id: "pending", title: "En trámite", icon: FileCheck2, tone: "bg-blue-50 text-blue-600" },
  ];

  return (
    <>
      <PageTitle title="Autorizaciones" subtitle="Órdenes de obras sociales: sesiones usadas, vigencia y trámites de renovación." />
      <div className="mb-4 grid grid-cols-4 gap-3">
        {kpis.map((kpi) => (
          <button key={kpi.id} type="button" onClick={() => setFilter((f) => (f === kpi.id ? "all" : kpi.id))} className="text-left">
            <Card className={cn("flex items-center gap-3 px-4 py-3 transition", filter === kpi.id && "ring-2 ring-sky-400")}>
              <div className={cn("flex size-10 items-center justify-center rounded-xl", kpi.tone)}>
                <kpi.icon className="size-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">{kpi.title}</p>
                <p className="text-xl font-semibold text-slate-900">{auths.filter((a) => a.status === kpi.id).length}</p>
              </div>
            </Card>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[1fr_300px] gap-4">
        <div>
          <Card className="mb-3 flex items-center gap-3 p-3">
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar paciente, OS o número..." className={cn(selectClass, "w-full pl-9")} />
            </div>
            <select value={insurance} onChange={(e) => setInsurance(e.target.value)} className={selectClass}>
              <option value="all">Obra social</option>
              {[...new Set(auths.map((a) => a.insurance))].map((os) => (
                <option key={os}>{os}</option>
              ))}
            </select>
          </Card>
          <Card className="overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50/90 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                <tr>
                  {["Paciente", "Obra social", "Vigencia", "Cupo", "Estado"].map((head) => (
                    <th key={head} className="px-4 py-3 text-left">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4ebf2]">
                {visible.map((auth) => {
                  const pct = Math.round((auth.used / auth.total) * 100);
                  return (
                    <tr key={auth.id} onClick={() => setSelectedId(auth.id)} className={cn("cursor-pointer transition", auth.id === selectedId ? "bg-sky-50/70" : "hover:bg-slate-50")}>
                      <td className="px-4 py-3 font-medium whitespace-nowrap text-slate-900">{auth.patient}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-slate-600">{auth.insurance}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-slate-600 tabular-nums">{auth.from === "—" ? "—" : `${auth.from} → ${auth.to}`}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-20 rounded-full bg-slate-100">
                            <div className={cn("h-1.5 rounded-full", pct >= 90 ? "bg-red-400" : pct >= 70 ? "bg-amber-400" : "bg-sky-400")} style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-xs text-slate-500 tabular-nums">
                            {auth.used}/{auth.total}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Pill className={AUTH_STATUS[auth.status].className}>{AUTH_STATUS[auth.status].label}</Pill>
                      </td>
                    </tr>
                  );
                })}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-sm text-slate-400">
                      No hay autorizaciones con esos filtros.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </Card>
        </div>

        {selected && (
          <Card className="self-start p-5">
            <p className="text-xs font-medium text-slate-400">Autorización</p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900">{selected.patient}</h2>
            <div className="mt-2">
              <Pill className={AUTH_STATUS[selected.status].className}>{AUTH_STATUS[selected.status].label}</Pill>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <Field label="Tipo" value={selected.kind} />
              <Field label="Obra social" value={selected.insurance} />
              <Field label="N.º de afiliado" value={selected.affiliate} />
              <Field label="N.º de autorización" value={selected.number} />
              <Field label="Vigencia" value={selected.from === "—" ? "—" : `${selected.from} al ${selected.to}`} />
              <Field label="Sesiones" value={`${selected.used} de ${selected.total}`} />
            </div>
            {(selected.status === "expiring" || selected.status === "expired") && (
              <button type="button" onClick={() => onRenew(selected.id)} className="mt-5 w-full rounded-xl bg-sky-500 py-2.5 text-sm font-semibold text-white hover:bg-sky-600">
                Pedir renovación
              </button>
            )}
            {selected.status === "pending" && <p className="mt-5 rounded-xl bg-blue-50 px-3 py-2 text-xs text-blue-700">Renovación pedida. Queda en trámite hasta que la obra social la apruebe.</p>}
          </Card>
        )}
      </div>
    </>
  );
}

/* ---------------------------------- Demo ---------------------------------- */

function VidaPlenaDemo() {
  const [screen, setScreen] = useState("dashboard");
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [auths, setAuths] = useState(INITIAL_AUTHS);

  const setStatus = (id, status) => setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  const renew = (id) => setAuths((prev) => prev.map((a) => (a.id === id ? { ...a, status: "pending" } : a)));
  const create = ({ patient, pro, time }) =>
    setAppointments((prev) => [...prev, { id: `n${prev.length + 1}`, time, patient, pro, area: PROFESSIONALS[pro].role, insurance: "Particular", status: "confirmed" }]);
  const alerts = auths.filter((a) => a.status === "expiring" || a.status === "expired").length;

  return (
    <div className="flex h-[800px] w-[1280px] overflow-hidden bg-[#f5f8fb] text-left text-slate-900 antialiased">
      <Sidebar screen={screen} onNavigate={setScreen} alerts={alerts} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto px-7 py-6">
          {screen === "dashboard" && <DashboardScreen appointments={appointments} auths={auths} onNavigate={setScreen} />}
          {screen === "agenda" && <AgendaScreen appointments={appointments} onStatus={setStatus} onCreate={create} />}
          {screen === "autorizaciones" && <AuthorizationsScreen auths={auths} onRenew={renew} />}
        </main>
      </div>
    </div>
  );
}

export default VidaPlenaDemo;
