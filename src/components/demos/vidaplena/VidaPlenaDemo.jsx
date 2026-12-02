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

const PROFESSIONALS = ["Lic. Paula Díaz", "Lic. Martín Sosa", "Dra. Laura Ibáñez"];

const INITIAL_APPOINTMENTS = [
  { id: "a1", time: "08:30", patient: "Rosa Medina", area: "Kinesiología", pro: 0, insurance: "PAMI", status: "attended" },
  { id: "a2", time: "09:15", patient: "Julián Torres", area: "Traumatología", pro: 1, insurance: "OSDE", status: "attended" },
  { id: "a3", time: "10:00", patient: "Elena Ruiz", area: "Neurología", pro: 2, insurance: "Subsidio de Salud", status: "waiting" },
  { id: "a4", time: "10:45", patient: "Carlos Benítez", area: "Kinesiología", pro: 0, insurance: "PAMI", status: "scheduled" },
  { id: "a5", time: "11:30", patient: "Ana Paz", area: "Fonoaudiología", pro: 2, insurance: "Swiss Medical", status: "scheduled" },
  { id: "a6", time: "15:00", patient: "Diego Luna", area: "Traumatología", pro: 1, insurance: "OSDE", status: "scheduled" },
  { id: "a7", time: "16:00", patient: "Marta Gómez", area: "Kinesiología", pro: 0, insurance: "Subsidio de Salud", status: "scheduled" },
];

const INITIAL_AUTHS = [
  { id: "z1", patient: "Elena Ruiz", insurance: "Subsidio de Salud", sessions: "8 de 10", expires: "en 2 días", status: "expiring" },
  { id: "z2", patient: "Carlos Benítez", insurance: "PAMI", sessions: "10 de 10", expires: "vencida", status: "expired" },
  { id: "z3", patient: "Ana Paz", insurance: "Swiss Medical", sessions: "3 de 12", expires: "en 24 días", status: "active" },
  { id: "z4", patient: "Diego Luna", insurance: "OSDE", sessions: "—", expires: "—", status: "pending" },
  { id: "z5", patient: "Rosa Medina", insurance: "PAMI", sessions: "5 de 15", expires: "en 41 días", status: "active" },
];

