import { useState, useEffect, useRef } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend
} from "recharts";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, ClipboardList,
  DollarSign, BarChart2, Library, Calendar, Settings, Bell, Search,
  Moon, Sun, Menu, X, ChevronDown, ChevronRight, Plus, Edit2, Trash2,
  Download, Upload, Eye, Filter, MoreVertical, Check, Clock, TrendingUp,
  TrendingDown, Award, AlertCircle, LogOut, User, Shield, BookMarked,
  FileText, Layers, Activity, Target, CreditCard, PieChart as PieIcon,
  ArrowUpRight, ArrowDownRight, UserCheck, UserX, Star, Zap, Home,
  Mail, Phone, MapPin, Building, Hash, RefreshCw, ChevronLeft,
  ToggleLeft, ToggleRight, Lock, Globe, Printer
} from "lucide-react";

const COLORS = {
  primary: "#0D9488",
  primaryLight: "#2DD4BF",
  primaryDark: "#0F766E",
  accent: "#F59E0B",
  accentLight: "#FCD34D",
  success: "#10B981",
  danger: "#EF4444",
  warning: "#F59E0B",
  info: "#0891B2",
  purple: "#8B5CF6",
  pink: "#EC4899",
  teal: "#0D9488",
};

const ROLES = ["Super Admin", "School Admin", "Principal", "Teacher", "Student", "Parent", "Accountant", "Librarian"];

const STUDENTS_DATA = [
  { id: "STU-001", name: "Amara Okonkwo", class: "SS3A", gender: "Female", age: 17, guardian: "Mr. Okonkwo", fee: "Paid", attendance: 94, gpa: 4.2, status: "Active", phone: "08012345678", email: "amara@school.edu.ng" },
  { id: "STU-002", name: "Emeka Nwosu", class: "SS2B", gender: "Male", age: 16, guardian: "Mrs. Nwosu", fee: "Pending", attendance: 87, gpa: 3.8, status: "Active", phone: "08023456789", email: "emeka@school.edu.ng" },
  { id: "STU-003", name: "Fatima Bello", class: "SS1C", gender: "Female", age: 15, guardian: "Alhaji Bello", fee: "Paid", attendance: 98, gpa: 4.7, status: "Active", phone: "08034567890", email: "fatima@school.edu.ng" },
  { id: "STU-004", name: "Chidi Eze", class: "JSS3A", gender: "Male", age: 14, guardian: "Dr. Eze", fee: "Overdue", attendance: 72, gpa: 3.1, status: "Active", phone: "08045678901", email: "chidi@school.edu.ng" },
  { id: "STU-005", name: "Ngozi Adeyemi", class: "SS3B", gender: "Female", age: 17, guardian: "Chief Adeyemi", fee: "Paid", attendance: 91, gpa: 4.5, status: "Active", phone: "08056789012", email: "ngozi@school.edu.ng" },
  { id: "STU-006", name: "Tunde Abiodun", class: "SS2A", gender: "Male", age: 16, guardian: "Mr. Abiodun", fee: "Paid", attendance: 85, gpa: 3.6, status: "Active", phone: "08067890123", email: "tunde@school.edu.ng" },
  { id: "STU-007", name: "Kemi Olatunji", class: "JSS1B", gender: "Female", age: 12, guardian: "Mrs. Olatunji", fee: "Pending", attendance: 90, gpa: 3.9, status: "Active", phone: "08078901234", email: "kemi@school.edu.ng" },
  { id: "STU-008", name: "Ifeanyi Obiora", class: "SS1A", gender: "Male", age: 15, guardian: "Prof. Obiora", fee: "Paid", attendance: 96, gpa: 4.8, status: "Active", phone: "08089012345", email: "ifeanyi@school.edu.ng" },
];

const TEACHERS_DATA = [
  { id: "TCH-001", name: "Dr. Adaeze Obi", subject: "Mathematics", class: "SS3", qualification: "PhD", experience: 12, salary: 180000, attendance: 97, status: "Active", email: "adaeze@school.edu.ng", phone: "07011111111" },
  { id: "TCH-002", name: "Mr. Kunle Fashola", subject: "English Language", class: "SS2", qualification: "M.Ed", experience: 8, salary: 150000, attendance: 92, status: "Active", email: "kunle@school.edu.ng", phone: "07022222222" },
  { id: "TCH-003", name: "Mrs. Blessing Nwachukwu", subject: "Biology", class: "SS1", qualification: "B.Sc Ed", experience: 5, salary: 120000, attendance: 88, status: "Active", email: "blessing@school.edu.ng", phone: "07033333333" },
  { id: "TCH-004", name: "Alhaji Musa Garba", subject: "Physics", class: "SS3", qualification: "M.Sc", experience: 15, salary: 190000, attendance: 95, status: "Active", email: "musa@school.edu.ng", phone: "07044444444" },
  { id: "TCH-005", name: "Miss Chioma Agu", subject: "Chemistry", class: "SS2", qualification: "B.Sc Ed", experience: 3, salary: 110000, attendance: 94, status: "On Leave", email: "chioma@school.edu.ng", phone: "07055555555" },
  { id: "TCH-006", name: "Mr. Segun Adeleke", subject: "Economics", class: "SS3", qualification: "MBA", experience: 10, salary: 160000, attendance: 91, status: "Active", email: "segun@school.edu.ng", phone: "07066666666" },
];

const CLASSES_DATA = [
  { id: "CLS-001", name: "SS3A", level: "Senior", students: 42, teacher: "Dr. Adaeze Obi", room: "Block A, Room 1", capacity: 45 },
  { id: "CLS-002", name: "SS3B", level: "Senior", students: 38, teacher: "Mr. Segun Adeleke", room: "Block A, Room 2", capacity: 45 },
  { id: "CLS-003", name: "SS2A", level: "Senior", students: 40, teacher: "Alhaji Musa Garba", room: "Block B, Room 1", capacity: 45 },
  { id: "CLS-004", name: "SS2B", level: "Senior", students: 35, teacher: "Mr. Kunle Fashola", room: "Block B, Room 2", capacity: 45 },
  { id: "CLS-005", name: "SS1A", level: "Senior", students: 44, teacher: "Mrs. Blessing Nwachukwu", room: "Block C, Room 1", capacity: 45 },
  { id: "CLS-006", name: "SS1C", level: "Senior", students: 41, teacher: "Miss Chioma Agu", room: "Block C, Room 3", capacity: 45 },
  { id: "CLS-007", name: "JSS3A", level: "Junior", students: 48, teacher: "Mr. Kunle Fashola", room: "Block D, Room 1", capacity: 50 },
  { id: "CLS-008", name: "JSS1B", level: "Junior", students: 46, teacher: "Mrs. Blessing Nwachukwu", room: "Block E, Room 2", capacity: 50 },
];

const revenueData = [
  { month: "Jan", revenue: 4800000, expenses: 2100000, fees: 3200000 },
  { month: "Feb", revenue: 5200000, expenses: 2300000, fees: 3800000 },
  { month: "Mar", revenue: 4900000, expenses: 2200000, fees: 3500000 },
  { month: "Apr", revenue: 5800000, expenses: 2500000, fees: 4200000 },
  { month: "May", revenue: 6100000, expenses: 2700000, fees: 4600000 },
  { month: "Jun", revenue: 5600000, expenses: 2400000, fees: 4100000 },
  { month: "Jul", revenue: 3200000, expenses: 1800000, fees: 2100000 },
  { month: "Aug", revenue: 6400000, expenses: 2900000, fees: 4800000 },
  { month: "Sep", revenue: 6800000, expenses: 3100000, fees: 5200000 },
  { month: "Oct", revenue: 7200000, expenses: 3200000, fees: 5500000 },
  { month: "Nov", revenue: 6900000, expenses: 3000000, fees: 5100000 },
  { month: "Dec", revenue: 5100000, expenses: 2200000, fees: 3700000 },
];

const attendanceData = [
  { day: "Mon", present: 92, absent: 8 },
  { day: "Tue", present: 95, absent: 5 },
  { day: "Wed", present: 88, absent: 12 },
  { day: "Thu", present: 91, absent: 9 },
  { day: "Fri", present: 85, absent: 15 },
];

