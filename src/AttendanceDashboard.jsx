import React, { useDeferredValue, useEffect, useState, startTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  Briefcase,
  CalendarDays,
  Clock3,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Tv,
  UserCog,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const STAFF_SEED = [
  { id: "MIBNP-001", name: "Alyssa Mae Domingo", department: "Protected Area Management", status: "In Office", location: "Main Operations Floor", birthday: "1992-03-25" },
  { id: "MIBNP-002", name: "Ramon Luis Dela Cruz", department: "Biodiversity Monitoring", status: "On Travel", location: "Field Validation - Sablayan", birthday: "1988-08-12" },
  { id: "MIBNP-003", name: "Jessica Ann Ramos", department: "Community Affairs", status: "In Office", location: "Community Desk", birthday: "1990-11-03" },
  { id: "MIBNP-004", name: "Daniel P. Rosales", department: "Administration", status: "On Leave", location: "Family Leave", birthday: "1986-03-25" },
  { id: "MIBNP-005", name: "Myrna Joy Salvador", department: "Finance", status: "In Office", location: "Budget and Payroll Section", birthday: "1994-05-14" },
  { id: "MIBNP-006", name: "Gerald S. Austria", department: "Law Enforcement", status: "In Office", location: "Ranger Coordination Hub", birthday: "1987-07-09" },
  { id: "MIBNP-007", name: "Leah B. Ferrer", department: "Ecotourism", status: "On Travel", location: "Visitor Site Inspection", birthday: "1991-09-20" },
  { id: "MIBNP-008", name: "Harold M. Aquino", department: "GIS and Planning", status: "In Office", location: "Planning and Mapping Room", birthday: "1989-04-17" },
  { id: "MIBNP-009", name: "Clarisse O. Navarro", department: "Protected Area Management", status: "In Office", location: "Executive Coordination Desk", birthday: "1993-03-25" },
  { id: "MIBNP-010", name: "Victor Manuel Cabral", department: "Biodiversity Monitoring", status: "In Office", location: "Wildlife Records Center", birthday: "1985-12-30" },
  { id: "MIBNP-011", name: "Frances Kate Mendoza", department: "Administration", status: "In Office", location: "Records and Logistics", birthday: "1992-01-06" },
  { id: "MIBNP-012", name: "Paolo N. Evangelista", department: "Community Affairs", status: "On Travel", location: "Stakeholder Meeting - Calintaan", birthday: "1984-10-28" },
  { id: "MIBNP-013", name: "Samantha Joy Aquino", department: "Finance", status: "In Office", location: "Disbursement Section", birthday: "1995-06-18" },
  { id: "MIBNP-014", name: "Arturo D. Velasco", department: "Law Enforcement", status: "On Leave", location: "Wellness Leave", birthday: "1983-09-11" },
  { id: "MIBNP-015", name: "Nicole Anne Torres", department: "Ecotourism", status: "In Office", location: "Information and Ticketing", birthday: "1996-03-02" },
  { id: "MIBNP-016", name: "Jethro V. Padilla", department: "GIS and Planning", status: "In Office", location: "Spatial Analytics Desk", birthday: "1990-02-26" },
  { id: "MIBNP-017", name: "Mariel P. Gonzales", department: "Protected Area Management", status: "In Office", location: "Compliance Monitoring Unit", birthday: "1991-07-27" },
  { id: "MIBNP-018", name: "Edgar J. Marquez", department: "Biodiversity Monitoring", status: "On Travel", location: "Fauna Census - Core Zone", birthday: "1988-11-15" },
  { id: "MIBNP-019", name: "Karen Faith Bautista", department: "Community Affairs", status: "In Office", location: "IEC Materials Corner", birthday: "1994-03-19" },
  { id: "MIBNP-020", name: "Joel T. Bernardo", department: "Administration", status: "In Office", location: "Transport and Assets", birthday: "1987-12-04" },
  { id: "MIBNP-021", name: "Denise Mae Valdez", department: "Finance", status: "On Leave", location: "Vacation Leave", birthday: "1993-03-25" },
  { id: "MIBNP-022", name: "Rico L. Tolentino", department: "Law Enforcement", status: "In Office", location: "Patrol Dispatch Station", birthday: "1986-01-19" },
  { id: "MIBNP-023", name: "Sheila Grace Natividad", department: "Ecotourism", status: "In Office", location: "Tourism Promotions Desk", birthday: "1992-08-21" },
  { id: "MIBNP-024", name: "Ivan R. San Pedro", department: "GIS and Planning", status: "On Travel", location: "Boundary Verification Survey", birthday: "1989-05-08" },
  { id: "MIBNP-025", name: "Therese Joy Castillo", department: "Protected Area Management", status: "In Office", location: "Program Support Unit", birthday: "1995-04-01" },
  { id: "MIBNP-026", name: "Christian P. Del Mundo", department: "Biodiversity Monitoring", status: "In Office", location: "Species Database Desk", birthday: "1991-10-10" },
  { id: "MIBNP-027", name: "Fatima Noor Lagman", department: "Community Affairs", status: "On Leave", location: "Personal Leave", birthday: "1990-06-09" },
  { id: "MIBNP-028", name: "Leo Martin Angeles", department: "Administration", status: "In Office", location: "Supply and Procurement", birthday: "1984-07-14" },
  { id: "MIBNP-029", name: "Camille Joy Dizon", department: "Finance", status: "In Office", location: "Accounting Operations", birthday: "1996-11-29" },
  { id: "MIBNP-030", name: "Renz J. Bautista", department: "Law Enforcement", status: "On Travel", location: "Checkpoint Coordination - Abra", birthday: "1988-03-05" },
  { id: "MIBNP-031", name: "Patricia Anne Flores", department: "Ecotourism", status: "In Office", location: "Visitor Experience Hub", birthday: "1993-03-25" },
  { id: "MIBNP-032", name: "Jomar S. Alonzo", department: "GIS and Planning", status: "In Office", location: "Monitoring Control Room", birthday: "1987-09-06" },
  { id: "MIBNP-033", name: "Liza R. Yumul", department: "Protected Area Management", status: "In Office", location: "Executive Secretariat", birthday: "1992-02-03" },
  { id: "MIBNP-034", name: "Noel P. Casimiro", department: "Biodiversity Monitoring", status: "On Leave", location: "Sick Leave", birthday: "1985-01-24" },
  { id: "MIBNP-035", name: "Angelica Mae Robles", department: "Community Affairs", status: "In Office", location: "Partnership Liaison Desk", birthday: "1994-04-25" },
  { id: "MIBNP-036", name: "Benjie L. Soriano", department: "Administration", status: "In Office", location: "General Services", birthday: "1986-08-31" },
  { id: "MIBNP-037", name: "Olivia Grace Mendiola", department: "Finance", status: "On Travel", location: "Regional Budget Conference", birthday: "1991-12-18" },
  { id: "MIBNP-038", name: "Efren D. Hipolito", department: "Law Enforcement", status: "In Office", location: "Enforcement Operations Desk", birthday: "1983-05-27" },
  { id: "MIBNP-039", name: "Mikaela P. Zamora", department: "Ecotourism", status: "In Office", location: "Events and Reception", birthday: "1997-07-01" },
  { id: "MIBNP-040", name: "Rafael N. Talon", department: "GIS and Planning", status: "In Office", location: "Cartography Suite", birthday: "1990-10-13" },
  { id: "MIBNP-041", name: "Johanna Mae Santos", department: "Protected Area Management", status: "On Travel", location: "PAMB Coordination Visit", birthday: "1995-03-25" },
  { id: "MIBNP-042", name: "Kenneth V. Arceo", department: "Biodiversity Monitoring", status: "In Office", location: "Research Documentation Unit", birthday: "1989-06-16" },
  { id: "MIBNP-043", name: "Cheska A. Villanueva", department: "Community Affairs", status: "In Office", location: "Community Partnership Desk", birthday: "1993-02-22" },
  { id: "MIBNP-044", name: "Gilbert P. Yambao", department: "Administration", status: "On Leave", location: "Emergency Leave", birthday: "1984-04-09" },
  { id: "MIBNP-045", name: "Monique S. Pangilinan", department: "Finance", status: "In Office", location: "Treasury Counter", birthday: "1992-09-24" },
  { id: "MIBNP-046", name: "Cesar M. Garingan", department: "Law Enforcement", status: "In Office", location: "Response Coordination Center", birthday: "1986-03-12" },
  { id: "MIBNP-047", name: "Janine Lourdes Sison", department: "Ecotourism", status: "On Travel", location: "Site Branding Inspection", birthday: "1994-11-07" },
  { id: "MIBNP-048", name: "Albert S. Manalo", department: "GIS and Planning", status: "In Office", location: "Command Visualization Wall", birthday: "1985-08-02" },
  { id: "MIBNP-049", name: "Grace Elaine Ocampo", department: "Protected Area Management", status: "In Office", location: "Administrative Control Desk", birthday: "1991-01-30" },
  { id: "MIBNP-050", name: "Mario P. Gutierrez", department: "Biodiversity Monitoring", status: "In Office", location: "Data Review Station", birthday: "1987-05-11" },
];

const STATUS_META = {
  "In Office": {
    badgeClass: "border-emerald-400/30 bg-emerald-500/15 text-emerald-100 shadow-[0_0_30px_rgba(16,185,129,0.18)]",
    dotClass: "bg-emerald-400",
    panelClass: "border-emerald-400/20 bg-gradient-to-br from-emerald-500/14 to-emerald-400/6",
  },
  "On Leave": {
    badgeClass: "border-amber-400/30 bg-amber-500/15 text-amber-50 shadow-[0_0_30px_rgba(245,158,11,0.16)]",
    dotClass: "bg-amber-300",
    panelClass: "border-amber-400/20 bg-gradient-to-br from-amber-500/14 to-yellow-300/6",
  },
  "On Travel": {
    badgeClass: "border-sky-400/30 bg-sky-500/15 text-sky-50 shadow-[0_0_30px_rgba(59,130,246,0.18)]",
    dotClass: "bg-sky-300",
    panelClass: "border-sky-400/20 bg-gradient-to-br from-sky-500/14 to-cyan-300/6",
  },
};

const SUMMARY_CONFIG = [
  { key: "total", label: "Total Staff", icon: Users },
  { key: "office", label: "In Office", icon: BadgeCheck },
  { key: "leave", label: "On Leave", icon: CalendarDays },
  { key: "travel", label: "On Travel", icon: Briefcase },
  { key: "birthdays", label: "Birthdays Today", icon: Sparkles },
];

const SECTION_ORDER = ["In Office", "On Leave", "On Travel"];

const isBirthdayToday = (birthday, today) => {
  const date = new Date(birthday);
  return date.getMonth() === today.getMonth() && date.getDate() === today.getDate();
};

const formatTime = (date) =>
  date.toLocaleTimeString("en-PH", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

const formatLongDate = (date) =>
  date.toLocaleDateString("en-PH", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const formatBirthday = (birthday) =>
  new Date(birthday).toLocaleDateString("en-PH", {
    month: "long",
    day: "numeric",
  });

function NativeSelect({ value, onChange, options, placeholder, className }) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={className}
      aria-label={placeholder}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

function SummaryCard({ title, value, icon: Icon, accent = "from-white/20 to-white/5" }) {
  return (
    <Card className="border-white/10 bg-white/8 backdrop-blur-xl shadow-[0_20px_60px_rgba(15,23,42,0.22)]">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-slate-300">{title}</p>
            <p className="mt-3 text-4xl font-semibold tracking-tight text-white xl:text-5xl">{value}</p>
          </div>
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white ring-1 ring-white/15`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function StaffCard({ staff }) {
  const statusMeta = STATUS_META[staff.status];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
    >
      <Card className={`h-full border-white/10 ${statusMeta.panelClass} text-white backdrop-blur-xl shadow-[0_18px_45px_rgba(15,23,42,0.18)] transition-transform duration-300 hover:-translate-y-1`}>
        <CardContent className="p-4 xl:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1.5">
              <p className="text-lg font-semibold leading-tight xl:text-xl">{staff.name}</p>
              <div className="flex items-center gap-2 text-sm text-slate-200">
                <ShieldCheck className="h-4 w-4 text-slate-300" />
                <span>{staff.department}</span>
              </div>
            </div>
            <Badge className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusMeta.badgeClass}`}>{staff.status}</Badge>
          </div>

          <div className="mt-4 grid gap-3 text-sm text-slate-100">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-slate-300" />
              <span>{staff.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-slate-300" />
              <span>Birthday: {formatBirthday(staff.birthday)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function AttendanceDashboard() {
  const [staff, setStaff] = useState(STAFF_SEED);
  const [now, setNow] = useState(() => new Date());
  const [selectedStaffId, setSelectedStaffId] = useState(STAFF_SEED[0].id);
  const [updatedStatus, setUpdatedStatus] = useState(STAFF_SEED[0].status);
  const [updatedLocation, setUpdatedLocation] = useState(STAFF_SEED[0].location);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [birthdayBannerDismissed, setBirthdayBannerDismissed] = useState(false);

  const deferredSearch = useDeferredValue(search);
  const todayBirthdays = staff.filter((member) => isBirthdayToday(member.birthday, now));
  const hasBirthdaysToday = todayBirthdays.length > 0;
  const departments = ["All", ...new Set(staff.map((member) => member.department))];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const selected = staff.find((member) => member.id === selectedStaffId);
    if (!selected) return;
    setUpdatedStatus(selected.status);
    setUpdatedLocation(selected.location);
  }, [selectedStaffId, staff]);

  useEffect(() => {
    setBirthdayBannerDismissed(false);
  }, [hasBirthdaysToday, now.getDate(), now.getMonth()]);

  const filteredStaff = staff.filter((member) => {
    const query = deferredSearch.trim().toLowerCase();
    const matchesSearch =
      !query ||
      member.name.toLowerCase().includes(query) ||
      member.department.toLowerCase().includes(query) ||
      member.location.toLowerCase().includes(query);
    const matchesDepartment = departmentFilter === "All" || member.department === departmentFilter;
    const matchesStatus = statusFilter === "All" || member.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const groupedStaff = SECTION_ORDER.map((status) => ({
    status,
    staff: filteredStaff.filter((member) => member.status === status),
  }));

  const summary = {
    total: staff.length,
    office: staff.filter((member) => member.status === "In Office").length,
    leave: staff.filter((member) => member.status === "On Leave").length,
    travel: staff.filter((member) => member.status === "On Travel").length,
    birthdays: todayBirthdays.length,
  };

  const handleUpdateStaff = () => {
    startTransition(() => {
      setStaff((current) =>
        current.map((member) =>
          member.id === selectedStaffId
            ? { ...member, status: updatedStatus, location: updatedLocation.trim() || member.location }
            : member
        )
      );
    });
  };

  const greetingText =
    todayBirthdays.length === 1
      ? `Happy Birthday, ${todayBirthdays[0].name}!`
      : `Happy Birthday to our ${todayBirthdays.length} celebrants today!`;

  return (
    <div className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_26%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.18),_transparent_20%),linear-gradient(160deg,_#081120_0%,_#0f172a_45%,_#07111f_100%)] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(180deg,rgba(0,0,0,0.85),transparent)]" />
      <div className="pointer-events-none absolute -left-32 top-12 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 h-[28rem] w-[28rem] rounded-full bg-sky-400/15 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1920px] flex-col gap-6 px-4 py-4 md:px-6 xl:px-8 2xl:gap-7 2xl:px-10">
        <motion.header
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-[2rem] border border-white/12 bg-white/10 px-5 py-5 backdrop-blur-2xl shadow-[0_20px_80px_rgba(15,23,42,0.35)] xl:px-7 xl:py-6"
        >
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <Badge className="rounded-full border border-emerald-300/30 bg-emerald-400/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.26em] text-emerald-100">
                  TV Dashboard Ready
                </Badge>
                <Badge className="rounded-full border border-sky-300/30 bg-sky-400/15 px-4 py-1.5 text-sm font-medium text-sky-100">
                  MIBNP-PAMO Attendance Tracking and Monitoring Dashboard
                </Badge>
              </div>

              <div>
                <h1 className="max-w-[18ch] text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl xl:text-5xl 2xl:text-6xl">
                  Real-time workforce visibility for a government operations floor.
                </h1>
                <p className="mt-3 max-w-[80ch] text-sm text-slate-300 md:text-base xl:text-lg">
                  Live daily monitoring board for 50 staff members across office presence, leave, travel, and birthday celebrants.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:min-w-[540px]">
              <Card className="border-white/10 bg-slate-950/35 backdrop-blur-xl">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10">
                    <Clock3 className="h-7 w-7 text-sky-200" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.34em] text-slate-400">Live Time</p>
                    <p className="mt-1 text-3xl font-semibold tracking-tight text-white xl:text-4xl">{formatTime(now)}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-white/10 bg-slate-950/35 backdrop-blur-xl">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10">
                    <CalendarDays className="h-7 w-7 text-emerald-200" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.34em] text-slate-400">Current Date</p>
                    <p className="mt-1 text-lg font-semibold text-white xl:text-xl">{formatLongDate(now)}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.header>

        <AnimatePresence>
          {hasBirthdaysToday && !birthdayBannerDismissed ? (
            <motion.div
              key="birthday-banner"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[2rem] border border-fuchsia-300/20 bg-[linear-gradient(135deg,rgba(236,72,153,0.16),rgba(168,85,247,0.18),rgba(59,130,246,0.14))] px-6 py-5 shadow-[0_20px_80px_rgba(192,38,211,0.24)] backdrop-blur-2xl"
            >
              <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.2),_transparent_55%)]" />
              <div className="relative flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white/12 ring-1 ring-white/15">
                    <Sparkles className="h-8 w-8 text-pink-100" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.34em] text-pink-100/80">Birthday Greeting</p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white xl:text-3xl">{greetingText}</h2>
                    <p className="mt-2 max-w-3xl text-sm text-pink-50/85 xl:text-base">
                      Wishing today&apos;s celebrants good health, joy, and continued success in service.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/90">
                    Celebrants: {todayBirthdays.map((member) => member.name).join(" | ")}
                  </div>
                  <Button type="button" variant="secondary" className="rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20" onClick={() => setBirthdayBannerDismissed(true)}>
                    Dismiss
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {SUMMARY_CONFIG.map((item) => {
            const accent =
              item.key === "office"
                ? "from-emerald-400/60 to-emerald-300/20"
                : item.key === "leave"
                  ? "from-amber-300/60 to-yellow-200/15"
                  : item.key === "travel"
                    ? "from-sky-400/60 to-cyan-300/20"
                    : item.key === "birthdays"
                      ? "from-fuchsia-400/60 to-pink-300/20"
                      : "from-white/35 to-white/10";

            return <SummaryCard key={item.key} title={item.label} value={summary[item.key]} icon={item.icon} accent={accent} />;
          })}
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.75fr)_420px]">
          <div className="space-y-6">
            <Card className="border-white/10 bg-white/8 backdrop-blur-2xl shadow-[0_20px_60px_rgba(15,23,42,0.28)]">
              <CardHeader className="pb-3">
                <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
                  <div>
                    <CardTitle className="text-2xl font-semibold text-white xl:text-3xl">Staff Status Monitor</CardTitle>
                    <p className="mt-2 text-sm text-slate-300 xl:text-base">
                      Search by name, department, or remarks, then refine by section for faster monitoring.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/35 px-4 py-2 text-sm text-slate-300">
                    <Tv className="h-4 w-4 text-sky-300" />
                    <span>Optimized for widescreen office display</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="grid gap-3 pb-5 md:grid-cols-3">
                <div className="relative md:col-span-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search name, department, location"
                    className="h-12 rounded-2xl border-white/10 bg-slate-950/45 pl-10 text-white placeholder:text-slate-500"
                  />
                </div>

                <NativeSelect
                  value={departmentFilter}
                  onChange={setDepartmentFilter}
                  placeholder="Filter by department"
                  className="h-12 w-full rounded-2xl border border-white/10 bg-slate-950/45 px-4 text-white outline-none"
                  options={departments.map((department) => ({ value: department, label: department }))}
                />

                <NativeSelect
                  value={statusFilter}
                  onChange={setStatusFilter}
                  placeholder="Filter by status"
                  className="h-12 w-full rounded-2xl border border-white/10 bg-slate-950/45 px-4 text-white outline-none"
                  options={[
                    { value: "All", label: "All Statuses" },
                    ...SECTION_ORDER.map((status) => ({ value: status, label: status })),
                  ]}
                />
              </CardContent>
            </Card>

            <div className="grid gap-6">
              {groupedStaff.map((section) => {
                const meta = STATUS_META[section.status];

                return (
                  <section key={section.status} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className={`h-3.5 w-3.5 rounded-full ${meta.dotClass} shadow-[0_0_18px_currentColor]`} />
                        <h2 className="text-2xl font-semibold text-white xl:text-3xl">{section.status}</h2>
                        <Badge className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-sm text-slate-200">
                          {section.staff.length} staff
                        </Badge>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                      <AnimatePresence mode="popLayout">
                        {section.staff.map((member) => (
                          <StaffCard key={member.id} staff={member} />
                        ))}
                      </AnimatePresence>
                    </div>

                    {section.staff.length === 0 ? (
                      <Card className="border-dashed border-white/10 bg-white/[0.04] backdrop-blur-xl">
                        <CardContent className="p-6 text-center text-slate-400">
                          No staff match the current filters in this category.
                        </CardContent>
                      </Card>
                    ) : null}
                  </section>
                );
              })}
            </div>
          </div>

          <aside className="space-y-6">
            <Card className="border-white/10 bg-white/8 backdrop-blur-2xl shadow-[0_20px_60px_rgba(15,23,42,0.28)]">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10">
                    <UserCog className="h-6 w-6 text-emerald-200" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-semibold text-white xl:text-2xl">Quick Update Panel</CardTitle>
                    <p className="mt-1 text-sm text-slate-300">Change a staff member&apos;s daily status fast.</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <NativeSelect
                  value={selectedStaffId}
                  onChange={setSelectedStaffId}
                  placeholder="Select staff member"
                  className="h-12 w-full rounded-2xl border border-white/10 bg-slate-950/45 px-4 text-white outline-none"
                  options={staff.map((member) => ({ value: member.id, label: member.name }))}
                />

                <NativeSelect
                  value={updatedStatus}
                  onChange={setUpdatedStatus}
                  placeholder="Select status"
                  className="h-12 w-full rounded-2xl border border-white/10 bg-slate-950/45 px-4 text-white outline-none"
                  options={SECTION_ORDER.map((status) => ({ value: status, label: status }))}
                />

                <Input
                  value={updatedLocation}
                  onChange={(event) => setUpdatedLocation(event.target.value)}
                  placeholder="Update location or remarks"
                  className="h-12 rounded-2xl border-white/10 bg-slate-950/45 text-white placeholder:text-slate-500"
                />

                <Button type="button" onClick={handleUpdateStaff} className="h-12 w-full rounded-2xl bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-500 text-slate-950 hover:opacity-90">
                  Save Status Update
                </Button>
              </CardContent>
            </Card>

            <Card className="border-white/10 bg-white/8 backdrop-blur-2xl shadow-[0_20px_60px_rgba(15,23,42,0.28)]">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-white xl:text-2xl">Birthday Celebrants Today</CardTitle>
                <p className="text-sm text-slate-300">Automatically detected based on the current day.</p>
              </CardHeader>

              <CardContent className="space-y-3">
                {todayBirthdays.length > 0 ? (
                  todayBirthdays.map((member) => (
                    <motion.div
                      key={member.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-3xl border border-pink-300/20 bg-gradient-to-r from-pink-500/12 via-fuchsia-500/10 to-sky-500/10 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-lg font-semibold text-white">{member.name}</p>
                          <p className="mt-1 text-sm text-pink-100/80">{member.department}</p>
                        </div>
                        <Badge className="rounded-full border border-pink-200/20 bg-pink-300/15 px-3 py-1 text-pink-50">
                          {formatBirthday(member.birthday)}
                        </Badge>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.03] p-5 text-sm text-slate-400">
                    No birthday celebrants for today.
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-white/10 bg-white/8 backdrop-blur-2xl shadow-[0_20px_60px_rgba(15,23,42,0.28)]">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-white xl:text-2xl">Monitoring Notes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-slate-300">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <span>Current office presence</span>
                  <span className="font-semibold text-emerald-200">{summary.office} staff</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <span>Field and official travel</span>
                  <span className="font-semibold text-sky-200">{summary.travel} staff</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <span>Approved leave count</span>
                  <span className="font-semibold text-amber-200">{summary.leave} staff</span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 leading-relaxed text-slate-300">
                  Designed for large-screen visibility with strong contrast, oversized type, glassmorphism panels, and live operational updates for daily office use.
                </div>
              </CardContent>
            </Card>
          </aside>
        </section>
      </div>
    </div>
  );
}