const APPOINTMENT_STATUS = {
  attended: { label: "Atendido", className: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  waiting: { label: "En sala", className: "bg-amber-50 text-amber-800 ring-amber-200" },
  scheduled: { label: "Programado", className: "bg-sky-50 text-sky-700 ring-sky-200" },
};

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
      <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 ring-1 ring-sky-200">Demo interactiva · datos de ejemplo</span>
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
            {appointments.slice(0, 5).map((apt) => (
              <li key={apt.id} className="flex items-center gap-3 px-5 py-2.5">
                <div className="flex w-14 flex-col items-center rounded-xl bg-sky-50 px-2 py-1.5">
                  <Clock3 className="mb-0.5 size-3.5 text-sky-700" />
                  <span className="text-xs font-semibold text-sky-700">{apt.time}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">{apt.patient}</p>
                  <p className="text-xs text-slate-500">
                    {apt.area} · {PROFESSIONALS[apt.pro]}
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

function AgendaScreen({ appointments, onStatus }) {
  const [pro, setPro] = useState("all");
  const visible = appointments.filter((a) => pro === "all" || a.pro === pro);

  return (
    <>
      <PageTitle title="Agenda" subtitle="Turnos del día por profesional. Marcá la llegada y la atención de cada paciente." />
      <div className="mb-4 flex gap-2">
        {[{ id: "all", label: "Todos" }, ...PROFESSIONALS.map((name, index) => ({ id: index, label: name }))].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setPro(item.id)}
            className={cn("rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 transition", pro === item.id ? "bg-sky-500 text-white ring-sky-500" : "bg-white text-slate-600 ring-[#e4ebf2] hover:bg-slate-50")}
          >
            {item.label}
          </button>
        ))}
      </div>
      <Card>
        <ul className="divide-y divide-[#e4ebf2]">
          {visible.map((apt) => (
            <li key={apt.id} className="flex items-center gap-4 px-5 py-3.5">
              <span className="w-14 text-sm font-semibold text-sky-700 tabular-nums">{apt.time}</span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900">{apt.patient}</p>
                <p className="text-xs text-slate-500">
                  {apt.area} · {PROFESSIONALS[apt.pro]} · {apt.insurance}
                </p>
              </div>
              <Pill className={APPOINTMENT_STATUS[apt.status].className}>{APPOINTMENT_STATUS[apt.status].label}</Pill>
              {apt.status === "scheduled" && (
                <button type="button" onClick={() => onStatus(apt.id, "waiting")} className="rounded-lg border border-[#e4ebf2] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                  Marcar llegada
                </button>
              )}
              {apt.status === "waiting" && (
                <button type="button" onClick={() => onStatus(apt.id, "attended")} className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-600">
                  Marcar atendido
                </button>
              )}
              {apt.status === "attended" && <CheckCircle2 className="size-5 text-emerald-500" aria-label="Atendido" />}
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

/* ----------------------------- Autorizaciones ----------------------------- */

function AuthorizationsScreen({ auths, onRenew }) {
  const [filter, setFilter] = useState("all");
  const visible = auths.filter((a) => filter === "all" || (filter === "alert" ? a.status === "expiring" || a.status === "expired" : a.status === filter));

  return (
    <>
      <PageTitle title="Autorizaciones" subtitle="Órdenes de obras sociales: sesiones usadas, vencimientos y trámites." />
      <div className="mb-4 flex gap-2">
        {[
          { id: "all", label: "Todas" },
          { id: "alert", label: "Necesitan atención" },
          { id: "pending", label: "En trámite" },
          { id: "active", label: "Vigentes" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={cn("rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 transition", filter === item.id ? "bg-sky-500 text-white ring-sky-500" : "bg-white text-slate-600 ring-[#e4ebf2] hover:bg-slate-50")}
          >
            {item.label}
          </button>
        ))}
      </div>
      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              {["Paciente", "Obra social", "Sesiones", "Vencimiento", "Estado", ""].map((head) => (
                <th key={head} className="px-5 py-3 text-left text-xs font-semibold text-slate-500">
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e4ebf2]">
            {visible.map((auth) => (
              <tr key={auth.id}>
                <td className="px-5 py-3.5 font-medium text-slate-900">{auth.patient}</td>
                <td className="px-5 py-3.5 text-slate-600">{auth.insurance}</td>
                <td className="px-5 py-3.5 text-slate-600 tabular-nums">{auth.sessions}</td>
                <td className="px-5 py-3.5 text-slate-600">{auth.expires}</td>
                <td className="px-5 py-3.5">
                  <Pill className={AUTH_STATUS[auth.status].className}>{AUTH_STATUS[auth.status].label}</Pill>
                </td>
                <td className="px-5 py-3.5 text-right">
                  {(auth.status === "expiring" || auth.status === "expired") && (
                    <button type="button" onClick={() => onRenew(auth.id)} className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-600">
                      Pedir renovación
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}

/* ---------------------------------- Demo ---------------------------------- */

function VidaPlenaDemo() {
  const [screen, setScreen] = useState("dashboard");
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [auths, setAuths] = useState(INITIAL_AUTHS);

  const setStatus = (id, status) => setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  const renew = (id) => setAuths((prev) => prev.map((a) => (a.id === id ? { ...a, status: "pending", expires: "renovación pedida" } : a)));
  const alerts = auths.filter((a) => a.status === "expiring" || a.status === "expired").length;

  return (
    <div className="flex h-[800px] w-[1280px] overflow-hidden bg-[#f5f8fb] text-left text-slate-900 antialiased">
      <Sidebar screen={screen} onNavigate={setScreen} alerts={alerts} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto px-7 py-6">
          {screen === "dashboard" && <DashboardScreen appointments={appointments} auths={auths} onNavigate={setScreen} />}
          {screen === "agenda" && <AgendaScreen appointments={appointments} onStatus={setStatus} />}
          {screen === "autorizaciones" && <AuthorizationsScreen auths={auths} onRenew={renew} />}
        </main>
      </div>
    </div>
  );
}

export default VidaPlenaDemo;