const examData = [
  { subject: "Math", avg: 72, highest: 98, lowest: 42 },
  { subject: "English", avg: 68, highest: 95, lowest: 38 },
  { subject: "Biology", avg: 74, highest: 97, lowest: 45 },
  { subject: "Physics", avg: 65, highest: 92, lowest: 30 },
  { subject: "Chemistry", avg: 70, highest: 96, lowest: 35 },
  { subject: "Economics", avg: 78, highest: 99, lowest: 52 },
];

const feeStatus = [
  { name: "Paid", value: 68, color: COLORS.success },
  { name: "Pending", value: 22, color: COLORS.warning },
  { name: "Overdue", value: 10, color: COLORS.danger },
];

const NOTIFICATIONS = [
  { id: 1, type: "fee", msg: "15 students have overdue fees", time: "2h ago", read: false },
  { id: 2, type: "exam", msg: "WAEC mock exams scheduled for next week", time: "4h ago", read: false },
  { id: 3, type: "attendance", msg: "JSS3A attendance below 80% threshold", time: "6h ago", read: true },
  { id: 4, type: "general", msg: "New teacher application received", time: "1d ago", read: true },
];

const ACTIVITIES = [
  { action: "New student enrolled", name: "Precious Daniels", time: "10 min ago", type: "student" },
  { action: "Fee payment received", name: "Chidi Eze – ₦185,000", time: "35 min ago", type: "fee" },
  { action: "Exam results uploaded", name: "SS3 Mathematics", time: "1 hr ago", type: "exam" },
  { action: "Teacher marked present", name: "Dr. Adaeze Obi", time: "2 hr ago", type: "teacher" },
  { action: "Assignment submitted", name: "SS2A Physics", time: "3 hr ago", type: "assignment" },
  { action: "Library book returned", name: "Ngozi Adeyemi", time: "5 hr ago", type: "library" },
];

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "students", label: "Students", icon: GraduationCap },
  { id: "teachers", label: "Teachers", icon: Users },
  { id: "classes", label: "Classes", icon: Layers },
  { id: "attendance", label: "Attendance", icon: ClipboardList },
  { id: "fees", label: "Finance & Fees", icon: DollarSign },
  { id: "exams", label: "Exams & Results", icon: Award },
  { id: "library", label: "Library", icon: Library },
  { id: "timetable", label: "Timetable", icon: Calendar },
  { id: "settings", label: "Settings", icon: Settings },
];

function Avatar({ name, size = 36, color = COLORS.primary }) {
  const initials = name?.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase();
  const bg = ["#0D9488", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#0891B2", "#EC4899", "#0F766E"];
  const idx = name ? name.charCodeAt(0) % bg.length : 0;
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: bg[idx],
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#fff", fontWeight: 600, fontSize: size * 0.35, flexShrink: 0,
      fontFamily: "'DM Sans', sans-serif"
    }}>{initials}</div>
  );
}

function Badge({ text, type = "info" }) {
  const styles = {
    paid: { bg: "#D1FAE5", color: "#065F46" }, active: { bg: "#D1FAE5", color: "#065F46" },
    pending: { bg: "#FEF3C7", color: "#92400E" }, "on leave": { bg: "#FEF3C7", color: "#92400E" },
    overdue: { bg: "#FEE2E2", color: "#991B1B" }, inactive: { bg: "#FEE2E2", color: "#991B1B" },
    senior: { bg: "#EDE9FE", color: "#5B21B6" }, junior: { bg: "#DBEAFE", color: "#1E40AF" },
    info: { bg: "#DBEAFE", color: "#1E40AF" },
  };
  const s = styles[text?.toLowerCase()] || styles.info;
  return (
    <span style={{
      background: s.bg, color: s.color, padding: "3px 10px",
      borderRadius: 20, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap"
    }}>{text}</span>
  );
}

