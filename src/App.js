import React, { useState, useEffect, useMemo } from "react";
import {
  Home, User, Users, Building2, MapPin, HardHat, ShieldAlert, Wallet,
  HeartPulse, GraduationCap, Sprout, MessageSquare, FolderOpen,
  UserCog, ClipboardList, Bell, Bot, Gauge, Map as MapIcon, PhoneCall,
  FileBarChart, Globe, Lock, ChevronDown, ChevronRight, Search, Phone,
  Mail, CloudSun, TrendingUp, CheckCircle2, AlertTriangle, X, Send,
  Download, Menu, Crown, Landmark, Clock3, Calendar as CalendarIcon,
  FileText, Radio, ArrowUpRight
} from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";

/* ============================== STYLE ============================== */
const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

.mlg-root { 
  font-family: 'IBM Plex Sans', sans-serif; 
  background: #EDEAE0; 
  color: #20242A; 
  min-height: 100vh;
}
.mlg-serif { font-family: 'Fraunces', serif; }
.mlg-mono { font-family: 'IBM Plex Mono', monospace; }

/* Sidebar */
.mlg-sidebar { 
  background: linear-gradient(180deg, #0E2436, #0A1B28); 
  width: 260px;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  overflow-y: auto;
  z-index: 100;
  transition: transform 0.3s ease;
}
.mlg-sidebar::-webkit-scrollbar { width: 4px; }
.mlg-sidebar::-webkit-scrollbar-thumb { background: rgba(190,143,61,0.3); border-radius: 2px; }

/* Colors */
.mlg-navy { background: #10283B; }
.mlg-navy-text { color: #10283B; }
.mlg-navy-bg { background: #10283B; }
.mlg-gold { color: #BE8F3D; }
.mlg-gold-bg { background: #BE8F3D; }
.mlg-forest { color: #2F6B4C; }
.mlg-forest-bg { background: #2F6B4C; }
.mlg-rust { color: #A83E2C; }
.mlg-rust-bg { background: #A83E2C; }
.mlg-amber { color: #B07A16; }
.mlg-amber-bg { background: #C79233; }

/* Cards & Panels */
.mlg-panel {
  background: #FBFAF5;
  border: 1px solid #DCD6C4;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(16, 40, 59, 0.08);
  transition: box-shadow 0.2s ease;
}
.mlg-panel:hover {
  box-shadow: 0 4px 16px rgba(16, 40, 59, 0.12);
}

.mlg-letterhead {
  border-bottom: 3px double #10283B;
  padding-bottom: 16px;
  margin-bottom: 24px;
}
.mlg-rule { border-top: 1px solid #DCD6C4; }

/* Navigation */
.mlg-navitem {
  color: #B9C6D0;
  padding: 10px 16px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  transition: all 0.2s ease;
  width: 100%;
  border: none;
  background: transparent;
  cursor: pointer;
}
.mlg-navitem:hover {
  color: #F3EFE2;
  background: rgba(255, 255, 255, 0.05);
}
.mlg-navitem.active {
  color: #0E1015;
  background: #BE8F3D;
  font-weight: 600;
}

/* Seals */
.mlg-seal {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: 'IBM Plex Mono', monospace;
  font-weight: 600;
  letter-spacing: 0.06em;
  border-radius: 4px;
  border: 1.5px solid currentColor;
  padding: 2px 10px;
  font-size: 10px;
  text-transform: uppercase;
  background: rgba(255, 255, 255, 0.5);
}
.seal-forest { color: #2F6B4C; border-color: #2F6B4C; background: rgba(47,107,76,0.08); }
.seal-amber { color: #B07A16; border-color: #C79233; background: rgba(199,146,51,0.1); }
.seal-rust { color: #A83E2C; border-color: #A83E2C; background: rgba(168,62,44,0.08); }
.seal-navy { color: #10283B; border-color: #10283B; background: rgba(16,40,59,0.06); }

.mlg-crest {
  border: 2px solid #BE8F3D;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #BE8F3D;
  font-weight: 700;
}

/* Scrollbar */
.mlg-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
.mlg-scroll::-webkit-scrollbar-thumb { background: rgba(190, 143, 61, 0.35); border-radius: 3px; }

.mlg-progress-track { 
  background: #E4DFCE; 
  border-radius: 99px;
  height: 6px;
  overflow: hidden;
}
.mlg-fade-in { 
  animation: mlgFade 0.3s ease; 
}
@keyframes mlgFade { 
  from { opacity: 0; transform: translateY(8px); } 
  to { opacity: 1; transform: translateY(0); } 
}

/* Main content */
.mlg-main {
  margin-left: 260px;
  padding: 32px;
  min-height: 100vh;
}

/* Stat cards grid */
.mlg-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.mlg-stat-card {
  background: #FBFAF5;
  border: 1px solid #DCD6C4;
  border-radius: 8px;
  padding: 16px 18px;
  cursor: pointer;
  transition: all 0.2s ease;
}
.mlg-stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(16, 40, 59, 0.1);
}

.mlg-stat-icon {
  font-size: 20px;
  margin-bottom: 8px;
}
.mlg-stat-value {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 22px;
  font-weight: 600;
  color: #10283B;
}
.mlg-stat-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #6B7280;
  margin-top: 4px;
}

/* Responsive */
@media (max-width: 768px) {
  .mlg-sidebar {
    transform: translateX(-100%);
  }
  .mlg-sidebar.open {
    transform: translateX(0);
  }
  .mlg-main {
    margin-left: 0;
    padding: 16px;
  }
  .mlg-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .mlg-mobile-header {
    display: flex !important;
  }
}
.mlg-mobile-header { display: none; }

/* Grid helpers */
.mlg-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.mlg-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.mlg-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }

@media (max-width: 768px) {
  .mlg-grid-2, .mlg-grid-3, .mlg-grid-4 { grid-template-columns: 1fr; }
}

/* Tables */
.mlg-table-wrap { overflow-x: auto; }
.mlg-table { width: 100%; border-collapse: collapse; font-size: 14px; }
.mlg-table th { 
  text-align: left; 
  padding: 12px 8px; 
  font-size: 10px; 
  text-transform: uppercase; 
  letter-spacing: 0.05em;
  color: #6B7280;
  border-bottom: 1px solid #DCD6C4;
  font-weight: 600;
}
.mlg-table td { 
  padding: 10px 8px; 
  border-bottom: 1px solid #DCD6C4; 
}
.mlg-table tr:last-child td { border-bottom: none; }

/* Tabs */
.mlg-tabs { 
  display: flex; 
  gap: 4px; 
  flex-wrap: wrap; 
  margin-bottom: 20px; 
}
.mlg-tab {
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 12px;
  font-family: 'IBM Plex Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #F1EEE1;
  color: #6B7280;
}
.mlg-tab:hover { color: #374151; }
.mlg-tab.active {
  background: #10283B;
  color: white;
}

/* Buttons */
.mlg-btn {
  padding: 8px 20px;
  border-radius: 6px;
  font-size: 12px;
  font-family: 'IBM Plex Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 600;
}
.mlg-btn-primary { background: #10283B; color: white; }
.mlg-btn-primary:hover { background: #1A3A52; }

/* Drawer */
.mlg-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.3);
  z-index: 200;
}
.mlg-drawer {
  position: fixed;
  right: 0;
  top: 0;
  bottom: 0;
  width: 100%;
  max-width: 440px;
  background: #FBFAF5;
  z-index: 201;
  overflow-y: auto;
  animation: mlgFade 0.25s ease;
  border-left: 1px solid #DCD6C4;
}
.mlg-drawer-header {
  background: #10283B;
  padding: 20px 24px;
  position: sticky;
  top: 0;
  z-index: 1;
}
.mlg-drawer-title {
  font-family: 'Fraunces', serif;
  font-size: 20px;
  color: white;
}
.mlg-drawer-sub {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #BE8F3D;
}
.mlg-drawer-body { padding: 24px; }
`;

/* ============================== DATA ============================== */
const NGN = (n) => "₦" + n.toLocaleString("en-NG");

const DEPARTMENTS = [
  { id: "admin", name: "Administration", head: "Alh. Musa Garba", staff: 64, budget: 38500000, projects: 2, score: 82 },
  { id: "finance", name: "Finance", head: "Hajiya Amina Sule", staff: 41, budget: 52000000, projects: 1, score: 88 },
  { id: "agric", name: "Agriculture", head: "Alh. Ibrahim Yalwa", staff: 57, budget: 61000000, projects: 4, score: 74 },
  { id: "education", name: "Education", head: "Malam Sani Bello", staff: 210, budget: 94000000, projects: 3, score: 69 },
  { id: "health", name: "Health", head: "Dr. Fatima Lawal", staff: 133, budget: 87000000, projects: 3, score: 77 },
  { id: "water", name: "Water Resources", head: "Engr. Yusuf Dahiru", staff: 22, budget: 44000000, projects: 5, score: 63 },
  { id: "works", name: "Works", head: "Engr. Aminu Kade", staff: 46, budget: 120000000, projects: 6, score: 71 },
  { id: "environment", name: "Environment", head: "Malama Zainab Umar", staff: 34, budget: 21000000, projects: 2, score: 80 },
  { id: "welfare", name: "Social Welfare", head: "Alh. Nura Tanko", staff: 19, budget: 15500000, projects: 1, score: 85 },
  { id: "women", name: "Women Affairs", head: "Hajiya Hauwa Bala", staff: 15, budget: 12800000, projects: 2, score: 90 },
  { id: "youth", name: "Youth and Sports", head: "Alh. Tijjani Dan'azumi", staff: 18, budget: 17200000, projects: 2, score: 66 },
  { id: "ict", name: "ICT", head: "Malam Kabiru Adamu", staff: 9, budget: 26000000, projects: 3, score: 91 },
  { id: "procurement", name: "Procurement", head: "Alh. Bashir Isa", staff: 12, budget: 9800000, projects: 0, score: 79 },
  { id: "audit", name: "Internal Audit", head: "Malama Rahma Yusuf", staff: 8, budget: 6400000, projects: 0, score: 94 },
];

const WARDS = [
  { id: "w1", name: "Maigatari Central", population: 24800, councillor: "Hon. Lawan Adamu", villageHeads: 4, schools: 14, health: 3, markets: 2, water: 6, projects: 3, security: "Calm" },
  { id: "w2", name: "Yankuzo", population: 18200, councillor: "Hon. Musa Haruna", villageHeads: 3, schools: 9, health: 2, markets: 1, water: 4, projects: 1, security: "Calm" },
  { id: "w3", name: "Yardaje", population: 21100, councillor: "Hon. Sale Idris", villageHeads: 5, schools: 11, health: 2, markets: 1, water: 5, projects: 2, security: "Watch" },
  { id: "w4", name: "Suru", population: 16900, councillor: "Hon. Aminu Garba", villageHeads: 3, schools: 8, health: 1, markets: 1, water: 3, projects: 1, security: "Calm" },
  { id: "w5", name: "Jigawar Musa", population: 19700, councillor: "Hon. Bello Kachalla", villageHeads: 4, schools: 10, health: 2, markets: 2, water: 4, projects: 2, security: "Calm" },
  { id: "w6", name: "Yandume", population: 15300, councillor: "Hon. Nasiru Umar", villageHeads: 3, schools: 7, health: 1, markets: 1, water: 3, projects: 0, security: "Alert" },
  { id: "w7", name: "Karkarku", population: 17400, councillor: "Hon. Ibrahim Tela", villageHeads: 3, schools: 8, health: 1, markets: 1, water: 3, projects: 1, security: "Calm" },
  { id: "w8", name: "Gamawa", population: 14600, councillor: "Hon. Sani Bawa", villageHeads: 2, schools: 6, health: 1, markets: 1, water: 2, projects: 1, security: "Calm" },
  { id: "w9", name: "Yantumaki", population: 20500, councillor: "Hon. Adamu Kolo", villageHeads: 4, schools: 10, health: 2, markets: 1, water: 4, projects: 2, security: "Watch" },
  { id: "w10", name: "Ba'auje", population: 13900, councillor: "Hon. Isyaku Danladi", villageHeads: 2, schools: 6, health: 1, markets: 1, water: 2, projects: 1, security: "Calm" },
];

const PROJECTS = [
  { id: "p1", name: "Maigatari Central Market Renovation", contractor: "Damina Builders Ltd", budget: 84000000, percent: 72, status: "Ongoing", ward: "Maigatari Central", expected: "2026-11-15" },
  { id: "p2", name: "Yankuzo Primary Health Centre", contractor: "Zuma Infrastructure Co.", budget: 46000000, percent: 100, status: "Completed", ward: "Yankuzo", expected: "2026-04-02" },
  { id: "p3", name: "Suru Solar Borehole Cluster", contractor: "AquaSun Nigeria", budget: 21500000, percent: 38, status: "Ongoing", ward: "Suru", expected: "2026-09-30" },
  { id: "p4", name: "Yardaje–Karkarku Feeder Road", contractor: "Highway Works Jigawa", budget: 156000000, percent: 21, status: "Delayed", ward: "Yardaje", expected: "2026-06-01" },
  { id: "p5", name: "Yantumaki Model Primary School", contractor: "Bunkasa Construction", budget: 68000000, percent: 0, status: "Planned", ward: "Yantumaki", expected: "2027-02-10" },
  { id: "p6", name: "Gamawa Slaughterhouse Upgrade", contractor: "Kilishi Works Ltd", budget: 18700000, percent: 55, status: "Ongoing", ward: "Gamawa", expected: "2026-10-20" },
  { id: "p7", name: "Ba'auje Irrigation Canal Rehab", contractor: "Fadama Engineering", budget: 33200000, percent: 89, status: "Ongoing", ward: "Ba'auje", expected: "2026-08-05" },
  { id: "p8", name: "Jigawar Musa Motor Park", contractor: "Damina Builders Ltd", budget: 27400000, percent: 100, status: "Completed", ward: "Jigawar Musa", expected: "2026-03-18" },
];

const EXCO = [
  { id: "e1", name: "Alh. Yusuf Maigatari", role: "Vice Chairman", phone: "0803 210 4471", email: "vc@maigatari.gov.ng", resp: "Deputises for the Chairman; oversees Works and Water Resources.", reports: 3 },
  { id: "e2", name: "Malama Halima Ado", role: "Secretary to the LG", phone: "0806 552 9013", email: "secretary@maigatari.gov.ng", resp: "Council secretariat, minutes, correspondence.", reports: 5 },
  { id: "e3", name: "Alh. Nasir Bappa", role: "Treasurer", phone: "0705 118 4420", email: "treasurer@maigatari.gov.ng", resp: "Custodian of LG funds and revenue oversight.", reports: 4 },
  { id: "e4", name: "Malam Auwal Sagir", role: "Director of Administration", phone: "0813 774 2205", email: "dirad@maigatari.gov.ng", resp: "Personnel, records, general administration.", reports: 6 },
  { id: "e5", name: "Dr. Fatima Lawal", role: "Head, Health Department", phone: "0812 340 7761", email: "health@maigatari.gov.ng", resp: "PHCs, immunization, disease surveillance.", reports: 2 },
  { id: "e6", name: "Malam Sani Bello", role: "Head, Education Department", phone: "0703 991 4482", email: "education@maigatari.gov.ng", resp: "Primary schools, teachers, exams.", reports: 3 },
  { id: "e7", name: "Alh. Kabiru Danjuma", role: "Chief Adviser", phone: "0816 002 5590", email: "adviser@maigatari.gov.ng", resp: "Strategic and policy advice to the Chairman.", reports: 1 },
  { id: "e8", name: "Hajiya Rukayya Sadiq", role: "Senior Special Assistant, Media", phone: "0909 447 1183", email: "media@maigatari.gov.ng", resp: "Press, speeches, public communication.", reports: 2 },
  { id: "e9", name: "Alh. Tukur Yariman", role: "Special Assistant, Youth", phone: "0704 663 2298", email: "youth.sa@maigatari.gov.ng", resp: "Youth engagement and empowerment schemes.", reports: 1 },
];

const REVENUE_SOURCES = ["Market", "Motor Park", "Taxes", "Shops", "Slaughterhouse", "Water Fees", "Other"];
const REVENUE_PERIODS = {
  Daily: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => ({
    label: d, Market: 210000 + Math.random() * 60000, "Motor Park": 90000 + Math.random() * 30000,
    Taxes: 140000 + Math.random() * 40000, Shops: 70000 + Math.random() * 20000,
    Slaughterhouse: 40000 + Math.random() * 15000, "Water Fees": 30000 + Math.random() * 10000, Other: 25000,
  })),
  Weekly: Array.from({ length: 8 }, (_, i) => ({
    label: "Wk " + (i + 1), Market: 1300000 + i * 40000, "Motor Park": 560000 + i * 12000,
    Taxes: 900000 + i * 20000, Shops: 430000, Slaughterhouse: 260000, "Water Fees": 190000, Other: 150000,
  })),
  Monthly: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"].map((m, i) => ({
    label: m, Market: 5200000 + i * 90000, "Motor Park": 2100000 + i * 30000, Taxes: 3600000 + i * 60000,
    Shops: 1700000, Slaughterhouse: 980000, "Water Fees": 760000, Other: 540000,
  })),
  Yearly: ["2022", "2023", "2024", "2025", "2026"].map((y, i) => ({
    label: y, Market: 58000000 + i * 3000000, "Motor Park": 24000000 + i * 1200000, Taxes: 41000000 + i * 2000000,
    Shops: 19000000, Slaughterhouse: 11000000, "Water Fees": 8600000, Other: 6100000,
  })),
};

const EXAM_TREND = [
  { year: "2022", pass: 61 }, { year: "2023", pass: 64 }, { year: "2024", pass: 68 },
  { year: "2025", pass: 70 }, { year: "2026", pass: 73 },
];

const INITIAL_COMPLAINTS = [
  { id: "c1", category: "Broken Roads", desc: "Pothole cluster along Yardaje–Karkarku road", ward: "Yardaje", status: "Assigned", dept: "works" },
  { id: "c2", category: "Water Shortage", desc: "Borehole down for 2 weeks", ward: "Suru", status: "Pending", dept: "" },
  { id: "c3", category: "Illegal Dumping", desc: "Waste dumped near central market drain", ward: "Maigatari Central", status: "Assigned", dept: "environment" },
  { id: "c4", category: "Health Emergency", desc: "Shortage of malaria drugs at PHC", ward: "Yandume", status: "Pending", dept: "" },
  { id: "c5", category: "Security", desc: "Reported cattle rustling near border axis", ward: "Yandume", status: "Assigned", dept: "admin" },
  { id: "c6", category: "Electricity", desc: "Transformer fault, 3 wards affected", ward: "Yantumaki", status: "Resolved", dept: "works" },
];

const STAFF = [
  { id: "s1", name: "Zainab Ahmad", dept: "Health", role: "Nurse Supervisor", attendance: "Present", leave: "—" },
  { id: "s2", name: "Umar Kachalla", dept: "Works", role: "Site Engineer", attendance: "Present", leave: "—" },
  { id: "s3", name: "Aisha Bello", dept: "Education", role: "Head Teacher", attendance: "On Leave", leave: "Annual (5d left)" },
  { id: "s4", name: "Yakubu Sani", dept: "Finance", role: "Revenue Officer", attendance: "Present", leave: "—" },
  { id: "s5", name: "Hadiza Musa", dept: "Agriculture", role: "Extension Officer", attendance: "Present", leave: "—" },
  { id: "s6", name: "Idris Tanko", dept: "ICT", role: "Systems Officer", attendance: "Present", leave: "—" },
  { id: "s7", name: "Amina Yusuf", dept: "Social Welfare", role: "Welfare Officer", attendance: "Absent", leave: "Sick (unplanned)" },
  { id: "s8", name: "Garba Isa", dept: "Administration", role: "HR Officer", attendance: "Present", leave: "—" },
];

const INITIAL_VISITORS = [
  { id: "v1", name: "Alh. Danjuma Kolo", purpose: "Contract discussion", officeVisited: "Chairman's Office", timeIn: "09:14", timeOut: "10:02", idNumber: "NIN-4471xxxx" },
  { id: "v2", name: "Mrs. Grace Effiong", purpose: "NGO partnership", officeVisited: "Social Welfare", timeIn: "10:30", timeOut: "—", idNumber: "NIN-8823xxxx" },
  { id: "v3", name: "Hon. Sale Idris", purpose: "Ward report", officeVisited: "Secretary's Office", timeIn: "11:05", timeOut: "11:40", idNumber: "NIN-1190xxxx" },
];

const NOTIFICATIONS = [
  { id: "n1", type: "alert", text: "New security incident reported in Yandume ward", time: "8 min ago" },
  { id: "n2", type: "complaint", text: "3 new citizen complaints awaiting assignment", time: "22 min ago" },
  { id: "n3", type: "approval", text: "Works Dept. budget request pending your approval", time: "1 hr ago" },
  { id: "n4", type: "meeting", text: "Executive Council meeting scheduled for 2:00 PM", time: "2 hr ago" },
  { id: "n5", type: "report", text: "Weekly revenue report is ready", time: "3 hr ago" },
  { id: "n6", type: "complaint", text: "Complaint #c6 marked Resolved by Works Dept.", time: "5 hr ago" },
];

const ROLES = [
  { role: "Chairman", access: "Full Access", view: true, approve: true, budget: true, assign: true, staff: true },
  { role: "Vice Chairman", access: "High", view: true, approve: true, budget: false, assign: true, staff: false },
  { role: "Secretary", access: "High", view: true, approve: false, budget: false, assign: true, staff: true },
  { role: "Directors", access: "Departmental", view: true, approve: false, budget: true, assign: false, staff: true },
  { role: "Department Heads", access: "Departmental", view: true, approve: false, budget: false, assign: false, staff: true },
  { role: "Advisers", access: "Read + Advise", view: true, approve: false, budget: false, assign: false, staff: false },
  { role: "Councillors", access: "Ward-level", view: true, approve: false, budget: false, assign: false, staff: false },
  { role: "ICT Administrator", access: "System", view: true, approve: false, budget: false, assign: false, staff: false },
  { role: "Data Entry Officers", access: "Limited", view: true, approve: false, budget: false, assign: false, staff: false },
  { role: "Public Users", access: "Public Portal Only", view: false, approve: false, budget: false, assign: false, staff: false },
];

const EMERGENCY_CONTACTS = [
  { name: "Police (Divisional HQ)", phone: "0800 100 2001", icon: ShieldAlert },
  { name: "Civil Defence (NSCDC)", phone: "0800 100 2002", icon: ShieldAlert },
  { name: "Immigration (Border Post)", phone: "0800 100 2003", icon: Globe },
  { name: "Fire Service", phone: "0800 100 2004", icon: AlertTriangle },
  { name: "General Hospital Maigatari", phone: "0800 100 2005", icon: HeartPulse },
  { name: "Ambulance Dispatch", phone: "0800 100 2006", icon: PhoneCall },
  { name: "Council of Traditional Leaders", phone: "0800 100 2007", icon: Landmark },
];

const DOCUMENTS = [
  { cat: "Budgets", count: 6, recent: "2026 Approved Budget.pdf" },
  { cat: "Memos", count: 34, recent: "Memo — Fuel Subsidy Allocation.docx" },
  { cat: "Circulars", count: 19, recent: "Circular 12/2026 — Leave Policy.pdf" },
  { cat: "Meeting Minutes", count: 41, recent: "Exco Minutes — 24 Jul 2026.pdf" },
  { cat: "Letters", count: 128, recent: "State Ministry — Road Grant.pdf" },
  { cat: "Contracts", count: 22, recent: "Yardaje Road Contract.pdf" },
  { cat: "Policies", count: 9, recent: "Revenue Collection Policy v3.pdf" },
];

const AI_SUGGESTIONS = [
  "How many projects are ongoing?",
  "Which ward has the most complaints?",
  "Show today's revenue.",
  "List delayed projects.",
  "Summarize security reports.",
];

/* ============================== NAV ============================== */
const NAV = [
  { group: "Overview", items: [{ key: "dashboard", label: "Dashboard", icon: Home }] },
  { group: "Office", items: [
    { key: "chairman", label: "Chairman's Office", icon: Crown },
    { key: "exco", label: "Executive Council", icon: Users },
    { key: "documents", label: "Document Management", icon: FolderOpen },
    { key: "staff", label: "Staff Management", icon: UserCog },
    { key: "visitors", label: "Visitor Management", icon: ClipboardList },
    { key: "notifications", label: "Notification Centre", icon: Bell },
  ]},
  { group: "Governance", items: [
    { key: "departments", label: "Departments", icon: Building2 },
    { key: "wards", label: "Ward Management", icon: MapPin },
    { key: "projects", label: "Project Monitoring", icon: HardHat },
    { key: "complaints", label: "Complaint Centre", icon: MessageSquare },
  ]},
  { group: "Intelligence", items: [
    { key: "security", label: "Security Dashboard", icon: ShieldAlert },
    { key: "revenue", label: "Revenue Dashboard", icon: Wallet },
    { key: "health", label: "Health Dashboard", icon: HeartPulse },
    { key: "education", label: "Education Dashboard", icon: GraduationCap },
    { key: "agriculture", label: "Agriculture Dashboard", icon: Sprout },
    { key: "performance", label: "Performance Dashboard", icon: Gauge },
    { key: "gis", label: "GIS Map", icon: MapIcon },
    { key: "reports", label: "Reports", icon: FileBarChart },
  ]},
  { group: "System", items: [
    { key: "ai", label: "AI Assistant", icon: Bot },
    { key: "emergency", label: "Emergency Centre", icon: PhoneCall },
    { key: "portal", label: "Public Portal", icon: Globe },
    { key: "roles", label: "User Roles", icon: Lock },
  ]},
];
const ALL_ITEMS = NAV.flatMap((g) => g.items);

/* ============================== SHARED UI ============================== */
function Seal({ children, tone = "navy" }) {
  return <span className={`mlg-seal seal-${tone}`}>{children}</span>;
}
function statusTone(status) {
  if (["Completed", "Resolved", "Present", "Calm"].includes(status)) return "forest";
  if (["Ongoing", "Assigned", "Watch", "Pending"].includes(status)) return "amber";
  if (["Delayed", "Alert", "Absent"].includes(status)) return "rust";
  return "navy";
}
function PanelHeader({ eyebrow, title, action }) {
  return (
    <div className="mlg-letterhead">
      <div className="mlg-mono" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", color: "#BE8F3D" }}>{eyebrow}</div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <h1 className="mlg-serif" style={{ fontSize: 28, fontWeight: 600, color: "#10283B", marginTop: 2 }}>{title}</h1>
        {action}
      </div>
    </div>
  );
}
function Panel({ children, className = "" }) {
  return <div className={`mlg-panel ${className}`}>{children}</div>;
}
function StatCard({ icon: Icon, label, value, onClick, tone = "navy" }) {
  const colorMap = { navy: "#10283B", gold: "#BE8F3D", forest: "#2F6B4C", rust: "#A83E2C", amber: "#B07A16" };
  return (
    <div className="mlg-stat-card" onClick={onClick}>
      <div className="mlg-stat-icon" style={{ color: colorMap[tone] || "#10283B" }}>
        <Icon size={20} />
      </div>
      <div className="mlg-stat-value">{value}</div>
      <div className="mlg-stat-label">{label}</div>
    </div>
  );
}
function ProgressBar({ percent, tone = "navy" }) {
  const colorMap = { navy: "#10283B", gold: "#BE8F3D", forest: "#2F6B4C", rust: "#A83E2C", amber: "#B07A16" };
  return (
    <div className="mlg-progress-track">
      <div style={{ width: `${percent}%`, height: "100%", background: colorMap[tone] || "#10283B", borderRadius: 99 }} />
    </div>
  );
}
function Drawer({ open, onClose, title, subtitle, children }) {
  if (!open) return null;
  return (
    <>
      <div className="mlg-drawer-overlay" onClick={onClose} />
      <div className="mlg-drawer">
        <div className="mlg-drawer-header">
          <div className="mlg-drawer-sub">{subtitle}</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div className="mlg-drawer-title">{title}</div>
            <button onClick={onClose} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.7)", cursor: "pointer" }}>
              <X size={20} />
            </button>
          </div>
        </div>
        <div className="mlg-drawer-body">{children}</div>
      </div>
    </>
  );
}
function Row({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderTop: "1px solid #DCD6C4", fontSize: 14 }}>
      <span style={{ color: "#6B7280" }}>{label}</span>
      <span style={{ fontWeight: 500, color: "#10283B", textAlign: "right" }}>{value}</span>
    </div>
  );
}

/* ============================== SECTIONS ============================== */
function DashboardSection({ navigate, now }) {
  const stats = [
    { icon: Users, label: "Population", value: "191,830", key: "wards", tone: "navy" },
    { icon: MapPin, label: "Wards", value: "10", key: "wards", tone: "gold" },
    { icon: GraduationCap, label: "Schools", value: "132", key: "education", tone: "forest" },
    { icon: HeartPulse, label: "Hospitals", value: "18", key: "health", tone: "rust" },
    { icon: Building2, label: "Markets", value: "9", key: "revenue", tone: "amber" },
    { icon: HardHat, label: "Ongoing Projects", value: "14", key: "projects", tone: "navy" },
    { icon: UserCog, label: "Staff Strength", value: "842", key: "staff", tone: "gold" },
    { icon: Wallet, label: "Revenue Today", value: NGN(1240500), key: "revenue", tone: "forest" },
    { icon: ShieldAlert, label: "Security Alerts", value: "3", key: "security", tone: "rust" },
    { icon: MessageSquare, label: "Complaints", value: "27", key: "complaints", tone: "amber" },
  ];
  return (
    <div>
      <Panel className="mb-6">
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <div className="mlg-crest" style={{ width: 64, height: 64, fontSize: 18, flexShrink: 0 }}>MLG</div>
          <div style={{ flex: 1 }}>
            <div className="mlg-mono" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", color: "#BE8F3D" }}>Welcome back</div>
            <h1 className="mlg-serif" style={{ fontSize: 26, fontWeight: 600, color: "#10283B" }}>The Chairman, Maigatari LGA</h1>
            <p style={{ fontSize: 14, color: "#6B7280", marginTop: 2 }}>"Smart Governance, Better Service Delivery."</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2, fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#10283B" }}><Clock3 size={14} style={{ color: "#BE8F3D" }} />{now.toLocaleTimeString()}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#6B7280" }}><CalendarIcon size={14} style={{ color: "#BE8F3D" }} />{now.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#6B7280" }}><CloudSun size={14} style={{ color: "#BE8F3D" }} />32°C, clear skies</span>
          </div>
        </div>
      </Panel>

      <div className="mlg-stats-grid">
        {stats.map((s) => (
          <StatCard key={s.label} icon={s.icon} label={s.label} value={s.value} onClick={() => navigate(s.key)} tone={s.tone} />
        ))}
      </div>

      <div style={{ fontSize: 11, color: "#9CA3AF", fontStyle: "italic", marginTop: 8 }}>
        Sample data shown for demonstration — connect a live database to populate real figures.
      </div>
    </div>
  );
}

function ChairmanSection() {
  const [tab, setTab] = useState("Briefing");
  const tabs = ["Briefing", "Schedule", "Minutes", "Correspondence", "Decisions", "Speeches"];
  const schedule = [
    { time: "09:00", title: "Security briefing with DPO" },
    { time: "11:00", title: "Meeting — Yardaje road contractor" },
    { time: "13:00", title: "Executive Council meeting" },
    { time: "15:30", title: "Courtesy visit — State Ministry of Works" },
  ];
  const minutes = ["Exco Minutes — 24 Jul 2026", "Exco Minutes — 17 Jul 2026", "Budget Review — 10 Jul 2026"];
  const correspondence = [
    { from: "State Ministry of Finance", subject: "Q3 Allocation Notice", status: "Pending" },
    { from: "NGO Partner — WaterAid", subject: "Borehole MOU Draft", status: "Assigned" },
    { from: "Community Leaders, Yandume", subject: "Security Concern Letter", status: "Resolved" },
  ];
  const decisions = ["Approved emergency drug supply for 3 PHCs", "Directed Works Dept. to expedite Yardaje road", "Approved 2026 school feeding budget increase"];
  const speeches = ["Independence Day Address — Oct 2025", "Budget Presentation Speech — Jan 2026", "Flag-off: Solar Borehole Project — Mar 2026"];

  return (
    <div>
      <PanelHeader eyebrow="Office of the Chairman" title="Chairman's Office" />
      <div className="mlg-tabs">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`mlg-tab ${tab === t ? "active" : ""}`}>
            {t}
          </button>
        ))}
      </div>
      <Panel>
        {tab === "Briefing" && (
          <p style={{ fontSize: 14, lineHeight: 1.7, color: "#4B5563" }}>
            Today's briefing: revenue collection is on target at 94% of the daily projection. Two security
            watch-list items remain open in Yandume and Yardaje wards. The Works Department reports the
            Yardaje–Karkarku road is behind schedule; a contractor review meeting is set for 11:00. Health
            Department confirms drug stock has been replenished at all affected PHCs.
          </p>
        )}
        {tab === "Schedule" && (
          <div style={{ borderTop: "1px solid #DCD6C4" }}>
            {schedule.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "10px 0", borderBottom: "1px solid #DCD6C4", fontSize: 14 }}>
                <span className="mlg-mono" style={{ color: "#BE8F3D", width: 56, flexShrink: 0 }}>{s.time}</span>
                <span style={{ color: "#10283B" }}>{s.title}</span>
              </div>
            ))}
          </div>
        )}
        {tab === "Minutes" && (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {minutes.map((m, i) => <li key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", fontSize: 14, color: "#10283B" }}><FileText size={14} style={{ color: "#BE8F3D" }} />{m}</li>)}
          </ul>
        )}
        {tab === "Correspondence" && (
          <div>
            {correspondence.map((c, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: "1px solid #DCD6C4", fontSize: 14 }}>
                <div><div style={{ fontWeight: 500, color: "#10283B" }}>{c.subject}</div><div style={{ fontSize: 12, color: "#6B7280" }}>{c.from}</div></div>
                <Seal tone={statusTone(c.status)}>{c.status}</Seal>
              </div>
            ))}
          </div>
        )}
        {tab === "Decisions" && (
          <ul style={{ paddingLeft: 20, margin: 0 }}>
            {decisions.map((d, i) => <li key={i} style={{ fontSize: 14, color: "#10283B", padding: "4px 0" }}>{d}</li>)}
          </ul>
        )}
        {tab === "Speeches" && (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {speeches.map((s, i) => <li key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", fontSize: 14, color: "#10283B" }}><Radio size={14} style={{ color: "#BE8F3D" }} />{s}</li>)}
          </ul>
        )}
      </Panel>
    </div>
  );
}

function ExcoSection() {
  const [sel, setSel] = useState(null);
  const person = EXCO.find((e) => e.id === sel);
  return (
    <div>
      <PanelHeader eyebrow="Leadership" title="Executive Council" />
      <div className="mlg-grid-3">
        {EXCO.map((e) => (
          <button key={e.id} onClick={() => setSel(e.id)} className="mlg-panel" style={{ textAlign: "left", cursor: "pointer", transition: "transform 0.2s" }}>
            <div style={{ width: 48, height: 48, borderRadius: 999, background: "#10283B", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontFamily: "'Fraunces', serif", marginBottom: 12 }}>
              {e.name.split(" ").map((n) => n[0]).slice(-2).join("")}
            </div>
            <div style={{ fontWeight: 500, color: "#10283B", fontSize: 14 }}>{e.name}</div>
            <div style={{ fontSize: 12, color: "#BE8F3D" }}>{e.role}</div>
          </button>
        ))}
      </div>
      <Drawer open={!!sel} onClose={() => setSel(null)} subtitle="Executive Council Profile" title={person?.name}>
        {person && (
          <div>
            <div style={{ color: "#BE8F3D", fontSize: 14, fontWeight: 500, marginBottom: 16 }}>{person.role}</div>
            <Row label="Phone" value={person.phone} />
            <Row label="Email" value={person.email} />
            <Row label="Reports Filed" value={person.reports} />
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.05em", color: "#6B7280", marginBottom: 4 }}>Responsibilities</div>
              <p style={{ fontSize: 14, color: "#10283B", lineHeight: 1.6 }}>{person.resp}</p>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}

function DepartmentsSection() {
  const [sel, setSel] = useState(null);
  const dept = DEPARTMENTS.find((d) => d.id === sel);
  return (
    <div>
      <PanelHeader eyebrow="Governance" title="Departments" />
      <div className="mlg-grid-3">
        {DEPARTMENTS.map((d) => (
          <button key={d.id} onClick={() => setSel(d.id)} className="mlg-panel" style={{ textAlign: "left", cursor: "pointer" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontWeight: 500, color: "#10283B", fontSize: 14 }}>{d.name}</span>
              <span className="mlg-mono" style={{ fontSize: 12, color: "#BE8F3D" }}>{d.score}%</span>
            </div>
            <ProgressBar percent={d.score} tone={d.score > 80 ? "forest" : d.score > 65 ? "gold" : "rust"} />
            <div style={{ fontSize: 12, color: "#6B7280", marginTop: 8 }}>{d.staff} staff · {d.projects} projects</div>
          </button>
        ))}
      </div>
      <Drawer open={!!dept} onClose={() => setSel(null)} subtitle="Department Profile" title={dept?.name}>
        {dept && (
          <div>
            <Row label="Head of Department" value={dept.head} />
            <Row label="Staff" value={dept.staff} />
            <Row label="Budget" value={NGN(dept.budget)} />
            <Row label="Active Projects" value={dept.projects} />
            <Row label="Performance Score" value={`${dept.score}%`} />
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.05em", color: "#6B7280", marginBottom: 4 }}>Monthly Report</div>
              <p style={{ fontSize: 14, color: "#10283B", lineHeight: 1.6 }}>
                {dept.name} recorded steady progress this month with {dept.projects} active project(s) and a
                performance score of {dept.score}%. Budget utilization remains within approved limits.
              </p>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}

function WardsSection() {
  const [sel, setSel] = useState(null);
  const ward = WARDS.find((w) => w.id === sel);
  return (
    <div>
      <PanelHeader eyebrow="Governance" title="Ward Management" />
      <div className="mlg-grid-3">
        {WARDS.map((w) => (
          <button key={w.id} onClick={() => setSel(w.id)} className="mlg-panel" style={{ textAlign: "left", cursor: "pointer" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <span style={{ fontWeight: 500, color: "#10283B", fontSize: 14 }}>{w.name}</span>
              <Seal tone={statusTone(w.security)}>{w.security}</Seal>
            </div>
            <div style={{ fontSize: 12, color: "#6B7280" }}>Pop. {w.population.toLocaleString()} · {w.projects} projects</div>
          </button>
        ))}
      </div>
      <Drawer open={!!ward} onClose={() => setSel(null)} subtitle="Ward Profile" title={ward?.name}>
        {ward && (
          <div>
            <Row label="Population" value={ward.population.toLocaleString()} />
            <Row label="Councillor" value={ward.councillor} />
            <Row label="Village Heads" value={ward.villageHeads} />
            <Row label="Schools" value={ward.schools} />
            <Row label="Health Centres" value={ward.health} />
            <Row label="Markets" value={ward.markets} />
            <Row label="Water Points" value={ward.water} />
            <Row label="Ongoing Projects" value={ward.projects} />
            <Row label="Security Situation" value={<Seal tone={statusTone(ward.security)}>{ward.security}</Seal>} />
          </div>
        )}
      </Drawer>
    </div>
  );
}

function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const statuses = ["All", "Planned", "Ongoing", "Completed", "Delayed"];
  const rows = PROJECTS.filter((p) => filter === "All" || p.status === filter);
  return (
    <div>
      <PanelHeader eyebrow="Governance" title="Project Monitoring" />
      <div className="mlg-tabs">
        {statuses.map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`mlg-tab ${filter === s ? "active" : ""}`}>
            {s}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {rows.map((p) => (
          <Panel key={p.id}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
              <div>
                <div style={{ fontWeight: 500, color: "#10283B", fontSize: 14 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "#6B7280" }}>{p.contractor} · {p.ward}</div>
              </div>
              <Seal tone={statusTone(p.status)}>{p.status}</Seal>
            </div>
            <ProgressBar percent={p.percent} tone={p.status === "Delayed" ? "rust" : p.status === "Completed" ? "forest" : "gold"} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6B7280", marginTop: 8 }}>
              <span>{NGN(p.budget)}</span>
              <span>{p.percent}% complete</span>
              <span>Expected: {p.expected}</span>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}

function SecuritySection() {
  const incidents = [
    { text: "Suspicious movement reported near border axis", ward: "Yandume", severity: "rust" },
    { text: "Market pickpocketing complaint", ward: "Maigatari Central", severity: "amber" },
    { text: "Cattle rustling attempt foiled by vigilante group", ward: "Yardaje", severity: "amber" },
  ];
  const missing = ["Musa, age 14 — last seen Yankuzo market"];
  const wanted = ["Unidentified male — motorcycle theft, Suru ward"];
  return (
    <div>
      <PanelHeader eyebrow="Intelligence" title="Security Dashboard" />
      <div className="mlg-grid-2">
        <Panel>
          <h3 className="mlg-serif" style={{ fontSize: 18, color: "#10283B", marginBottom: 12 }}>Daily Incident Reports</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {incidents.map((i, idx) => (
              <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 14 }}>
                <Seal tone={i.severity}>{i.ward}</Seal>
                <span style={{ color: "#10283B" }}>{i.text}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel>
          <h3 className="mlg-serif" style={{ fontSize: 18, color: "#10283B", marginBottom: 12 }}>Border Monitoring</h3>
          <Row label="Active Border Posts" value="3" />
          <Row label="Checks Today" value="212" />
          <Row label="Flagged Entries" value="4" />
        </Panel>
        <Panel>
          <h3 className="mlg-serif" style={{ fontSize: 18, color: "#10283B", marginBottom: 12 }}>Missing Persons</h3>
          {missing.map((m, i) => <div key={i} style={{ fontSize: 14, color: "#10283B", padding: "4px 0" }}>{m}</div>)}
        </Panel>
        <Panel>
          <h3 className="mlg-serif" style={{ fontSize: 18, color: "#10283B", marginBottom: 12 }}>Wanted Persons</h3>
          {wanted.map((m, i) => <div key={i} style={{ fontSize: 14, color: "#10283B", padding: "4px 0" }}>{m}</div>)}
        </Panel>
      </div>
    </div>
  );
}

function RevenueSection() {
  const [period, setPeriod] = useState("Monthly");
  const data = REVENUE_PERIODS[period];
  const total = data.reduce((sum, d) => sum + REVENUE_SOURCES.reduce((s, k) => s + d[k], 0), 0);
  return (
    <div>
      <PanelHeader eyebrow="Intelligence" title="Revenue Dashboard"
        action={
          <div className="mlg-tabs" style={{ marginBottom: 0 }}>
            {Object.keys(REVENUE_PERIODS).map((p) => (
              <button key={p} onClick={() => setPeriod(p)} className={`mlg-tab ${period === p ? "active" : ""}`}>
                {p}
              </button>
            ))}
          </div>
        } />
      <div className="mlg-stats-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        <StatCard icon={Wallet} label={`Total (${period})`} value={NGN(Math.round(total))} tone="navy" />
        <StatCard icon={TrendingUp} label="Top Source" value="Market" tone="gold" />
        <StatCard icon={CheckCircle2} label="Collection Rate" value="94%" tone="forest" />
      </div>
      <Panel>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#DCD6C4" />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#6b7280" }} />
            <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} />
            <Tooltip formatter={(v) => NGN(Math.round(v))} contentStyle={{ fontSize: 12, fontFamily: "IBM Plex Mono" }} />
            <Bar dataKey="Market" stackId="a" fill="#10283B" />
            <Bar dataKey="Motor Park" stackId="a" fill="#2F6B4C" />
            <Bar dataKey="Taxes" stackId="a" fill="#BE8F3D" />
            <Bar dataKey="Shops" stackId="a" fill="#A83E2C" />
            <Bar dataKey="Slaughterhouse" stackId="a" fill="#7A8FA6" />
            <Bar dataKey="Water Fees" stackId="a" fill="#C9BB93" />
            <Bar dataKey="Other" stackId="a" fill="#3E4C59" />
          </BarChart>
        </ResponsiveContainer>
      </Panel>
    </div>
  );
}

function HealthSection() {
  return (
    <div>
      <PanelHeader eyebrow="Intelligence" title="Health Dashboard" />
      <div className="mlg-stats-grid" style={{ gridTemplateColumns: "repeat(6, 1fr)" }}>
        <StatCard icon={HeartPulse} label="PHCs" value="18" tone="rust" />
        <StatCard icon={CheckCircle2} label="Immunization" value="78%" tone="forest" />
        <StatCard icon={Users} label="Maternal Health" value="64%" tone="gold" />
        <StatCard icon={Users} label="Child Health" value="71%" tone="navy" />
        <StatCard icon={AlertTriangle} label="Surveillance Alerts" value="2" tone="amber" />
        <StatCard icon={PhoneCall} label="Ambulances" value="4" tone="rust" />
      </div>
      <Panel>
        <h3 className="mlg-serif" style={{ fontSize: 18, color: "#10283B", marginBottom: 16 }}>Drug Availability by PHC</h3>
        {["Maigatari Central PHC", "Yankuzo PHC", "Suru PHC", "Yandume PHC"].map((p, i) => {
          const pct = [88, 92, 61, 45][i];
          return (
            <div key={p} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: "#10283B" }}>{p}</span>
                <span style={{ color: "#6B7280" }}>{pct}%</span>
              </div>
              <ProgressBar percent={pct} tone={pct > 70 ? "forest" : pct > 50 ? "gold" : "rust"} />
            </div>
          );
        })}
      </Panel>
    </div>
  );
}

function EducationSection() {
  return (
    <div>
      <PanelHeader eyebrow="Intelligence" title="Education Dashboard" />
      <div className="mlg-stats-grid" style={{ gridTemplateColumns: "repeat(5, 1fr)" }}>
        <StatCard icon={GraduationCap} label="Primary Schools" value="96" tone="navy" />
        <StatCard icon={Users} label="Teachers" value="612" tone="gold" />
        <StatCard icon={Users} label="Pupils" value="28,430" tone="forest" />
        <StatCard icon={CheckCircle2} label="School Feeding" value="82%" tone="rust" />
        <StatCard icon={CheckCircle2} label="Attendance" value="88%" tone="amber" />
      </div>
      <Panel>
        <h3 className="mlg-serif" style={{ fontSize: 18, color: "#10283B", marginBottom: 16 }}>Examination Pass Rate Trend</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={EXAM_TREND}>
            <CartesianGrid strokeDasharray="3 3" stroke="#DCD6C4" />
            <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#6b7280" }} />
            <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} domain={[50, 85]} />
            <Tooltip contentStyle={{ fontSize: 12, fontFamily: "IBM Plex Mono" }} />
            <Line type="monotone" dataKey="pass" stroke="#BE8F3D" strokeWidth={2.5} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </Panel>
    </div>
  );
}

function AgricultureSection() {
  return (
    <div>
      <PanelHeader eyebrow="Intelligence" title="Agriculture Dashboard" />
      <div className="mlg-stats-grid" style={{ gridTemplateColumns: "repeat(6, 1fr)" }}>
        <StatCard icon={Sprout} label="Farmers" value="12,400" tone="forest" />
        <StatCard icon={Users} label="Cooperatives" value="46" tone="gold" />
        <StatCard icon={CheckCircle2} label="Fertilizer Distributed" value="3,200 bags" tone="navy" />
        <StatCard icon={TrendingUp} label="Irrigation Coverage" value="34%" tone="amber" />
        <StatCard icon={Sprout} label="Livestock" value="58,000" tone="forest" />
        <StatCard icon={HeartPulse} label="Vet Visits / mo" value="210" tone="rust" />
      </div>
    </div>
  );
}

function ComplaintsSection() {
  const [complaints, setComplaints] = useState(INITIAL_COMPLAINTS);
  const assign = (id, dept) => setComplaints((prev) => prev.map((c) => (c.id === id ? { ...c, dept, status: dept ? "Assigned" : "Pending" } : c)));
  return (
    <div>
      <PanelHeader eyebrow="Governance" title="Complaint Centre" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {complaints.map((c) => (
          <Panel key={c.id}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <div>
                <div style={{ fontWeight: 500, color: "#10283B", fontSize: 14 }}>{c.category} — {c.ward}</div>
                <div style={{ fontSize: 12, color: "#6B7280" }}>{c.desc}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Seal tone={statusTone(c.status)}>{c.status}</Seal>
                <select value={c.dept} onChange={(e) => assign(c.id, e.target.value)}
                  style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, background: "#F1EEE1", border: "1px solid #DCD6C4", borderRadius: 4, padding: "4px 8px", outline: "none" }}>
                  <option value="">Assign department…</option>
                  {DEPARTMENTS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}

function DocumentsSection() {
  return (
    <div>
      <PanelHeader eyebrow="Office" title="Document Management" />
      <div className="mlg-grid-3">
        {DOCUMENTS.map((d) => (
          <Panel key={d.cat}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontWeight: 500, color: "#10283B", fontSize: 14 }}>{d.cat}</span>
              <span className="mlg-mono" style={{ fontSize: 12, color: "#BE8F3D" }}>{d.count}</span>
            </div>
            <div style={{ fontSize: 12, color: "#6B7280", display: "flex", alignItems: "center", gap: 6 }}>
              <FileText size={12} style={{ flexShrink: 0 }} />{d.recent}
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}

function StaffSection() {
  const [q, setQ] = useState("");
  const rows = STAFF.filter((s) => (s.name + s.dept + s.role).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PanelHeader eyebrow="Office" title="Staff Management"
        action={
          <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#F1EEE1", borderRadius: 6, padding: "4px 12px" }}>
            <Search size={14} style={{ color: "#6B7280" }} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="search staff…" style={{ background: "transparent", border: "none", outline: "none", fontSize: 12, padding: "6px 0", width: 120 }} />
          </div>
        } />
      <Panel className="mlg-table-wrap">
        <table className="mlg-table">
          <thead>
            <tr>
              <th>Name</th><th>Department</th><th>Role</th><th>Attendance</th><th>Leave</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id}>
                <td style={{ fontWeight: 500, color: "#10283B" }}>{s.name}</td>
                <td style={{ color: "#4B5563" }}>{s.dept}</td>
                <td style={{ color: "#4B5563" }}>{s.role}</td>
                <td><Seal tone={statusTone(s.attendance)}>{s.attendance}</Seal></td>
                <td style={{ color: "#6B7280", fontSize: 12 }}>{s.leave}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

function VisitorsSection() {
  const [visitors, setVisitors] = useState(INITIAL_VISITORS);
  const [form, setForm] = useState({ name: "", purpose: "", officeVisited: "" });
  const add = () => {
    if (!form.name.trim()) return;
    setVisitors((prev) => [...prev, { id: "v" + Date.now(), ...form, timeIn: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), timeOut: "—", idNumber: "—" }]);
    setForm({ name: "", purpose: "", officeVisited: "" });
  };
  return (
    <div>
      <PanelHeader eyebrow="Office" title="Visitor Management" />
      <Panel className="mlg-table-wrap" style={{ marginBottom: 16 }}>
        <table className="mlg-table">
          <thead>
            <tr>
              <th>Visitor</th><th>Purpose</th><th>Office</th><th>Time In</th><th>Time Out</th>
            </tr>
          </thead>
          <tbody>
            {visitors.map((v) => (
              <tr key={v.id}>
                <td style={{ fontWeight: 500, color: "#10283B" }}>{v.name}</td>
                <td style={{ color: "#4B5563" }}>{v.purpose}</td>
                <td style={{ color: "#4B5563" }}>{v.officeVisited}</td>
                <td className="mlg-mono" style={{ fontSize: 12 }}>{v.timeIn}</td>
                <td className="mlg-mono" style={{ fontSize: 12 }}>{v.timeOut}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <Panel>
        <h3 className="mlg-serif" style={{ fontSize: 18, color: "#10283B", marginBottom: 12 }}>Log New Visitor</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" style={{ background: "#F1EEE1", border: "1px solid #DCD6C4", borderRadius: 4, padding: "8px 12px", fontSize: 12, outline: "none" }} />
          <input value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} placeholder="Purpose of visit" style={{ background: "#F1EEE1", border: "1px solid #DCD6C4", borderRadius: 4, padding: "8px 12px", fontSize: 12, outline: "none" }} />
          <input value={form.officeVisited} onChange={(e) => setForm({ ...form, officeVisited: e.target.value })} placeholder="Office to visit" style={{ background: "#F1EEE1", border: "1px solid #DCD6C4", borderRadius: 4, padding: "8px 12px", fontSize: 12, outline: "none" }} />
        </div>
        <button onClick={add} className="mlg-btn mlg-btn-primary" style={{ marginTop: 12 }}>Log Visitor</button>
      </Panel>
    </div>
  );
}

function NotificationsSection() {
  const [read, setRead] = useState(new Set());
  const toggle = (id) => setRead((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toneFor = (type) => ({ alert: "rust", complaint: "amber", approval: "gold", meeting: "navy", report: "forest" }[type] || "navy");
  return (
    <div>
      <PanelHeader eyebrow="Office" title="Notification Centre" />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {NOTIFICATIONS.map((n) => (
          <button key={n.id} onClick={() => toggle(n.id)} className="mlg-panel" style={{ width: "100%", textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, opacity: read.has(n.id) ? 0.5 : 1, cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Bell size={16} style={{ color: { rust: "#A83E2C", amber: "#B07A16", gold: "#BE8F3D", navy: "#10283B", forest: "#2F6B4C" }[toneFor(n.type)] || "#10283B", flexShrink: 0 }} />
              <span style={{ fontSize: 14, color: "#10283B" }}>{n.text}</span>
            </div>
            <span className="mlg-mono" style={{ fontSize: 10, color: "#9CA3AF", flexShrink: 0 }}>{n.time}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function PerformanceSection() {
  const ranked = [...DEPARTMENTS].sort((a, b) => b.score - a.score);
  return (
    <div>
      <PanelHeader eyebrow="Intelligence" title="Performance Dashboard" />
      <div className="mlg-stats-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
        <StatCard icon={HardHat} label="Projects Completed" value="9" tone="forest" />
        <StatCard icon={Wallet} label="Revenue Generated (YTD)" value="₦168.4M" tone="gold" />
        <StatCard icon={CheckCircle2} label="Complaints Resolved" value="61%" tone="navy" />
        <StatCard icon={Users} label="Staff Attendance" value="91%" tone="amber" />
      </div>
      <Panel>
        <h3 className="mlg-serif" style={{ fontSize: 18, color: "#10283B", marginBottom: 16 }}>Department Ranking</h3>
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={ranked} layout="vertical" margin={{ left: 30 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#DCD6C4" />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#6b7280" }} />
            <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 10, fill: "#374151" }} />
            <Tooltip contentStyle={{ fontSize: 12, fontFamily: "IBM Plex Mono" }} />
            <Bar dataKey="score" fill="#10283B" radius={[0, 3, 3, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Panel>
    </div>
  );
}

function GisSection() {
  const [sel, setSel] = useState(null);
  const pins = [
    { id: "g1", x: 30, y: 40, label: "Maigatari Central Market", type: "Market" },
    { id: "g2", x: 55, y: 25, label: "Yankuzo PHC", type: "Health" },
    { id: "g3", x: 70, y: 55, label: "Yardaje Road Works", type: "Project" },
    { id: "g4", x: 20, y: 70, label: "Suru Borehole Cluster", type: "Water" },
    { id: "g5", x: 82, y: 30, label: "Border Security Post", type: "Security" },
    { id: "g6", x: 45, y: 65, label: "Yantumaki Model School", type: "School" },
  ];
  const colorFor = { Market: "#BE8F3D", Health: "#A83E2C", Project: "#10283B", Water: "#2F6B4C", Security: "#7A8FA6", School: "#8B5E9C" };
  return (
    <div>
      <PanelHeader eyebrow="Intelligence" title="GIS Map" />
      <Panel>
        <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", borderRadius: 6, overflow: "hidden", background: "linear-gradient(135deg,#E4DFCE,#D8D2BC)" }}>
          <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.3 }} viewBox="0 0 100 100" preserveAspectRatio="none">
            {Array.from({ length: 9 }).map((_, i) => <line key={"v" + i} x1={i * 12.5} y1="0" x2={i * 12.5} y2="100" stroke="#10283B" strokeWidth="0.2" />)}
            {Array.from({ length: 6 }).map((_, i) => <line key={"h" + i} x1="0" y1={i * 20} x2="100" y2={i * 20} stroke="#10283B" strokeWidth="0.2" />)}
          </svg>
          {pins.map((p) => (
            <button key={p.id} onClick={() => setSel(p)} style={{ left: `${p.x}%`, top: `${p.y}%`, background: colorFor[p.type] }}
              className="absolute w-3.5 h-3.5 rounded-full border-2 border-white shadow -translate-x-1/2 -translate-y-1/2 hover:scale-125 transition-transform" />
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 12 }}>
          {Object.entries(colorFor).map(([k, c]) => (
            <span key={k} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#6B7280" }}>
              <span style={{ width: 10, height: 10, borderRadius: "100%", display: "inline-block", background: c }} />{k}
            </span>
          ))}
        </div>
        {sel && (
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #DCD6C4", fontSize: 14 }}>
            <span style={{ fontWeight: 500, color: "#10283B" }}>{sel.label}</span>
            <span style={{ color: "#6B7280" }}> — {sel.type}</span>
          </div>
        )}
      </Panel>
    </div>
  );
}

function ReportsSection() {
  const [type, setType] = useState("Weekly");
  const [status, setStatus] = useState("");
  const generate = (fmt) => {
    setStatus(`Generating ${type} report as ${fmt}…`);
    setTimeout(() => setStatus(`${type} report ready — download would start (${fmt}).`), 900);
  };
  return (
    <div>
      <PanelHeader eyebrow="Intelligence" title="Reports" />
      <Panel>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.05em", color: "#6B7280", marginBottom: 6 }}>Report period</div>
          <div className="mlg-tabs" style={{ marginBottom: 0 }}>
            {["Daily", "Weekly", "Monthly", "Quarterly", "Annual"].map((t) => (
              <button key={t} onClick={() => setType(t)} className={`mlg-tab ${type === t ? "active" : ""}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.05em", color: "#6B7280", marginBottom: 6 }}>Export as</div>
          <div style={{ display: "flex", gap: 8 }}>
            {["PDF", "Excel", "Word"].map((f) => (
              <button key={f} onClick={() => generate(f)} className="mlg-btn mlg-btn-primary" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Download size={14} />{f}
              </button>
            ))}
          </div>
        </div>
        {status && <div className="mlg-mono" style={{ marginTop: 12, fontSize: 12, color: "#BE8F3D" }}>{status}</div>}
      </Panel>
    </div>
  );
}

function PortalSection() {
  return (
    <div>
      <PanelHeader eyebrow="System" title="Public Portal" action={<Seal tone="forest">Public-facing preview</Seal>} />
      <div className="mlg-grid-2">
        <Panel>
          <h3 className="mlg-serif" style={{ fontSize: 18, color: "#10283B", marginBottom: 12 }}>Approved Projects</h3>
          {PROJECTS.filter((p) => p.status !== "Planned").slice(0, 4).map((p) => (
            <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderTop: "1px solid #DCD6C4", fontSize: 14 }}>
              <span style={{ color: "#10283B" }}>{p.name}</span>
              <Seal tone={statusTone(p.status)}>{p.status}</Seal>
            </div>
          ))}
        </Panel>
        <Panel>
          <h3 className="mlg-serif" style={{ fontSize: 18, color: "#10283B", marginBottom: 12 }}>Resident Services</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, fontSize: 12 }}>
            {["Track Project Progress", "Read News & Announcements", "Download Forms", "Submit a Complaint", "Apply for a Permit", "View LG News"].map((s) => (
              <div key={s} style={{ background: "#F1EEE1", borderRadius: 4, padding: "12px", color: "#10283B", textAlign: "center" }}>{s}</div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function RolesSection() {
  const cols = [["view", "View"], ["approve", "Approve"], ["budget", "Edit Budget"], ["assign", "Assign Complaints"], ["staff", "Manage Staff"]];
  return (
    <div>
      <PanelHeader eyebrow="System" title="User Roles" />
      <Panel className="mlg-table-wrap">
        <table className="mlg-table">
          <thead>
            <tr>
              <th>Role</th><th>Access Level</th>
              {cols.map(([k, l]) => <th key={k} style={{ textAlign: "center" }}>{l}</th>)}
            </tr>
          </thead>
          <tbody>
            {ROLES.map((r) => (
              <tr key={r.role}>
                <td style={{ fontWeight: 500, color: "#10283B" }}>{r.role}</td>
                <td style={{ color: "#6B7280", fontSize: 12 }}>{r.access}</td>
                {cols.map(([k]) => (
                  <td key={k} style={{ textAlign: "center" }}>{r[k] ? <CheckCircle2 size={16} style={{ color: "#2F6B4C", display: "inline" }} /> : <span style={{ color: "#D1D5DB" }}>—</span>}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

function EmergencySection() {
  return (
    <div>
      <PanelHeader eyebrow="System" title="Emergency Centre" />
      <div className="mlg-grid-3">
        {EMERGENCY_CONTACTS.map((c) => (
          <Panel key={c.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <c.icon size={18} style={{ color: "#A83E2C", flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 500, color: "#10283B", fontSize: 13 }}>{c.name}</div>
                <div className="mlg-mono" style={{ fontSize: 12, color: "#6B7280" }}>{c.phone}</div>
              </div>
            </div>
            <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="mlg-btn" style={{ background: "#A83E2C", color: "white", padding: "6px 14px", fontSize: 10, flexShrink: 0 }}>Call</a>
          </Panel>
        ))}
      </div>
    </div>
  );
}

function AiSection() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Good day, Chairman. I can answer questions about projects, revenue, wards, security and more. What would you like to know?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const CONTEXT = `You are the AI Assistant embedded in the Maigatari Local Government Virtual Office (MLGVO), speaking to the Chairman. Answer briefly and helpfully using this sample dataset when relevant:
Departments: ${DEPARTMENTS.map((d) => `${d.name} (score ${d.score}%, ${d.projects} projects, budget ${NGN(d.budget)})`).join("; ")}.
Wards: ${WARDS.map((w) => `${w.name} (pop ${w.population}, security ${w.security}, ${w.projects} projects)`).join("; ")}.
Projects: ${PROJECTS.map((p) => `${p.name} - ${p.status}, ${p.percent}% complete, budget ${NGN(p.budget)}, ward ${p.ward}`).join("; ")}.
Complaints: ${INITIAL_COMPLAINTS.map((c) => `${c.category} in ${c.ward} - ${c.status}`).join("; ")}.
Revenue today: ${NGN(1240500)}. Population: 191,830. Wards: 10. Schools: 132. Hospitals/PHCs: 18. Security alerts: 3.
Keep answers concise (2-4 sentences), specific, and grounded only in the data given above. If asked to draft a speech or briefing, write a short one.`;

  const send = async (text) => {
    const q = text ?? input;
    if (!q.trim() || loading) return;
    const next = [...messages, { role: "user", text: q }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: CONTEXT,
          messages: next.map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.text })),
        }),
      });
      const data = await resp.json();
      const reply = data?.content?.find((c) => c.type === "text")?.text || "I couldn't generate a response just now.";
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch (e) {
      setMessages((prev) => [...prev, { role: "assistant", text: "Something went wrong reaching the assistant. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PanelHeader eyebrow="System" title="AI Assistant" />
      <Panel style={{ display: "flex", flexDirection: "column", height: 520 }}>
        <div style={{ flex: 1, overflowY: "auto", paddingRight: 4, display: "flex", flexDirection: "column", gap: 12 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ maxWidth: "85%", alignSelf: m.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{ padding: "8px 14px", borderRadius: 6, fontSize: 14, background: m.role === "user" ? "#10283B" : "#F1EEE1", color: m.role === "user" ? "white" : "#10283B" }}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && <div className="mlg-mono" style={{ fontSize: 12, color: "#9CA3AF" }}>Assistant is thinking…</div>}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12, marginBottom: 8 }}>
          {AI_SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => send(s)} style={{ fontSize: 11, background: "#F1EEE1", border: "none", padding: "6px 14px", borderRadius: 4, color: "#4B5563", cursor: "pointer" }}>
              {s}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: "1px solid #DCD6C4" }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask the assistant…" style={{ flex: 1, background: "#F1EEE1", border: "1px solid #DCD6C4", borderRadius: 6, padding: "8px 12px", fontSize: 14, outline: "none" }} />
          <button onClick={() => send()} className="mlg-btn mlg-btn-primary" style={{ padding: "8px 16px" }}><Send size={16} /></button>
        </div>
      </Panel>
    </div>
  );
}

/* ============================== APP ============================== */
export default function MLGVOApp() {
  const [active, setActive] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const navigate = (key) => { setActive(key); setMobileOpen(false); };

  const SECTIONS = {
    dashboard: <DashboardSection navigate={navigate} now={now} />,
    chairman: <ChairmanSection />,
    exco: <ExcoSection />,
    departments: <DepartmentsSection />,
    wards: <WardsSection />,
    projects: <ProjectsSection />,
    security: <SecuritySection />,
    revenue: <RevenueSection />,
    health: <HealthSection />,
    education: <EducationSection />,
    agriculture: <AgricultureSection />,
    complaints: <ComplaintsSection />,
    documents: <DocumentsSection />,
    staff: <StaffSection />,
    visitors: <VisitorsSection />,
    notifications: <NotificationsSection />,
    ai: <AiSection />,
    performance: <PerformanceSection />,
    gis: <GisSection />,
    emergency: <EmergencySection />,
    reports: <ReportsSection />,
    portal: <PortalSection />,
    roles: <RolesSection />,
  };

  const currentLabel = ALL_ITEMS.find((i) => i.key === active)?.label;

  return (
    <div className="mlg-root">
      <style>{STYLE}</style>

      {/* Sidebar */}
      <aside className={`mlg-sidebar ${mobileOpen ? "open" : ""}`}>
        <div style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 12, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div className="mlg-crest" style={{ width: 40, height: 40, fontSize: 14, flexShrink: 0 }}>MLG</div>
          <div>
            <div style={{ color: "white", fontFamily: "'Fraunces', serif", fontSize: 15, lineHeight: 1.2 }}>Maigatari LG</div>
            <div className="mlg-mono" style={{ fontSize: 10, color: "#8FA3B3", textTransform: "uppercase", letterSpacing: "0.05em" }}>Virtual Office</div>
          </div>
        </div>
        <nav style={{ padding: "12px 12px" }}>
          {NAV.map((g) => (
            <div key={g.group} style={{ marginBottom: 16 }}>
              <div className="mlg-mono" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", color: "#5F7688", padding: "0 8px", marginBottom: 4 }}>{g.group}</div>
              {g.items.map((it) => (
                <button key={it.key} onClick={() => navigate(it.key)}
                  className={`mlg-navitem ${active === it.key ? "active" : ""}`}>
                  <it.icon size={16} style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 13 }}>{it.label}</span>
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      {mobileOpen && <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 90 }} onClick={() => setMobileOpen(false)} />}

      {/* Main Content */}
      <div className="mlg-main">
        {/* Mobile Header */}
        <div className="mlg-mobile-header" style={{ background: "#10283B", padding: "12px 16px", display: "none", alignItems: "center", gap: 12, marginBottom: 16, borderRadius: 6 }}>
          <button onClick={() => setMobileOpen(true)} style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}>
            <Menu size={20} />
          </button>
          <span className="mlg-serif" style={{ color: "white", fontSize: 16 }}>{currentLabel}</span>
        </div>

        <div className="mlg-fade-in" key={active}>
          {SECTIONS[active]}
        </div>
      </div>
    </div>
  );
}