function StatCard({ label, value, icon: Icon, change, color, dark }) {
  const isPos = change >= 0;
  return (
    <div style={{
      background: dark ? "#1E293B" : "#fff",
      borderRadius: 16, padding: "20px 22px",
      border: `1px solid ${dark ? "#334155" : "#E2E8F0"}`,
      display: "flex", flexDirection: "column", gap: 12,
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "default",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: color + "22", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={22} color={color} />
        </div>
        <span style={{ fontSize: 12, color: isPos ? COLORS.success : COLORS.danger, fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}>
          {isPos ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{Math.abs(change)}%
        </span>
      </div>
      <div>
        <div style={{ fontSize: 26, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A", lineHeight: 1.2 }}>{value}</div>
        <div style={{ fontSize: 13, color: dark ? "#94A3B8" : "#64748B", marginTop: 4 }}>{label}</div>
      </div>
    </div>
  );
}

function Modal({ title, onClose, children, dark }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: dark ? "#1E293B" : "#fff", borderRadius: 20,
        padding: 28, width: "100%", maxWidth: 580, maxHeight: "90vh",
        overflowY: "auto", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}`
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 8, color: dark ? "#94A3B8" : "#64748B" }}>
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Input({ label, type = "text", value, onChange, placeholder, dark, options, icon: Icon }) {
  const base = {
    width: "100%", padding: "10px 14px", borderRadius: 10, fontSize: 14,
    border: `1.5px solid ${dark ? "#334155" : "#E2E8F0"}`,
    background: dark ? "#0F172A" : "#F8FAFC",
    color: dark ? "#F1F5F9" : "#0F172A", outline: "none",
    fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box"
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
      {label && <label style={{ fontSize: 13, fontWeight: 600, color: dark ? "#94A3B8" : "#475569" }}>{label}</label>}
      {type === "select" ? (
        <select value={value} onChange={e => onChange(e.target.value)} style={base}>
          {options?.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <div style={{ position: "relative" }}>
          {Icon && <Icon size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: dark ? "#64748B" : "#94A3B8" }} />}
          <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
            style={{ ...base, paddingLeft: Icon ? 38 : 14 }} />
        </div>
      )}
    </div>
  );
}

function Btn({ children, onClick, variant = "primary", icon: Icon, small, dark }) {
  const variants = {
    primary: { background: COLORS.primary, color: "#fff", border: "none" },
    secondary: { background: "transparent", color: dark ? "#94A3B8" : "#475569", border: `1.5px solid ${dark ? "#334155" : "#E2E8F0"}` },
    danger: { background: COLORS.danger, color: "#fff", border: "none" },
    success: { background: COLORS.success, color: "#fff", border: "none" },
    ghost: { background: "transparent", color: COLORS.primary, border: "none" },
  };
  return (
    <button onClick={onClick} style={{
      ...variants[variant], borderRadius: 10, padding: small ? "7px 14px" : "10px 20px",
      fontSize: small ? 13 : 14, fontWeight: 600, cursor: "pointer",
      display: "flex", alignItems: "center", gap: 8,
      fontFamily: "'DM Sans', sans-serif", transition: "opacity 0.2s, transform 0.1s",
      whiteSpace: "nowrap"
    }}
      onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
      onMouseLeave={e => e.currentTarget.style.opacity = "1"}
      onMouseDown={e => e.currentTarget.style.transform = "scale(0.97)"}
      onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
    >
      {Icon && <Icon size={small ? 14 : 16} />}{children}
    </button>
  );
}

function PageHeader({ title, subtitle, dark, children }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28, flexWrap: "wrap", gap: 16 }}>
      <div>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>{title}</h1>
        {subtitle && <p style={{ margin: "4px 0 0", fontSize: 14, color: dark ? "#94A3B8" : "#64748B" }}>{subtitle}</p>}
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>{children}</div>
    </div>
  );
}

function DataTable({ columns, data, dark, onEdit, onDelete, onView }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const PER_PAGE = 6;
  const filtered = data.filter(row => Object.values(row).some(v => String(v).toLowerCase().includes(search.toLowerCase())));
  const pages = Math.ceil(filtered.length / PER_PAGE);
  const visible = filtered.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <div>
      <div style={{ marginBottom: 16, display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, maxWidth: 320 }}>
          <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: dark ? "#64748B" : "#94A3B8" }} />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(0); }} placeholder="Search..."
            style={{ width: "100%", paddingLeft: 36, paddingRight: 14, paddingTop: 9, paddingBottom: 9, borderRadius: 10, border: `1.5px solid ${dark ? "#334155" : "#E2E8F0"}`, background: dark ? "#0F172A" : "#F8FAFC", color: dark ? "#F1F5F9" : "#0F172A", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box" }} />
        </div>
        <span style={{ fontSize: 13, color: dark ? "#64748B" : "#94A3B8" }}>{filtered.length} records</span>
      </div>
      <div style={{ overflowX: "auto", borderRadius: 12, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 600 }}>
          <thead>
            <tr style={{ background: dark ? "#0F172A" : "#F8FAFC" }}>
              {columns.map(c => (
                <th key={c.key} style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: dark ? "#64748B" : "#94A3B8", textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>{c.label}</th>
              ))}
              <th style={{ padding: "12px 16px", textAlign: "right", fontSize: 12, fontWeight: 700, color: dark ? "#64748B" : "#94A3B8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row, i) => (
              <tr key={i} style={{ borderTop: `1px solid ${dark ? "#334155" : "#F1F5F9"}`, transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = dark ? "#1E293B" : "#F8FAFC"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                {columns.map(c => (
                  <td key={c.key} style={{ padding: "13px 16px", fontSize: 14, color: dark ? "#CBD5E1" : "#334155", whiteSpace: "nowrap" }}>
                    {c.render ? c.render(row[c.key], row) : row[c.key]}
                  </td>
                ))}
                <td style={{ padding: "13px 16px", textAlign: "right" }}>
                  <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                    {onView && <button onClick={() => onView(row)} style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 8, color: COLORS.info }}><Eye size={15} /></button>}
                    {onEdit && <button onClick={() => onEdit(row)} style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 8, color: COLORS.primary }}><Edit2 size={15} /></button>}
                    {onDelete && <button onClick={() => onDelete(row)} style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 8, color: COLORS.danger }}><Trash2 size={15} /></button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 16 }}>
          <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0} style={{ background: "none", border: `1.5px solid ${dark ? "#334155" : "#E2E8F0"}`, borderRadius: 8, padding: "6px 14px", cursor: "pointer", color: dark ? "#94A3B8" : "#64748B", fontSize: 13 }}>Prev</button>
          {Array.from({ length: pages }).map((_, i) => (
            <button key={i} onClick={() => setPage(i)} style={{ background: i === page ? COLORS.primary : "none", border: `1.5px solid ${i === page ? COLORS.primary : dark ? "#334155" : "#E2E8F0"}`, borderRadius: 8, padding: "6px 12px", cursor: "pointer", color: i === page ? "#fff" : dark ? "#94A3B8" : "#64748B", fontSize: 13 }}>{i + 1}</button>
          ))}
          <button onClick={() => setPage(p => Math.min(pages - 1, p + 1))} disabled={page === pages - 1} style={{ background: "none", border: `1.5px solid ${dark ? "#334155" : "#E2E8F0"}`, borderRadius: 8, padding: "6px 14px", cursor: "pointer", color: dark ? "#94A3B8" : "#64748B", fontSize: 13 }}>Next</button>
        </div>
      )}
    </div>
  );
}

function Dashboard({ dark }) {
  const fmt = n => "₦" + (n >= 1000000 ? (n / 1000000).toFixed(1) + "M" : (n / 1000).toFixed(0) + "K");
  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Welcome back, Super Admin — here's what's happening today" dark={dark}>
        <Btn icon={RefreshCw} variant="secondary" dark={dark} small>Refresh</Btn>
        <Btn icon={Download} dark={dark} small>Export Report</Btn>
      </PageHeader>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
        <StatCard label="Total Students" value="1,247" change={5.2} icon={GraduationCap} color={COLORS.primary} dark={dark} />
        <StatCard label="Total Teachers" value="86" change={2.1} icon={Users} color={COLORS.teal} dark={dark} />
        <StatCard label="Total Classes" value="32" change={0} icon={Layers} color={COLORS.purple} dark={dark} />
        <StatCard label="Avg Attendance" value="91.4%" change={-1.3} icon={UserCheck} color={COLORS.warning} dark={dark} />
        <StatCard label="Revenue (Oct)" value="₦7.2M" change={8.7} icon={TrendingUp} color={COLORS.success} dark={dark} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}`, gridColumn: "1 / -1" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>Revenue & Expenses Overview</h3>
            <Badge text="2024 Annual" type="info" />
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.danger} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={COLORS.danger} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#334155" : "#F1F5F9"} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: dark ? "#64748B" : "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => "₦" + (v / 1000000).toFixed(0) + "M"} tick={{ fontSize: 12, fill: dark ? "#64748B" : "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip formatter={v => fmt(v)} contentStyle={{ background: dark ? "#1E293B" : "#fff", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}`, borderRadius: 10, fontSize: 13 }} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke={COLORS.primary} fill="url(#rev)" strokeWidth={2.5} dot={false} />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke={COLORS.danger} fill="url(#exp)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
        <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>Weekly Attendance</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={attendanceData} barSize={20} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#334155" : "#F1F5F9"} vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: dark ? "#64748B" : "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: dark ? "#1E293B" : "#fff", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}`, borderRadius: 10, fontSize: 13 }} />
              <Bar dataKey="present" name="Present %" fill={COLORS.success} radius={[6, 6, 0, 0]} />
              <Bar dataKey="absent" name="Absent %" fill={COLORS.danger} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>Fee Collection Status</h3>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <PieChart width={180} height={180}>
              <Pie data={feeStatus} cx={85} cy={85} innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                {feeStatus.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip formatter={v => v + "%"} contentStyle={{ background: dark ? "#1E293B" : "#fff", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}`, borderRadius: 10, fontSize: 13 }} />
            </PieChart>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            {feeStatus.map(f => (
              <div key={f.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: f.color }} />
                <span style={{ color: dark ? "#94A3B8" : "#64748B" }}>{f.name} <strong style={{ color: dark ? "#CBD5E1" : "#334155" }}>{f.value}%</strong></span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
          <h3 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>Recent Activity</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {ACTIVITIES.slice(0, 5).map((a, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.primary, marginTop: 5, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: dark ? "#CBD5E1" : "#334155", fontWeight: 500 }}>{a.action}</div>
                  <div style={{ fontSize: 12, color: dark ? "#64748B" : "#94A3B8" }}>{a.name} · {a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 20, background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>Exam Performance by Subject</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={examData} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#334155" : "#F1F5F9"} vertical={false} />
            <XAxis dataKey="subject" tick={{ fontSize: 12, fill: dark ? "#64748B" : "#94A3B8" }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: dark ? "#64748B" : "#94A3B8" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: dark ? "#1E293B" : "#fff", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}`, borderRadius: 10, fontSize: 13 }} />
            <Bar dataKey="avg" name="Class Average" fill={COLORS.primary} radius={[6, 6, 0, 0]} />
            <Bar dataKey="highest" name="Highest Score" fill={COLORS.success} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Students({ dark }) {
  const [students, setStudents] = useState(STUDENTS_DATA);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ name: "", class: "SS3A", gender: "Male", age: "", guardian: "", fee: "Pending", status: "Active" });

  const cols = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name", render: (v, r) => <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Avatar name={v} size={30} /><span style={{ fontWeight: 600 }}>{v}</span></div> },
    { key: "class", label: "Class", render: v => <Badge text={v} type="info" /> },
    { key: "gender", label: "Gender" },
    { key: "attendance", label: "Attendance", render: v => <span style={{ color: v >= 90 ? COLORS.success : v >= 75 ? COLORS.warning : COLORS.danger, fontWeight: 600 }}>{v}%</span> },
    { key: "gpa", label: "GPA", render: v => <span style={{ fontWeight: 600 }}>{v}</span> },
    { key: "fee", label: "Fee Status", render: v => <Badge text={v} /> },
    { key: "status", label: "Status", render: v => <Badge text={v} /> },
  ];

  const openAdd = () => { setForm({ name: "", class: "SS3A", gender: "Male", age: 15, guardian: "", fee: "Pending", status: "Active" }); setModal("add"); };
  const save = () => {
    if (modal === "add") {
      setStudents(prev => [...prev, { ...form, id: `STU-${String(prev.length + 1).padStart(3, "0")}`, phone: "", email: "", gpa: 0.0, age: Number(form.age) }]);
    }
    setModal(null);
  };

  return (
    <div>
      <PageHeader title="Student Management" subtitle={`${students.length} students enrolled across all classes`} dark={dark}>
        <Btn icon={Upload} variant="secondary" dark={dark} small>Import CSV</Btn>
        <Btn icon={Download} variant="secondary" dark={dark} small>Export</Btn>
        <Btn icon={Plus} dark={dark} small onClick={openAdd}>Add Student</Btn>
      </PageHeader>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        {[{ l: "Total Students", v: students.length, c: COLORS.primary }, { l: "Fees Paid", v: students.filter(s => s.fee === "Paid").length, c: COLORS.success }, { l: "Fee Pending", v: students.filter(s => s.fee === "Pending").length, c: COLORS.warning }, { l: "Overdue", v: students.filter(s => s.fee === "Overdue").length, c: COLORS.danger }].map((s, i) => (
          <div key={i} style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 12, padding: "16px 18px", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 13, color: dark ? "#94A3B8" : "#64748B", marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
        <DataTable columns={cols} data={students} dark={dark}
          onView={r => alert(`View student: ${r.name}\nID: ${r.id}\nGuardian: ${r.guardian}`)}
          onEdit={r => { setForm(r); setModal("edit"); }}
          onDelete={r => { if (confirm(`Remove ${r.name}?`)) setStudents(prev => prev.filter(s => s.id !== r.id)); }}
        />
      </div>

      {modal && (
        <Modal title={modal === "add" ? "Add New Student" : "Edit Student"} onClose={() => setModal(null)} dark={dark}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", gap: 12 }}>
              <Input label="Full Name" value={form.name} onChange={v => setForm(p => ({ ...p, name: v }))} placeholder="e.g. Amara Okonkwo" dark={dark} />
              <Input label="Age" type="number" value={form.age} onChange={v => setForm(p => ({ ...p, age: v }))} placeholder="15" dark={dark} />
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <Input label="Class" type="select" value={form.class} onChange={v => setForm(p => ({ ...p, class: v }))} dark={dark} options={CLASSES_DATA.map(c => c.name)} />
              <Input label="Gender" type="select" value={form.gender} onChange={v => setForm(p => ({ ...p, gender: v }))} dark={dark} options={["Male", "Female"]} />
            </div>
            <Input label="Guardian Name" value={form.guardian} onChange={v => setForm(p => ({ ...p, guardian: v }))} placeholder="e.g. Mr. Okonkwo" dark={dark} />
            <div style={{ display: "flex", gap: 12 }}>
              <Input label="Fee Status" type="select" value={form.fee} onChange={v => setForm(p => ({ ...p, fee: v }))} dark={dark} options={["Paid", "Pending", "Overdue"]} />
              <Input label="Status" type="select" value={form.status} onChange={v => setForm(p => ({ ...p, status: v }))} dark={dark} options={["Active", "Inactive"]} />
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <Btn variant="secondary" dark={dark} onClick={() => setModal(null)}>Cancel</Btn>
              <Btn onClick={save} dark={dark}>{modal === "add" ? "Add Student" : "Save Changes"}</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Teachers({ dark }) {
  const [teachers, setTeachers] = useState(TEACHERS_DATA);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ name: "", subject: "Mathematics", qualification: "B.Sc Ed", experience: 1, salary: 100000, status: "Active" });

  const cols = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name", render: (v) => <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Avatar name={v} size={30} /><span style={{ fontWeight: 600 }}>{v}</span></div> },
    { key: "subject", label: "Subject" },
    { key: "qualification", label: "Qualification" },
    { key: "experience", label: "Experience", render: v => `${v} yrs` },
    { key: "attendance", label: "Attendance", render: v => <span style={{ color: v >= 90 ? COLORS.success : COLORS.warning, fontWeight: 600 }}>{v}%</span> },
    { key: "salary", label: "Salary", render: v => "₦" + v.toLocaleString() },
    { key: "status", label: "Status", render: v => <Badge text={v} /> },
  ];

  return (
    <div>
      <PageHeader title="Teacher Management" subtitle={`${teachers.length} teaching staff members`} dark={dark}>
        <Btn icon={Download} variant="secondary" dark={dark} small>Export Payroll</Btn>
        <Btn icon={Plus} dark={dark} small onClick={() => { setForm({ name: "", subject: "Mathematics", qualification: "B.Sc Ed", experience: 1, salary: 100000, status: "Active" }); setModal("add"); }}>Add Teacher</Btn>
      </PageHeader>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        {[{ l: "Total Staff", v: teachers.length, c: COLORS.primary }, { l: "Active", v: teachers.filter(t => t.status === "Active").length, c: COLORS.success }, { l: "On Leave", v: teachers.filter(t => t.status === "On Leave").length, c: COLORS.warning }, { l: "Avg Attendance", v: Math.round(teachers.reduce((a, t) => a + t.attendance, 0) / teachers.length) + "%", c: COLORS.teal }].map((s, i) => (
          <div key={i} style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 12, padding: "16px 18px", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 13, color: dark ? "#94A3B8" : "#64748B", marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
        <DataTable columns={cols} data={teachers} dark={dark}
          onView={r => alert(`${r.name}\nEmail: ${r.email}\nPhone: ${r.phone}\nSubject: ${r.subject}`)}
          onEdit={r => { setForm(r); setModal("edit"); }}
          onDelete={r => { if (confirm(`Remove ${r.name}?`)) setTeachers(prev => prev.filter(t => t.id !== r.id)); }}
        />
      </div>

      {modal && (
        <Modal title={modal === "add" ? "Add Teacher" : "Edit Teacher"} onClose={() => setModal(null)} dark={dark}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Input label="Full Name" value={form.name} onChange={v => setForm(p => ({ ...p, name: v }))} placeholder="e.g. Dr. Adaeze Obi" dark={dark} />
            <div style={{ display: "flex", gap: 12 }}>
              <Input label="Subject" type="select" value={form.subject} onChange={v => setForm(p => ({ ...p, subject: v }))} dark={dark} options={["Mathematics", "English Language", "Biology", "Physics", "Chemistry", "Economics", "History", "Geography", "Literature"]} />
              <Input label="Qualification" type="select" value={form.qualification} onChange={v => setForm(p => ({ ...p, qualification: v }))} dark={dark} options={["B.Sc Ed", "M.Ed", "M.Sc", "PhD", "MBA", "PGDE"]} />
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <Input label="Years of Experience" type="number" value={form.experience} onChange={v => setForm(p => ({ ...p, experience: v }))} dark={dark} />
              <Input label="Monthly Salary (₦)" type="number" value={form.salary} onChange={v => setForm(p => ({ ...p, salary: v }))} dark={dark} />
            </div>
            <Input label="Status" type="select" value={form.status} onChange={v => setForm(p => ({ ...p, status: v }))} dark={dark} options={["Active", "On Leave", "Inactive"]} />
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <Btn variant="secondary" dark={dark} onClick={() => setModal(null)}>Cancel</Btn>
              <Btn dark={dark} onClick={() => { if (modal === "add") setTeachers(prev => [...prev, { ...form, id: `TCH-${String(prev.length + 1).padStart(3, "0")}`, attendance: 95, email: "", phone: "", class: "" }]); setModal(null); }}>{modal === "add" ? "Add Teacher" : "Save Changes"}</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Classes({ dark }) {
  const cols = [
    { key: "id", label: "Class ID" },
    { key: "name", label: "Class Name", render: v => <span style={{ fontWeight: 700, color: COLORS.primary }}>{v}</span> },
    { key: "level", label: "Level", render: v => <Badge text={v} /> },
    { key: "teacher", label: "Class Teacher" },
    { key: "students", label: "Students", render: (v, r) => <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 80, height: 6, background: dark ? "#334155" : "#E2E8F0", borderRadius: 3 }}><div style={{ width: `${(v / r.capacity) * 100}%`, height: "100%", background: v / r.capacity > 0.9 ? COLORS.danger : COLORS.success, borderRadius: 3 }} /></div><span style={{ fontSize: 13 }}>{v}/{r.capacity}</span></div> },
    { key: "room", label: "Room" },
  ];
  return (
    <div>
      <PageHeader title="Class Management" subtitle="Manage all classes, assignments and capacity" dark={dark}>
        <Btn icon={Plus} dark={dark} small>Add Class</Btn>
      </PageHeader>
      <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
        <DataTable columns={cols} data={CLASSES_DATA} dark={dark} onEdit={() => {}} onDelete={() => {}} />
      </div>
    </div>
  );
}

function Attendance({ dark }) {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [cls, setCls] = useState("SS3A");
  const [records, setRecords] = useState(STUDENTS_DATA.filter(s => s.class === "SS3A").map(s => ({ ...s, present: true })));

  const toggle = (id) => setRecords(prev => prev.map(r => r.id === id ? { ...r, present: !r.present } : r));
  const presentCount = records.filter(r => r.present).length;

  return (
    <div>
      <PageHeader title="Attendance Management" subtitle="Mark and track daily student attendance" dark={dark}>
        <Btn icon={Download} variant="secondary" dark={dark} small>Export</Btn>
        <Btn icon={Check} dark={dark} small onClick={() => alert("Attendance saved!")}>Save Attendance</Btn>
      </PageHeader>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        {[{ l: "Present", v: presentCount, c: COLORS.success }, { l: "Absent", v: records.length - presentCount, c: COLORS.danger }, { l: "Total", v: records.length, c: COLORS.primary }, { l: "Rate", v: Math.round((presentCount / records.length) * 100) + "%", c: COLORS.teal }].map((s, i) => (
          <div key={i} style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 12, padding: "16px 18px", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 13, color: dark ? "#94A3B8" : "#64748B", marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
        <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
          <Input label="Date" type="date" value={date} onChange={setDate} dark={dark} />
          <Input label="Class" type="select" value={cls} onChange={v => { setCls(v); setRecords(STUDENTS_DATA.filter(s => s.class === v).map(s => ({ ...s, present: true }))); }} dark={dark} options={CLASSES_DATA.map(c => c.name)} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
          {records.map(r => (
            <div key={r.id} onClick={() => toggle(r.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 12, border: `2px solid ${r.present ? COLORS.success : COLORS.danger}`, background: r.present ? (dark ? "#064E3B22" : "#D1FAE533") : (dark ? "#7F1D1D22" : "#FEE2E233"), cursor: "pointer", transition: "all 0.2s" }}>
              <Avatar name={r.name} size={36} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: dark ? "#F1F5F9" : "#0F172A" }}>{r.name}</div>
                <div style={{ fontSize: 12, color: dark ? "#64748B" : "#94A3B8" }}>{r.id}</div>
              </div>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: r.present ? COLORS.success : COLORS.danger, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {r.present ? <Check size={14} color="#fff" /> : <X size={14} color="#fff" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Fees({ dark }) {
  const fmt = n => "₦" + n.toLocaleString();
  return (
    <div>
      <PageHeader title="Finance & Fee Management" subtitle="Track payments, generate invoices and manage school finances" dark={dark}>
        <Btn icon={FileText} variant="secondary" dark={dark} small>Generate Invoice</Btn>
        <Btn icon={Plus} dark={dark} small>Record Payment</Btn>
      </PageHeader>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        {[{ l: "Total Expected", v: "₦186.5M", c: COLORS.primary }, { l: "Total Collected", v: "₦127.4M", c: COLORS.success }, { l: "Outstanding", v: "₦59.1M", c: COLORS.danger }, { l: "Collection Rate", v: "68.3%", c: COLORS.teal }].map((s, i) => (
          <div key={i} style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 12, padding: "16px 18px", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 13, color: dark ? "#94A3B8" : "#64748B", marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>Monthly Fee Collection</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={revenueData.slice(0, 8)}>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#334155" : "#F1F5F9"} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: dark ? "#64748B" : "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => "₦" + (v / 1000000).toFixed(0) + "M"} tick={{ fontSize: 12, fill: dark ? "#64748B" : "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip formatter={v => "₦" + v.toLocaleString()} contentStyle={{ background: dark ? "#1E293B" : "#fff", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}`, borderRadius: 10, fontSize: 13 }} />
              <Bar dataKey="fees" name="Fees Collected" fill={COLORS.primary} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>Fee Categories</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[{ name: "Tuition Fee", amount: 150000, paid: 68 }, { name: "Development Levy", amount: 25000, paid: 82 }, { name: "Sports Fee", amount: 10000, paid: 90 }, { name: "Lab Fee", amount: 15000, paid: 75 }, { name: "ICT Fee", amount: 8000, paid: 88 }].map((f, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, color: dark ? "#CBD5E1" : "#334155" }}>{f.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: dark ? "#94A3B8" : "#64748B" }}>{f.paid}%</span>
                </div>
                <div style={{ height: 6, background: dark ? "#334155" : "#E2E8F0", borderRadius: 3 }}>
                  <div style={{ width: `${f.paid}%`, height: "100%", background: f.paid >= 80 ? COLORS.success : f.paid >= 60 ? COLORS.warning : COLORS.danger, borderRadius: 3, transition: "width 0.5s" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 20, background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>Recent Transactions</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: dark ? "#0F172A" : "#F8FAFC" }}>
              {["Student", "Class", "Amount", "Type", "Date", "Status"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 700, color: dark ? "#64748B" : "#94A3B8", textTransform: "uppercase", letterSpacing: "0.04em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[["Amara Okonkwo", "SS3A", "₦150,000", "Tuition", "Oct 28, 2024", "Paid"], ["Emeka Nwosu", "SS2B", "₦85,000", "Partial", "Oct 27, 2024", "Pending"], ["Fatima Bello", "SS1C", "₦208,000", "Full Term", "Oct 26, 2024", "Paid"], ["Chidi Eze", "JSS3A", "₦0", "—", "—", "Overdue"], ["Ngozi Adeyemi", "SS3B", "₦208,000", "Full Term", "Oct 25, 2024", "Paid"]].map(([student, cls, amount, type, date, status], i) => (
              <tr key={i} style={{ borderTop: `1px solid ${dark ? "#334155" : "#F1F5F9"}` }}>
                <td style={{ padding: "12px 14px", fontSize: 14, fontWeight: 600, color: dark ? "#CBD5E1" : "#334155" }}>{student}</td>
                <td style={{ padding: "12px 14px", fontSize: 14, color: dark ? "#94A3B8" : "#64748B" }}>{cls}</td>
                <td style={{ padding: "12px 14px", fontSize: 14, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>{amount}</td>
                <td style={{ padding: "12px 14px", fontSize: 14, color: dark ? "#94A3B8" : "#64748B" }}>{type}</td>
                <td style={{ padding: "12px 14px", fontSize: 14, color: dark ? "#94A3B8" : "#64748B" }}>{date}</td>
                <td style={{ padding: "12px 14px" }}><Badge text={status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Exams({ dark }) {
  return (
    <div>
      <PageHeader title="Exams & Results" subtitle="Manage examinations, grades, and academic performance" dark={dark}>
        <Btn icon={Plus} dark={dark} small>Create Exam</Btn>
        <Btn icon={Upload} variant="secondary" dark={dark} small>Upload Results</Btn>
      </PageHeader>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        {[{ l: "Active Exams", v: "3", c: COLORS.primary }, { l: "Graded Papers", v: "847", c: COLORS.success }, { l: "Class Average", v: "71.2%", c: COLORS.teal }, { l: "Top Performers", v: "42", c: COLORS.purple }].map((s, i) => (
          <div key={i} style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 12, padding: "16px 18px", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 13, color: dark ? "#94A3B8" : "#64748B", marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 20, marginBottom: 20 }}>
        <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>Subject Performance Analysis</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={examData} barSize={22}>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#334155" : "#F1F5F9"} vertical={false} />
              <XAxis dataKey="subject" tick={{ fontSize: 11, fill: dark ? "#64748B" : "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: dark ? "#64748B" : "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: dark ? "#1E293B" : "#fff", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}`, borderRadius: 10, fontSize: 13 }} />
              <Bar dataKey="avg" name="Average" fill={COLORS.primary} radius={[4, 4, 0, 0]} />
              <Bar dataKey="highest" name="Highest" fill={COLORS.success} radius={[4, 4, 0, 0]} />
              <Bar dataKey="lowest" name="Lowest" fill={COLORS.danger} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>Grade Distribution</h3>
          {[{ grade: "A1 (75–100%)", count: 284, pct: 33.5, color: COLORS.success }, { grade: "B2 (65–74%)", count: 198, pct: 23.4, color: COLORS.teal }, { grade: "C4 (50–64%)", count: 221, pct: 26.1, color: COLORS.info }, { grade: "D7 (40–49%)", count: 98, pct: 11.6, color: COLORS.warning }, { grade: "F9 (0–39%)", count: 46, pct: 5.4, color: COLORS.danger }].map((g, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, color: dark ? "#CBD5E1" : "#334155" }}>{g.grade}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: g.color }}>{g.count} ({g.pct}%)</span>
              </div>
              <div style={{ height: 6, background: dark ? "#334155" : "#E2E8F0", borderRadius: 3 }}>
                <div style={{ width: `${g.pct * 3}%`, height: "100%", background: g.color, borderRadius: 3 }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>Scheduled Examinations</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ background: dark ? "#0F172A" : "#F8FAFC" }}>{["Exam", "Class", "Subject", "Date", "Duration", "Status"].map(h => <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 700, color: dark ? "#64748B" : "#94A3B8", textTransform: "uppercase", letterSpacing: "0.04em" }}>{h}</th>)}</tr></thead>
          <tbody>{[["Mid-Term Test", "SS3", "Mathematics", "Nov 4, 2024", "2 hrs", "Upcoming"], ["WAEC Mock", "SS3", "All Subjects", "Nov 11–22, 2024", "3 hrs", "Upcoming"], ["1st Term Exam", "All Classes", "All Subjects", "Nov 25–Dec 6, 2024", "3 hrs", "Scheduled"], ["JS Promotion Exam", "JSS2", "Core Subjects", "Dec 9, 2024", "2.5 hrs", "Scheduled"]].map(([exam, cls, subject, date, dur, status], i) => (
            <tr key={i} style={{ borderTop: `1px solid ${dark ? "#334155" : "#F1F5F9"}` }}>
              <td style={{ padding: "12px 14px", fontWeight: 600, color: dark ? "#CBD5E1" : "#334155", fontSize: 14 }}>{exam}</td>
              <td style={{ padding: "12px 14px", color: dark ? "#94A3B8" : "#64748B", fontSize: 14 }}>{cls}</td>
              <td style={{ padding: "12px 14px", color: dark ? "#94A3B8" : "#64748B", fontSize: 14 }}>{subject}</td>
              <td style={{ padding: "12px 14px", color: dark ? "#94A3B8" : "#64748B", fontSize: 14 }}>{date}</td>
              <td style={{ padding: "12px 14px", color: dark ? "#94A3B8" : "#64748B", fontSize: 14 }}>{dur}</td>
              <td style={{ padding: "12px 14px" }}><Badge text={status} type="info" /></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

function LibraryPage({ dark }) {
  const books = [
    { id: "LIB-001", title: "Further Mathematics for SS", author: "O. Chukwu", isbn: "978-001-123", copies: 12, available: 8, category: "Mathematics" },
    { id: "LIB-002", title: "A-Level Biology", author: "P. Mitchel", isbn: "978-001-124", copies: 8, available: 3, category: "Sciences" },
    { id: "LIB-003", title: "Oral English Companion", author: "B. Adeyemi", isbn: "978-001-125", copies: 20, available: 15, category: "English" },
    { id: "LIB-004", title: "Physics Principles", author: "J. Halliday", isbn: "978-001-126", copies: 10, available: 0, category: "Sciences" },
    { id: "LIB-005", title: "Economics Today", author: "A. Samuelson", isbn: "978-001-127", copies: 15, available: 11, category: "Economics" },
    { id: "LIB-006", title: "Nigerian History", author: "C. Achebe", isbn: "978-001-128", copies: 25, available: 18, category: "History" },
  ];
  const cols = [
    { key: "id", label: "Book ID" },
    { key: "title", label: "Title", render: v => <span style={{ fontWeight: 600 }}>{v}</span> },
    { key: "author", label: "Author" },
    { key: "category", label: "Category", render: v => <Badge text={v} type="info" /> },
    { key: "copies", label: "Total Copies" },
    { key: "available", label: "Available", render: (v, r) => <span style={{ color: v === 0 ? COLORS.danger : v / r.copies < 0.3 ? COLORS.warning : COLORS.success, fontWeight: 700 }}>{v}</span> },
  ];
  return (
    <div>
      <PageHeader title="Library Management" subtitle="Manage books, borrowing records and library resources" dark={dark}>
        <Btn icon={Plus} dark={dark} small>Add Book</Btn>
        <Btn icon={BookOpen} variant="secondary" dark={dark} small>Issue Book</Btn>
      </PageHeader>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        {[{ l: "Total Books", v: "1,842", c: COLORS.primary }, { l: "Books Issued", v: "234", c: COLORS.warning }, { l: "Available", v: "1,608", c: COLORS.success }, { l: "Overdue Returns", v: "18", c: COLORS.danger }].map((s, i) => (
          <div key={i} style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 12, padding: "16px 18px", border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 13, color: dark ? "#94A3B8" : "#64748B", marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>
      <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
        <DataTable columns={cols} data={books} dark={dark} onEdit={() => {}} onView={() => {}} />
      </div>
    </div>
  );
}

function Timetable({ dark }) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const periods = ["8:00–8:45", "8:50–9:35", "9:40–10:25", "10:40–11:25", "11:30–12:15", "12:15–1:00", "2:00–2:45", "2:50–3:35"];
  const subjects = { 0: ["Mathematics", "English", "Biology", "Assembly", "Physics", "LUNCH", "Chemistry", "Literature"], 1: ["English", "Mathematics", "Physics", "Chemistry", "Biology", "LUNCH", "Economics", "Sports"], 2: ["Biology", "Chemistry", "English", "Mathematics", "Economics", "LUNCH", "Physics", "Mathematics"], 3: ["Physics", "Economics", "Mathematics", "English", "Chemistry", "LUNCH", "Biology", "Chemistry"], 4: ["Chemistry", "Biology", "Economics", "Physics", "Mathematics", "LUNCH", "English", "Assembly"] };
  const colors = { "Mathematics": "#EDE9FE", "English": "#DBEAFE", "Biology": "#D1FAE5", "Physics": "#FEF3C7", "Chemistry": "#FEE2E2", "Economics": "#E0F2FE", "Literature": "#FCE7F3", "Assembly": "#F3F4F6", "Sports": "#ECFDF5", "LUNCH": "#F9FAFB" };
  return (
    <div>
      <PageHeader title="Timetable" subtitle="SS3A Weekly Class Schedule" dark={dark}>
        <Btn icon={Printer} variant="secondary" dark={dark} small>Print</Btn>
        <Btn icon={Edit2} dark={dark} small>Edit Timetable</Btn>
      </PageHeader>
      <div style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}`, overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
          <thead>
            <tr>
              <th style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 700, color: dark ? "#64748B" : "#94A3B8", textTransform: "uppercase" }}>Period</th>
              {days.map(d => <th key={d} style={{ padding: "10px 14px", textAlign: "center", fontSize: 13, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {periods.map((p, pi) => (
              <tr key={pi} style={{ borderTop: `1px solid ${dark ? "#334155" : "#F1F5F9"}` }}>
                <td style={{ padding: "10px 14px", fontSize: 12, color: dark ? "#64748B" : "#94A3B8", whiteSpace: "nowrap", fontWeight: 600 }}>{p}</td>
                {days.map((_, di) => {
                  const sub = subjects[di]?.[pi] || "";
                  const bg = colors[sub] || "#F9FAFB";
                  return (
                    <td key={di} style={{ padding: "8px 6px", textAlign: "center" }}>
                      <div style={{ background: sub === "LUNCH" || sub === "Assembly" || sub === "Sports" ? (dark ? "#334155" : "#F1F5F9") : dark ? "#334155" : bg, borderRadius: 8, padding: "8px 4px", fontSize: 12, fontWeight: sub === "LUNCH" ? 400 : 600, color: sub === "LUNCH" ? (dark ? "#64748B" : "#94A3B8") : dark ? "#CBD5E1" : "#1E293B" }}>{sub}</div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SettingsPage({ dark, toggleDark }) {
  const [notif, setNotif] = useState({ email: true, sms: false, push: true, fees: true, exams: true, attendance: false });
  return (
    <div>
      <PageHeader title="Settings" subtitle="System configuration and preferences" dark={dark} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {[{ title: "School Information", icon: Building, content: (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Input label="School Name" value="Greenfield Academy" onChange={() => {}} dark={dark} />
            <Input label="Address" value="15 Education Road, Abuja, FCT" onChange={() => {}} dark={dark} />
            <div style={{ display: "flex", gap: 12 }}>
              <Input label="Phone" value="+234 901 234 5678" onChange={() => {}} dark={dark} />
              <Input label="Email" value="info@greenfield.edu.ng" onChange={() => {}} dark={dark} />
            </div>
            <Input label="Session" value="2024/2025" onChange={() => {}} dark={dark} />
            <Btn dark={dark}>Save Changes</Btn>
          </div>
        )},
        { title: "Appearance", icon: Sun, content: (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${dark ? "#334155" : "#F1F5F9"}` }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: dark ? "#F1F5F9" : "#0F172A" }}>Dark Mode</div>
                <div style={{ fontSize: 13, color: dark ? "#64748B" : "#94A3B8" }}>Switch between light and dark theme</div>
              </div>
              <button onClick={toggleDark} style={{ background: "none", border: "none", cursor: "pointer" }}>{dark ? <ToggleRight size={36} color={COLORS.primary} /> : <ToggleLeft size={36} color="#94A3B8" />}</button>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0" }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: dark ? "#F1F5F9" : "#0F172A" }}>Compact View</div>
                <div style={{ fontSize: 13, color: dark ? "#64748B" : "#94A3B8" }}>Use denser layout for tables</div>
              </div>
              <button style={{ background: "none", border: "none", cursor: "pointer" }}><ToggleLeft size={36} color="#94A3B8" /></button>
            </div>
          </div>
        )},
        { title: "Notifications", icon: Bell, content: (
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {Object.entries(notif).map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: `1px solid ${dark ? "#334155" : "#F1F5F9"}` }}>
                <span style={{ fontSize: 14, color: dark ? "#CBD5E1" : "#334155", textTransform: "capitalize" }}>{k} notifications</span>
                <button onClick={() => setNotif(p => ({ ...p, [k]: !p[k] }))} style={{ background: "none", border: "none", cursor: "pointer" }}>
                  {v ? <ToggleRight size={30} color={COLORS.primary} /> : <ToggleLeft size={30} color="#94A3B8" />}
                </button>
              </div>
            ))}
          </div>
        )},
        { title: "Security", icon: Shield, content: (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Input label="Current Password" type="password" value="" onChange={() => {}} dark={dark} placeholder="••••••••" />
            <Input label="New Password" type="password" value="" onChange={() => {}} dark={dark} placeholder="••••••••" />
            <Input label="Confirm Password" type="password" value="" onChange={() => {}} dark={dark} placeholder="••••••••" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderTop: `1px solid ${dark ? "#334155" : "#F1F5F9"}` }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: dark ? "#F1F5F9" : "#0F172A" }}>Two-Factor Auth</div>
                <div style={{ fontSize: 13, color: dark ? "#64748B" : "#94A3B8" }}>Add an extra layer of security</div>
              </div>
              <button style={{ background: "none", border: "none", cursor: "pointer" }}><ToggleLeft size={30} color="#94A3B8" /></button>
            </div>
            <Btn dark={dark}>Update Password</Btn>
          </div>
        )}].map(({ title, icon: Icon, content }, i) => (
          <div key={i} style={{ background: dark ? "#1E293B" : "#fff", borderRadius: 16, padding: 24, border: `1px solid ${dark ? "#334155" : "#E2E8F0"}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: COLORS.primary + "22", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={18} color={COLORS.primary} /></div>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: dark ? "#F1F5F9" : "#0F172A" }}>{title}</h3>
            </div>
            {content}
          </div>
        ))}
      </div>
    </div>
  );
}

function LoginScreen({ onLogin }) {
  const [role, setRole] = useState("Super Admin");
  const [email, setEmail] = useState("admin@greenfield.edu.ng");
  const [pass, setPass] = useState("password123");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(role); }, 1200);
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(150deg, #F0FDFA 0%, #CCFBF1 40%, #E0F2FE 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", padding: 16 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Sora:wght@700;800&display=swap');`}</style>

      {/* Decorative background circles */}
      <div style={{ position: "fixed", top: -120, right: -120, width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, #99F6E422 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: -80, left: -80, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, #BAE6FD33 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", maxWidth: 920, width: "100%", borderRadius: 24, overflow: "hidden", border: "1px solid #99F6E4", boxShadow: "0 24px 80px rgba(13,148,136,0.12)" }}>

        {/* Left — teal brand panel */}
        <div style={{ background: "linear-gradient(155deg, #0D9488 0%, #0891B2 100%)", padding: 48, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 44 }}>
              <div style={{ width: 46, height: 46, borderRadius: 14, background: "rgba(255,255,255,0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <GraduationCap size={24} color="#fff" />
              </div>
              <div>
                <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 19, color: "#fff", letterSpacing: "-0.3px" }}>Greenfield</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", marginTop: -2, letterSpacing: "0.04em" }}>ACADEMY</div>
              </div>
            </div>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 30, fontWeight: 800, color: "#fff", margin: "0 0 14px", lineHeight: 1.25, letterSpacing: "-0.5px" }}>School Management System</h2>
            <p style={{ color: "rgba(255,255,255,0.78)", lineHeight: 1.75, fontSize: 14.5, margin: 0 }}>A comprehensive platform to manage students, teachers, finances, examinations, and every aspect of your school operations.</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 11, marginTop: 44 }}>
            {[{ icon: Users, text: "Multi-role access control" }, { icon: BarChart2, text: "Real-time analytics & reports" }, { icon: Shield, text: "Enterprise-grade security" }, { icon: Globe, text: "Accessible from anywhere" }].map(({ icon: Icon, text }, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 11 }}>
                <div style={{ width: 30, height: 30, borderRadius: 9, background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={14} color="#fff" />
                </div>
                <span style={{ color: "rgba(255,255,255,0.88)", fontSize: 13.5, fontWeight: 500 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — light form panel */}
        <div style={{ background: "#ffffff", padding: 48, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <div style={{ width: 28, height: 4, borderRadius: 2, background: COLORS.primary }} />
            <div style={{ width: 10, height: 4, borderRadius: 2, background: "#99F6E4" }} />
          </div>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: 24, fontWeight: 800, color: "#0F172A", margin: "8px 0 4px", letterSpacing: "-0.4px" }}>Welcome back</h3>
          <p style={{ color: "#64748B", fontSize: 14, margin: "0 0 30px" }}>Sign in to your account to continue</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", display: "block", marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.05em" }}>Login As</label>
              <select value={role} onChange={e => setRole(e.target.value)} style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: "1.5px solid #CBD5E1", background: "#F8FAFC", color: "#0F172A", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif", cursor: "pointer" }}>
                {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", display: "block", marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.05em" }}>Email Address</label>
              <div style={{ position: "relative" }}>
                <Mail size={16} style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }} />
                <input value={email} onChange={e => setEmail(e.target.value)} style={{ width: "100%", paddingLeft: 40, paddingRight: 14, paddingTop: 11, paddingBottom: 11, borderRadius: 10, border: "1.5px solid #CBD5E1", background: "#F8FAFC", color: "#0F172A", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box", transition: "border-color 0.2s" }}
                  onFocus={e => e.target.style.borderColor = COLORS.primary}
                  onBlur={e => e.target.style.borderColor = "#CBD5E1"}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", display: "block", marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.05em" }}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={16} style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }} />
                <input type="password" value={pass} onChange={e => setPass(e.target.value)} style={{ width: "100%", paddingLeft: 40, paddingRight: 14, paddingTop: 11, paddingBottom: 11, borderRadius: 10, border: "1.5px solid #CBD5E1", background: "#F8FAFC", color: "#0F172A", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box", transition: "border-color 0.2s" }}
                  onFocus={e => e.target.style.borderColor = COLORS.primary}
                  onBlur={e => e.target.style.borderColor = "#CBD5E1"}
                />
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: -4 }}>
              <span style={{ fontSize: 13, color: COLORS.primary, cursor: "pointer", fontWeight: 600 }}>Forgot password?</span>
            </div>

            <button onClick={handleLogin} disabled={loading} style={{ background: loading ? "#E2E8F0" : "linear-gradient(135deg, #0D9488, #0891B2)", color: loading ? "#94A3B8" : "#fff", border: "none", borderRadius: 12, padding: "13px 0", fontSize: 15, fontWeight: 700, cursor: loading ? "default" : "pointer", fontFamily: "'DM Sans', sans-serif", transition: "opacity 0.2s, transform 0.1s", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 4, boxShadow: loading ? "none" : "0 6px 20px rgba(13,148,136,0.35)" }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.opacity = "0.9"; }}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              {loading ? <><RefreshCw size={16} style={{ animation: "spin 1s linear infinite" }} />Signing in...</> : <>Sign In →</>}
            </button>
          </div>

          <div style={{ marginTop: 28, padding: "14px 16px", borderRadius: 12, background: "#F0FDFA", border: "1px solid #99F6E4" }}>
            <p style={{ margin: 0, fontSize: 12, color: "#0F766E", textAlign: "center", lineHeight: 1.6 }}>
              <strong>Demo mode</strong> — enter any password · select any role above
            </p>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
    </div>
  );
}

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [role, setRole] = useState("");
  const [dark, setDark] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);
  const [unread, setUnread] = useState(2);

  const bg = dark ? "#0F172A" : "#F8FAFC";
  const sidebar = dark ? "#1E293B" : "#fff";
  const textPrimary = dark ? "#F1F5F9" : "#0F172A";
  const textSecondary = dark ? "#94A3B8" : "#64748B";
  const border = dark ? "#334155" : "#E2E8F0";

  if (!authed) return <LoginScreen onLogin={r => { setRole(r); setAuthed(true); }} />;

  const pages = { dashboard: Dashboard, students: Students, teachers: Teachers, classes: Classes, attendance: Attendance, fees: Fees, exams: Exams, library: LibraryPage, timetable: Timetable, settings: SettingsPage };
  const PageComponent = pages[page] || Dashboard;

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'DM Sans', sans-serif", background: bg, overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Sora:wght@700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${dark ? "#334155" : "#CBD5E1"}; border-radius: 3px; }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Sidebar */}
      <div style={{ width: sidebarOpen ? 240 : 70, background: sidebar, borderRight: `1px solid ${border}`, display: "flex", flexDirection: "column", transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)", flexShrink: 0, overflow: "hidden" }}>
        <div style={{ padding: sidebarOpen ? "22px 20px" : "22px 14px", borderBottom: `1px solid ${border}`, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #0D9488, #0891B2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><GraduationCap size={20} color="#fff" /></div>
          {sidebarOpen && <div style={{ overflow: "hidden" }}>
            <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 16, color: textPrimary, whiteSpace: "nowrap" }}>Greenfield</div>
            <div style={{ fontSize: 11, color: textSecondary, marginTop: -2 }}>Academy SMS</div>
          </div>}
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "12px 10px" }}>
          {sidebarOpen && <div style={{ fontSize: 11, fontWeight: 700, color: textSecondary, textTransform: "uppercase", letterSpacing: "0.06em", padding: "8px 8px 4px", marginBottom: 4 }}>Main Menu</div>}
          {navItems.map(item => {
            const active = page === item.id;
            return (
              <button key={item.id} onClick={() => setPage(item.id)} style={{
                width: "100%", display: "flex", alignItems: "center", gap: 12, padding: sidebarOpen ? "10px 12px" : "10px 14px",
                borderRadius: 10, marginBottom: 3, border: "none", cursor: "pointer",
                background: active ? COLORS.primary : "transparent",
                color: active ? "#fff" : textSecondary,
                textAlign: "left", fontSize: 14, fontWeight: active ? 700 : 500,
                transition: "all 0.2s", fontFamily: "'DM Sans', sans-serif"
              }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = dark ? "#334155" : "#F1F5F9"; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
              >
                <item.icon size={18} style={{ flexShrink: 0 }} />
                {sidebarOpen && <span style={{ whiteSpace: "nowrap" }}>{item.label}</span>}
              </button>
            );
          })}
        </div>

        <div style={{ padding: "12px 10px", borderTop: `1px solid ${border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, cursor: "pointer" }}
            onClick={() => setAuthed(false)}
          >
            <LogOut size={18} color={COLORS.danger} style={{ flexShrink: 0 }} />
            {sidebarOpen && <span style={{ fontSize: 14, color: COLORS.danger, fontWeight: 600 }}>Sign Out</span>}
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ height: 64, background: dark ? "#1E293B" : "#fff", borderBottom: `1px solid ${border}`, display: "flex", alignItems: "center", padding: "0 24px", gap: 16, flexShrink: 0 }}>
          <button onClick={() => setSidebarOpen(p => !p)} style={{ background: "none", border: "none", cursor: "pointer", color: textSecondary, padding: 6, borderRadius: 8 }}>
            <Menu size={20} />
          </button>
          <div style={{ flex: 1 }} />
          <div style={{ position: "relative", width: 280 }}>
            <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: textSecondary }} />
            <input placeholder="Search students, teachers..." style={{ width: "100%", padding: "8px 14px 8px 36px", borderRadius: 10, border: `1.5px solid ${border}`, background: dark ? "#0F172A" : "#F8FAFC", color: textPrimary, fontSize: 13, outline: "none", fontFamily: "'DM Sans', sans-serif" }} />
          </div>

          <button onClick={() => setDark(p => !p)} style={{ background: "none", border: "none", cursor: "pointer", color: textSecondary, padding: 6, borderRadius: 8 }}>
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <div style={{ position: "relative" }}>
            <button onClick={() => { setNotifOpen(p => !p); setUnread(0); }} style={{ background: "none", border: "none", cursor: "pointer", color: textSecondary, padding: 6, borderRadius: 8, position: "relative" }}>
              <Bell size={20} />
              {unread > 0 && <span style={{ position: "absolute", top: 2, right: 2, width: 16, height: 16, borderRadius: "50%", background: COLORS.danger, color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{unread}</span>}
            </button>
              {notifOpen && (
              <div style={{ position: "absolute", right: 0, top: 44, width: 340, background: dark ? "#1E293B" : "#fff", border: `1px solid ${border}`, borderRadius: 16, boxShadow: "0 20px 60px rgba(0,0,0,0.15)", zIndex: 100, animation: "fadeIn 0.2s ease" }}>
                <div style={{ padding: "16px 18px", borderBottom: `1px solid ${border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 700, fontSize: 15, color: textPrimary }}>Notifications</span>
                  <span style={{ fontSize: 12, color: COLORS.primary, cursor: "pointer" }}>Mark all read</span>
                </div>
                {NOTIFICATIONS.map(n => (
                  <div key={n.id} style={{ padding: "14px 18px", borderBottom: `1px solid ${border}`, display: "flex", gap: 12, background: n.read ? "transparent" : dark ? "#134E4A22" : "#F0FDFA" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: n.read ? "transparent" : COLORS.primary, marginTop: 5, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 13, color: textPrimary }}>{n.msg}</div>
                      <div style={{ fontSize: 12, color: textSecondary, marginTop: 3 }}>{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
            <Avatar name="Super Admin" size={34} />
            {sidebarOpen && <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: textPrimary }}>Super Admin</div>
              <div style={{ fontSize: 11, color: textSecondary }}>{role}</div>
            </div>}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: 28 }}>
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            <PageComponent dark={dark} toggleDark={() => setDark(p => !p)} />
          </div>
        </div>
      </div>
    </div>
  );
}