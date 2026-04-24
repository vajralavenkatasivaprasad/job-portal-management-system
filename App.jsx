import { useState, useEffect, useReducer, createContext, useContext } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Grotesk:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        #0a0a0f;
    --surface:   #13131a;
    --surface2:  #1c1c26;
    --border:    #2a2a38;
    --accent:    #6c63ff;
    --accent2:   #ff6584;
    --green:     #00d4aa;
    --yellow:    #ffd166;
    --muted:     #6b6b8a;
    --text:      #e8e8f0;
    --text-dim:  #9898b0;
    --shadow:    0 4px 24px rgba(108,99,255,0.12);
    --shadow-lg: 0 8px 48px rgba(108,99,255,0.2);
    --radius:    12px;
    --radius-lg: 20px;
  }

  body { font-family: 'Space Grotesk', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; }

  /* ── LAYOUT ── */
  .app { min-height: 100vh; display: flex; flex-direction: column; }
  .main { flex: 1; padding: 32px 24px; max-width: 1320px; margin: 0 auto; width: 100%; }

  /* ── SCROLLBAR ── */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

  /* ── NAV ── */
  .nav {
    background: rgba(10,10,15,0.95);
    backdrop-filter: blur(20px);
    padding: 0 40px;
    display: flex;
    align-items: center;
    gap: 24px;
    height: 68px;
    position: sticky; top: 0; z-index: 100;
    border-bottom: 1px solid var(--border);
  }
  .nav-logo {
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 800;
    color: var(--text);
    flex: 1;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .nav-logo-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 12px var(--accent); }
  .nav-logo span { color: var(--accent); }
  .nav-tabs { display: flex; gap: 4px; }
  .nav-tab {
    padding: 8px 20px;
    border-radius: 8px;
    border: none;
    background: transparent;
    color: var(--text-dim);
    font-family: 'Space Grotesk', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
  }
  .nav-tab:hover { background: var(--surface2); color: var(--text); }
  .nav-tab.active { background: var(--accent); color: #fff; font-weight: 600; }
  .nav-pill {
    background: var(--accent2);
    color: #fff;
    border-radius: 20px;
    padding: 2px 8px;
    font-size: 11px;
    font-weight: 700;
    margin-left: 6px;
  }

  /* ── HERO ── */
  .hero {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 56px 64px;
    margin-bottom: 40px;
    position: relative;
    overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute;
    top: -80px; right: -80px;
    width: 400px; height: 400px;
    background: radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero::after {
    content: '';
    position: absolute;
    bottom: -60px; left: 200px;
    width: 300px; height: 300px;
    background: radial-gradient(circle, rgba(255,101,132,0.08) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-kicker {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .hero-kicker::before { content: ''; display: block; width: 24px; height: 2px; background: var(--accent); }
  .hero h1 {
    font-family: 'Syne', sans-serif;
    font-size: 52px;
    font-weight: 800;
    line-height: 1.05;
    margin-bottom: 16px;
    background: linear-gradient(135deg, var(--text) 40%, var(--accent));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .hero p { font-size: 16px; color: var(--text-dim); max-width: 500px; line-height: 1.7; }
  .hero-stats { display: flex; gap: 40px; margin-top: 40px; }
  .hero-stat .num {
    font-family: 'Syne', sans-serif;
    font-size: 38px;
    font-weight: 800;
    color: var(--accent);
  }
  .hero-stat .lbl { font-size: 12px; color: var(--muted); margin-top: 4px; letter-spacing: 1px; text-transform: uppercase; }

  /* ── SECTION HEADER ── */
  .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 28px; }
  .section-title { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 700; }
  .section-title span { color: var(--accent); }

  /* ── FILTER BAR ── */
  .filter-bar { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 28px; align-items: center; }
  .filter-input, .filter-select {
    padding: 10px 16px;
    border: 1.5px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
    font-family: 'Space Grotesk', sans-serif;
    font-size: 14px;
    color: var(--text);
    outline: none;
    transition: border-color 0.2s;
  }
  .filter-input:focus, .filter-select:focus { border-color: var(--accent); }
  .filter-input { flex: 1; min-width: 220px; }
  .filter-select option { background: var(--surface2); }

  /* ── CHIPS ── */
  .chips { display: flex; gap: 8px; flex-wrap: wrap; }
  .chip {
    padding: 6px 16px;
    border-radius: 20px;
    border: 1.5px solid var(--border);
    background: transparent;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    color: var(--text-dim);
  }
  .chip:hover { border-color: var(--accent); color: var(--accent); }
  .chip.active { background: var(--accent); border-color: var(--accent); color: #fff; }

  /* ── JOB GRID ── */
  .job-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 20px; }

  /* ── JOB CARD ── */
  .job-card {
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: var(--radius-lg);
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
    display: flex;
    flex-direction: column;
    cursor: pointer;
  }
  .job-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); border-color: var(--accent); }
  .job-card-top { padding: 24px 24px 0; display: flex; align-items: flex-start; gap: 16px; }
  .company-logo {
    width: 52px; height: 52px;
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px;
    flex-shrink: 0;
    border: 1.5px solid var(--border);
    background: var(--surface2);
  }
  .job-card-title-wrap { flex: 1; }
  .job-card-title-wrap h3 { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; margin-bottom: 4px; line-height: 1.2; }
  .company-name { font-size: 13px; color: var(--text-dim); font-weight: 500; }
  .job-card-body { padding: 16px 24px 24px; flex: 1; display: flex; flex-direction: column; }
  .job-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
  .tag {
    padding: 4px 10px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }
  .tag-fulltime  { background: rgba(0,212,170,0.15); color: var(--green); }
  .tag-parttime  { background: rgba(255,209,102,0.15); color: var(--yellow); }
  .tag-internship{ background: rgba(108,99,255,0.2); color: var(--accent); }
  .tag-remote    { background: rgba(255,101,132,0.15); color: var(--accent2); }
  .tag-hybrid    { background: rgba(255,209,102,0.15); color: var(--yellow); }
  .tag-onsite    { background: rgba(0,212,170,0.15); color: var(--green); }
  .job-meta { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
  .job-meta-row { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-dim); }
  .job-desc { font-size: 13px; color: var(--text-dim); line-height: 1.6; flex: 1; margin-bottom: 20px; }
  .job-footer { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--border); padding-top: 16px; }
  .salary { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; color: var(--green); }
  .deadline { font-size: 12px; color: var(--muted); }

  /* ── APPLY BAR ── */
  .apply-bar { display: flex; gap: 10px; margin-top: 12px; }
  .slots-bar { height: 4px; background: var(--border); border-radius: 2px; margin-top: 8px; }
  .slots-fill { height: 100%; border-radius: 2px; transition: width 0.4s; }

  /* ── BUTTONS ── */
  .btn {
    padding: 10px 20px;
    border-radius: 10px;
    border: none;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .btn-primary { background: var(--accent); color: #fff; }
  .btn-primary:hover { background: #5a52e0; transform: translateY(-1px); }
  .btn-success { background: var(--green); color: #0a0a0f; }
  .btn-success:hover { background: #00bfa0; }
  .btn-ghost { background: var(--surface2); color: var(--text); border: 1.5px solid var(--border); }
  .btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
  .btn-danger { background: rgba(255,101,132,0.15); color: var(--accent2); border: 1.5px solid var(--accent2); }
  .btn-danger:hover { background: var(--accent2); color: #fff; }
  .btn-sm { padding: 6px 12px; font-size: 12px; }
  .btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none !important; }

  /* ── STATS GRID ── */
  .stats-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; margin-bottom: 32px; }
  .stat-card {
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 24px;
    position: relative;
    overflow: hidden;
  }
  .stat-card::before {
    content: '';
    position: absolute;
    top: -20px; right: -20px;
    width: 80px; height: 80px;
    border-radius: 50%;
    opacity: 0.12;
  }
  .stat-card.purple::before { background: var(--accent); }
  .stat-card.pink::before { background: var(--accent2); }
  .stat-card.green::before { background: var(--green); }
  .stat-card.yellow::before { background: var(--yellow); }
  .stat-icon { font-size: 28px; margin-bottom: 12px; }
  .stat-num { font-family: 'Syne', sans-serif; font-size: 32px; font-weight: 800; margin-bottom: 4px; }
  .stat-card.purple .stat-num { color: var(--accent); }
  .stat-card.pink .stat-num { color: var(--accent2); }
  .stat-card.green .stat-num { color: var(--green); }
  .stat-card.yellow .stat-num { color: var(--yellow); }
  .stat-label { font-size: 13px; color: var(--muted); font-weight: 500; }

  /* ── TABLE ── */
  .table-wrap { background: var(--surface); border: 1.5px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; margin-bottom: 28px; }
  table { width: 100%; border-collapse: collapse; }
  thead { background: var(--surface2); }
  th { padding: 14px 20px; text-align: left; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: var(--muted); }
  td { padding: 16px 20px; font-size: 14px; border-top: 1px solid var(--border); vertical-align: middle; }
  tr:hover td { background: var(--surface2); }
  .fw-600 { font-weight: 600; }
  .td-actions { display: flex; gap: 8px; align-items: center; }

  /* ── MY APPLICATIONS ── */
  .app-list { display: flex; flex-direction: column; gap: 16px; }
  .app-card {
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 24px;
    display: flex;
    align-items: center;
    gap: 20px;
    transition: border-color 0.2s;
  }
  .app-card:hover { border-color: var(--accent); }
  .app-card-info { flex: 1; }
  .app-card-info h3 { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; margin-bottom: 4px; }
  .app-card-info p { font-size: 13px; color: var(--text-dim); }
  .status-badge {
    padding: 5px 14px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.5px;
  }
  .status-applied    { background: rgba(108,99,255,0.2); color: var(--accent); }
  .status-shortlisted{ background: rgba(255,209,102,0.2); color: var(--yellow); }
  .status-interview  { background: rgba(0,212,170,0.2); color: var(--green); }
  .status-offered    { background: rgba(0,212,170,0.3); color: var(--green); border: 1px solid var(--green); }
  .status-rejected   { background: rgba(255,101,132,0.15); color: var(--accent2); }

  /* ── MODAL ── */
  .modal-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.75);
    backdrop-filter: blur(6px);
    display: flex; align-items: center; justify-content: center;
    z-index: 999;
    padding: 20px;
  }
  .modal {
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: var(--radius-lg);
    width: 100%;
    max-width: 580px;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: var(--shadow-lg);
  }
  .modal-header {
    padding: 24px 28px 20px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .modal-title { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 700; }
  .modal-close { background: none; border: none; font-size: 24px; cursor: pointer; color: var(--muted); line-height: 1; }
  .modal-body { padding: 24px 28px; }
  .modal-footer { padding: 16px 28px 24px; display: flex; gap: 12px; justify-content: flex-end; }

  /* ── FORM ── */
  .form-group { margin-bottom: 18px; }
  .form-label { display: block; font-size: 13px; font-weight: 600; color: var(--text-dim); margin-bottom: 7px; letter-spacing: 0.3px; }
  .form-control {
    width: 100%;
    padding: 11px 14px;
    border: 1.5px solid var(--border);
    border-radius: 10px;
    background: var(--surface2);
    font-family: 'Space Grotesk', sans-serif;
    font-size: 14px;
    color: var(--text);
    outline: none;
    transition: border-color 0.2s;
  }
  .form-control:focus { border-color: var(--accent); }
  .form-control option { background: var(--surface2); }
  textarea.form-control { resize: vertical; min-height: 90px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

  /* ── TOAST ── */
  .toast {
    position: fixed;
    bottom: 28px; right: 28px;
    padding: 14px 22px;
    border-radius: 12px;
    font-weight: 600;
    font-size: 14px;
    z-index: 9999;
    display: flex;
    align-items: center;
    gap: 10px;
    animation: slideUp 0.3s ease;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
  }
  .toast-success { background: var(--green); color: #0a0a0f; }
  .toast-error   { background: var(--accent2); color: #fff; }
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

  /* ── LOGIN ── */
  .login-wrap {
    max-width: 420px;
    margin: 60px auto;
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 48px 40px;
  }
  .login-logo { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; color: var(--accent); text-align: center; margin-bottom: 6px; }
  .login-sub { font-size: 14px; color: var(--muted); text-align: center; margin-bottom: 32px; }

  /* ── ALERT ── */
  .alert { padding: 12px 16px; border-radius: 10px; font-size: 13px; margin-bottom: 16px; }
  .alert-error { background: rgba(255,101,132,0.15); color: var(--accent2); border: 1px solid var(--accent2); }

  /* ── EMPTY STATE ── */
  .empty-state { text-align: center; padding: 80px 20px; color: var(--muted); }
  .empty-state .emoji { font-size: 48px; margin-bottom: 16px; }
  .empty-state h3 { font-family: 'Syne', sans-serif; font-size: 20px; color: var(--text-dim); margin-bottom: 8px; }

  /* ── CHART BAR ── */
  .chart-bars { display: flex; align-items: flex-end; gap: 12px; height: 120px; margin: 24px 0 8px; }
  .chart-bar-wrap { display: flex; flex-direction: column; align-items: center; gap: 6px; flex: 1; }
  .chart-bar { width: 100%; border-radius: 6px 6px 0 0; background: var(--accent); opacity: 0.85; transition: opacity 0.2s; min-height: 4px; }
  .chart-bar:hover { opacity: 1; }
  .chart-label { font-size: 11px; color: var(--muted); text-align: center; }

  .flex-between { display: flex; align-items: center; justify-content: space-between; }
  .mt-24 { margin-top: 24px; }
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const TYPES   = ["Full-Time", "Part-Time", "Internship", "Contract"];
const MODES   = ["Remote", "Hybrid", "On-Site"];
const DOMAINS = ["Engineering", "Design", "Marketing", "Finance", "HR", "Sales", "Data Science", "Management"];

const typeTagMap = {
  "Full-Time":  "tag-fulltime",
  "Part-Time":  "tag-parttime",
  "Internship": "tag-internship",
  "Contract":   "tag-parttime",
};
const modeTagMap = {
  "Remote":  "tag-remote",
  "Hybrid":  "tag-hybrid",
  "On-Site": "tag-onsite",
};

const COMPANY_LOGOS = {
  "Google":    "🔵",
  "Microsoft": "🟦",
  "Amazon":    "🟧",
  "Infosys":   "🟩",
  "TCS":       "🔷",
  "Wipro":     "⚙️",
  "Zoho":      "🟣",
  "Flipkart":  "🟡",
  "Swiggy":    "🟠",
  "PhonePe":   "🔹",
};

const INITIAL_JOBS = [
  { id:1,  title:"Frontend Engineer",          company:"Google",    domain:"Engineering",   type:"Full-Time",  mode:"Hybrid",   location:"Bangalore", salary:"₹18–26 LPA", slots:5,  applied:3,  deadline:"2026-05-10", desc:"Build next-gen web apps using React & Angular for Google's product suite. You'll work with world-class engineers.", skills:["React","TypeScript","CSS"], posted:"2026-04-01" },
  { id:2,  title:"Data Scientist",             company:"Microsoft", domain:"Data Science",  type:"Full-Time",  mode:"Remote",   location:"Hyderabad", salary:"₹22–32 LPA", slots:4,  applied:4,  deadline:"2026-05-15", desc:"Develop ML models to enhance Microsoft Azure AI services. Strong Python and statistics background required.", skills:["Python","TensorFlow","SQL"], posted:"2026-04-03" },
  { id:3,  title:"UI/UX Designer",             company:"Flipkart",  domain:"Design",        type:"Full-Time",  mode:"Hybrid",   location:"Bangalore", salary:"₹12–18 LPA", slots:3,  applied:1,  deadline:"2026-05-08", desc:"Design delightful shopping experiences for millions of users across Flipkart's mobile and web platforms.", skills:["Figma","Prototyping","User Research"], posted:"2026-04-05" },
  { id:4,  title:"Cloud Intern",               company:"Amazon",    domain:"Engineering",   type:"Internship", mode:"On-Site",  location:"Chennai",   salary:"₹50K/mo",    slots:10, applied:6,  deadline:"2026-04-30", desc:"6-month internship working with AWS infrastructure and cloud-native solutions. Great learning opportunity.", skills:["AWS","Linux","Python"], posted:"2026-04-06" },
  { id:5,  title:"Business Analyst",           company:"TCS",       domain:"Management",    type:"Full-Time",  mode:"Hybrid",   location:"Mumbai",    salary:"₹8–12 LPA",  slots:8,  applied:5,  deadline:"2026-05-20", desc:"Analyze business processes and translate requirements into actionable solutions for enterprise clients.", skills:["SQL","Excel","BPMN"], posted:"2026-04-07" },
  { id:6,  title:"DevOps Engineer",            company:"Infosys",   domain:"Engineering",   type:"Full-Time",  mode:"Remote",   location:"Pune",      salary:"₹14–20 LPA", slots:6,  applied:2,  deadline:"2026-05-12", desc:"Build and maintain CI/CD pipelines, containerized workloads, and cloud infrastructure at scale.", skills:["Docker","Kubernetes","Jenkins"], posted:"2026-04-08" },
  { id:7,  title:"Product Marketing Manager",  company:"Zoho",      domain:"Marketing",     type:"Full-Time",  mode:"On-Site",  location:"Chennai",   salary:"₹10–15 LPA", slots:2,  applied:2,  deadline:"2026-05-05", desc:"Drive go-to-market strategies for Zoho's SaaS product portfolio in global markets.", skills:["Marketing Strategy","CRM","Analytics"], posted:"2026-04-09" },
  { id:8,  title:"Backend Developer",          company:"Swiggy",    domain:"Engineering",   type:"Full-Time",  mode:"Hybrid",   location:"Bangalore", salary:"₹16–22 LPA", slots:7,  applied:3,  deadline:"2026-05-18", desc:"Design and scale backend microservices powering real-time food delivery for millions of orders.", skills:["Java","Spring Boot","Kafka"], posted:"2026-04-10" },
  { id:9,  title:"Financial Analyst",          company:"PhonePe",   domain:"Finance",       type:"Full-Time",  mode:"Hybrid",   location:"Bangalore", salary:"₹12–16 LPA", slots:3,  applied:1,  deadline:"2026-05-25", desc:"Analyze financial data, build models, and present insights to support PhonePe's growth decisions.", skills:["Excel","Financial Modeling","Python"], posted:"2026-04-11" },
  { id:10, title:"HR Business Partner",        company:"Wipro",     domain:"HR",            type:"Part-Time",  mode:"Remote",   location:"Hyderabad", salary:"₹6–9 LPA",   slots:4,  applied:0,  deadline:"2026-05-30", desc:"Partner with business units to support talent management, culture, and HR initiatives remotely.", skills:["HRMS","Recruitment","L&D"], posted:"2026-04-12" },
  { id:11, title:"ML Research Intern",         company:"Google",    domain:"Data Science",  type:"Internship", mode:"Hybrid",   location:"Bangalore", salary:"₹60K/mo",    slots:5,  applied:3,  deadline:"2026-04-28", desc:"Work alongside top researchers on cutting-edge NLP and computer vision projects at Google Research.", skills:["PyTorch","NLP","Research"], posted:"2026-04-13" },
  { id:12, title:"Sales Development Rep",      company:"Zoho",      domain:"Sales",         type:"Full-Time",  mode:"On-Site",  location:"Chennai",   salary:"₹5–8 LPA",   slots:15, applied:4,  deadline:"2026-06-01", desc:"Generate and qualify leads for Zoho's enterprise software sales team. Excellent growth trajectory.", skills:["Communication","CRM","Lead Gen"], posted:"2026-04-14" },
];

function jobsReducer(state, action) {
  switch (action.type) {
    case "ADD":    return [...state, { ...action.payload, id: Date.now(), applied: 0 }];
    case "UPDATE": return state.map(j => j.id === action.payload.id ? action.payload : j);
    case "DELETE": return state.filter(j => j.id !== action.id);
    case "APPLY":  return state.map(j => j.id === action.id ? { ...j, applied: j.applied + 1 } : j);
    default: return state;
  }
}

const AppCtx = createContext(null);

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const fmtDate = d => new Date(d).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" });
const daysLeft = d => {
  const diff = Math.ceil((new Date(d) - new Date()) / 86400000);
  return diff > 0 ? `${diff}d left` : "Expired";
};

function Toast({ msg, type, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t); }, []);
  return <div className={`toast toast-${type}`}>{type==="success"?"✅":"❌"} {msg}</div>;
}

// ─── JOB FORM MODAL ──────────────────────────────────────────────────────────
function JobFormModal({ initial, onClose, onSave }) {
  const empty = { title:"", company:"", domain:"Engineering", type:"Full-Time", mode:"Remote", location:"", salary:"", slots:10, deadline:"", desc:"", skills:"", posted: new Date().toISOString().slice(0,10) };
  const [form, setForm] = useState(initial ? { ...initial, skills: Array.isArray(initial.skills) ? initial.skills.join(", ") : initial.skills } : empty);
  const set = (k,v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.title || !form.company || !form.location || !form.salary || !form.deadline) return alert("Fill all required fields.");
    onSave({ ...form, slots: Number(form.slots), skills: form.skills.split(",").map(s=>s.trim()).filter(Boolean) });
  };

  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">{initial ? "✏️ Edit Job" : "➕ Post New Job"}</div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Job Title *</label>
            <input className="form-control" placeholder="e.g. Senior React Developer" value={form.title} onChange={e=>set("title",e.target.value)} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Company *</label>
              <input className="form-control" placeholder="Company name" value={form.company} onChange={e=>set("company",e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Location *</label>
              <input className="form-control" placeholder="City / Remote" value={form.location} onChange={e=>set("location",e.target.value)} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Domain</label>
              <select className="form-control" value={form.domain} onChange={e=>set("domain",e.target.value)}>
                {DOMAINS.map(d=><option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Job Type</label>
              <select className="form-control" value={form.type} onChange={e=>set("type",e.target.value)}>
                {TYPES.map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Work Mode</label>
              <select className="form-control" value={form.mode} onChange={e=>set("mode",e.target.value)}>
                {MODES.map(m=><option key={m}>{m}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Total Slots *</label>
              <input type="number" className="form-control" min={1} value={form.slots} onChange={e=>set("slots",e.target.value)} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Salary / Stipend *</label>
              <input className="form-control" placeholder="₹12–18 LPA" value={form.salary} onChange={e=>set("salary",e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Application Deadline *</label>
              <input type="date" className="form-control" value={form.deadline} onChange={e=>set("deadline",e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Skills Required (comma-separated)</label>
            <input className="form-control" placeholder="React, TypeScript, Node.js" value={form.skills} onChange={e=>set("skills",e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Job Description</label>
            <textarea className="form-control" placeholder="Describe the role, responsibilities, and requirements..." value={form.desc} onChange={e=>set("desc",e.target.value)} />
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>{initial ? "Save Changes" : "Post Job"}</button>
        </div>
      </div>
    </div>
  );
}

// ─── STUDENT BROWSE ───────────────────────────────────────────────────────────
function StudentBrowse() {
  const { jobs, myApps, dispatch, toast } = useContext(AppCtx);
  const [search, setSearch]   = useState("");
  const [typeF,  setTypeF]    = useState("All");
  const [modeF,  setModeF]    = useState("All");
  const [domainF,setDomainF]  = useState("All");
  const [detail, setDetail]   = useState(null);

  const filtered = jobs.filter(j => {
    const q = search.toLowerCase();
    return (
      (typeF   === "All" || j.type   === typeF) &&
      (modeF   === "All" || j.mode   === modeF) &&
      (domainF === "All" || j.domain === domainF) &&
      (!q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q))
    );
  });

  const handleApply = (job) => {
    if (myApps.find(a=>a.id===job.id)) return;
    if (job.applied >= job.slots) { toast("No slots available!", "error"); return; }
    dispatch({ type: "APPLY", id: job.id });
    dispatch({ type: "MY_APPLY", job: { ...job, status: "Applied", appliedOn: new Date().toISOString().slice(0,10) } });
    toast(`Applied to ${job.title} at ${job.company}!`, "success");
    setDetail(null);
  };

  const isApplied = (id) => myApps.some(a=>a.id===id);

  return (
    <>
      <div className="hero">
        <div className="hero-kicker">Job Portal</div>
        <h1>Find Your Dream<br/>Career Opportunity</h1>
        <p>Browse curated opportunities from top companies. Apply directly and track your applications in real time.</p>
        <div className="hero-stats">
          <div className="hero-stat"><div className="num">{jobs.length}</div><div className="lbl">Active Jobs</div></div>
          <div className="hero-stat"><div className="num">{jobs.filter(j=>j.type==="Internship").length}</div><div className="lbl">Internships</div></div>
          <div className="hero-stat"><div className="num">{[...new Set(jobs.map(j=>j.company))].length}</div><div className="lbl">Companies</div></div>
          <div className="hero-stat"><div className="num">{jobs.reduce((a,j)=>a+(j.slots-j.applied),0)}</div><div className="lbl">Open Slots</div></div>
        </div>
      </div>

      <div className="filter-bar">
        <input className="filter-input" placeholder="🔍  Search jobs or companies..." value={search} onChange={e=>setSearch(e.target.value)} />
        <select className="filter-select" value={domainF} onChange={e=>setDomainF(e.target.value)}>
          <option value="All">All Domains</option>
          {DOMAINS.map(d=><option key={d}>{d}</option>)}
        </select>
        <select className="filter-select" value={modeF} onChange={e=>setModeF(e.target.value)}>
          <option value="All">All Modes</option>
          {MODES.map(m=><option key={m}>{m}</option>)}
        </select>
      </div>

      <div className="chips" style={{marginBottom:28}}>
        {["All",...TYPES].map(t => (
          <button key={t} className={`chip ${typeF===t?"active":""}`} onClick={()=>setTypeF(t)}>{t}</button>
        ))}
      </div>

      {filtered.length === 0
        ? <div className="empty-state"><div className="emoji">🔍</div><h3>No jobs found</h3><p>Try adjusting your filters</p></div>
        : <div className="job-grid">
          {filtered.map(job => {
            const pct = Math.round((job.applied/job.slots)*100);
            const full = job.applied >= job.slots;
            const applied = isApplied(job.id);
            return (
              <div className="job-card" key={job.id} onClick={()=>setDetail(job)}>
                <div className="job-card-top">
                  <div className="company-logo">{COMPANY_LOGOS[job.company] || "🏢"}</div>
                  <div className="job-card-title-wrap">
                    <h3>{job.title}</h3>
                    <div className="company-name">{job.company} · {job.location}</div>
                  </div>
                </div>
                <div className="job-card-body">
                  <div className="job-tags">
                    <span className={`tag ${typeTagMap[job.type]}`}>{job.type}</span>
                    <span className={`tag ${modeTagMap[job.mode]}`}>{job.mode}</span>
                    <span className="tag" style={{background:"rgba(255,255,255,0.07)",color:"var(--text-dim)"}}>{job.domain}</span>
                  </div>
                  <div className="job-desc">{job.desc}</div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:16}}>
                    {job.skills.map(s=><span key={s} style={{fontSize:11,padding:"3px 8px",borderRadius:6,background:"var(--surface2)",color:"var(--text-dim)",border:"1px solid var(--border)"}}>{s}</span>)}
                  </div>
                  <div className="job-footer">
                    <div>
                      <div className="salary">{job.salary}</div>
                      <div className="deadline">⏰ {daysLeft(job.deadline)}</div>
                    </div>
                    <button
                      className={`btn btn-sm ${applied?"btn-ghost":full?"btn-ghost":"btn-primary"}`}
                      onClick={e=>{ e.stopPropagation(); handleApply(job); }}
                      disabled={full && !applied}
                    >
                      {applied ? "✅ Applied" : full ? "Full" : "Apply →"}
                    </button>
                  </div>
                  <div className="slots-bar" style={{marginTop:12}}>
                    <div className="slots-fill" style={{width:`${pct}%`,background:pct>=100?"var(--accent2)":pct>70?"var(--yellow)":"var(--accent)"}}/>
                  </div>
                  <div style={{fontSize:11,color:"var(--muted)",marginTop:4}}>{job.applied}/{job.slots} slots filled</div>
                </div>
              </div>
            );
          })}
        </div>
      }

      {detail && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setDetail(null)}>
          <div className="modal" style={{maxWidth:640}}>
            <div className="modal-header">
              <div style={{display:"flex",gap:14,alignItems:"center"}}>
                <div className="company-logo" style={{width:44,height:44}}>{COMPANY_LOGOS[detail.company]||"🏢"}</div>
                <div>
                  <div className="modal-title">{detail.title}</div>
                  <div style={{fontSize:13,color:"var(--text-dim)"}}>{detail.company} · {detail.location}</div>
                </div>
              </div>
              <button className="modal-close" onClick={()=>setDetail(null)}>×</button>
            </div>
            <div className="modal-body">
              <div className="job-tags" style={{marginBottom:16}}>
                <span className={`tag ${typeTagMap[detail.type]}`}>{detail.type}</span>
                <span className={`tag ${modeTagMap[detail.mode]}`}>{detail.mode}</span>
                <span className="tag" style={{background:"rgba(255,255,255,0.07)",color:"var(--text-dim)"}}>{detail.domain}</span>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
                <div style={{background:"var(--surface2)",borderRadius:10,padding:14}}>
                  <div style={{fontSize:11,color:"var(--muted)",marginBottom:4}}>SALARY</div>
                  <div style={{fontSize:16,fontWeight:700,color:"var(--green)"}}>{detail.salary}</div>
                </div>
                <div style={{background:"var(--surface2)",borderRadius:10,padding:14}}>
                  <div style={{fontSize:11,color:"var(--muted)",marginBottom:4}}>DEADLINE</div>
                  <div style={{fontSize:14,fontWeight:600}}>{fmtDate(detail.deadline)}</div>
                </div>
              </div>
              <p style={{fontSize:14,lineHeight:1.7,color:"var(--text-dim)",marginBottom:20}}>{detail.desc}</p>
              <div style={{marginBottom:16}}>
                <div style={{fontSize:12,fontWeight:700,color:"var(--muted)",letterSpacing:1,marginBottom:8}}>SKILLS REQUIRED</div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  {detail.skills.map(s=><span key={s} style={{fontSize:12,padding:"4px 12px",borderRadius:20,background:"rgba(108,99,255,0.15)",color:"var(--accent)",border:"1px solid rgba(108,99,255,0.3)"}}>{s}</span>)}
                </div>
              </div>
              <div style={{fontSize:13,color:"var(--muted)"}}>{detail.applied}/{detail.slots} applicants · Posted {fmtDate(detail.posted)}</div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={()=>setDetail(null)}>Close</button>
              <button
                className={`btn ${isApplied(detail.id)?"btn-ghost":detail.applied>=detail.slots?"btn-ghost":"btn-success"}`}
                onClick={()=>handleApply(detail)}
                disabled={detail.applied>=detail.slots && !isApplied(detail.id)}
              >
                {isApplied(detail.id) ? "✅ Already Applied" : detail.applied>=detail.slots ? "No Slots Left" : "🚀 Apply Now"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ─── STUDENT MY APPLICATIONS ──────────────────────────────────────────────────
function StudentMyApps() {
  const { myApps } = useContext(AppCtx);
  const STATUS_FLOW = ["Applied","Shortlisted","Interview","Offered","Rejected"];
  const statusCls = { Applied:"status-applied", Shortlisted:"status-shortlisted", Interview:"status-interview", Offered:"status-offered", Rejected:"status-rejected" };

  if (myApps.length === 0) return (
    <div className="empty-state">
      <div className="emoji">📋</div>
      <h3>No Applications Yet</h3>
      <p>Browse jobs and apply to get started!</p>
    </div>
  );

  return (
    <>
      <div className="section-header">
        <h2 className="section-title">My <span>Applications</span></h2>
        <span style={{fontSize:14,color:"var(--muted)"}}>{myApps.length} application{myApps.length!==1?"s":""}</span>
      </div>
      <div className="app-list">
        {myApps.map(app => (
          <div className="app-card" key={app.id}>
            <div className="company-logo" style={{width:48,height:48}}>{COMPANY_LOGOS[app.company]||"🏢"}</div>
            <div className="app-card-info">
              <h3>{app.title}</h3>
              <p>{app.company} · {app.location} · {app.type} · Applied on {fmtDate(app.appliedOn)}</p>
              <div style={{display:"flex",gap:8,marginTop:10}}>
                {STATUS_FLOW.map(s=>(
                  <div key={s} style={{display:"flex",alignItems:"center",gap:4}}>
                    <div style={{width:8,height:8,borderRadius:"50%",background:app.status===s?"var(--accent)":STATUS_FLOW.indexOf(s)<STATUS_FLOW.indexOf(app.status)?"var(--green)":"var(--border)"}}/>
                    <span style={{fontSize:11,color:app.status===s?"var(--accent)":"var(--muted)"}}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <span className={`status-badge ${statusCls[app.status]}`}>{app.status}</span>
              <div style={{fontSize:12,color:"var(--muted)",marginTop:8,textAlign:"right"}}>{daysLeft(app.deadline)}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── ADMIN DASHBOARD ─────────────────────────────────────────────────────────
function AdminDashboard() {
  const { jobs } = useContext(AppCtx);
  const totalSlots   = jobs.reduce((a,j)=>a+j.slots,0);
  const totalApplied = jobs.reduce((a,j)=>a+j.applied,0);
  const openSlots    = totalSlots - totalApplied;
  const internships  = jobs.filter(j=>j.type==="Internship").length;

  const domainStats = DOMAINS.map(d => ({
    label: d,
    count: jobs.filter(j=>j.domain===d).length,
    apps:  jobs.filter(j=>j.domain===d).reduce((a,j)=>a+j.applied,0),
  })).filter(d=>d.count>0);

  const maxApps = Math.max(...domainStats.map(d=>d.apps), 1);

  return (
    <>
      <div className="section-header"><h2 className="section-title">Admin <span>Dashboard</span></h2></div>

      <div className="stats-grid">
        <div className="stat-card purple"><div className="stat-icon">💼</div><div className="stat-num">{jobs.length}</div><div className="stat-label">Total Jobs</div></div>
        <div className="stat-card green"><div className="stat-icon">✅</div><div className="stat-num">{totalApplied}</div><div className="stat-label">Total Applications</div></div>
        <div className="stat-card yellow"><div className="stat-icon">🎯</div><div className="stat-num">{openSlots}</div><div className="stat-label">Open Slots</div></div>
        <div className="stat-card pink"><div className="stat-icon">🎓</div><div className="stat-num">{internships}</div><div className="stat-label">Internships</div></div>
      </div>

      <div className="table-wrap" style={{marginBottom:28}}>
        <div style={{padding:"20px 24px 0",fontFamily:"'Syne',sans-serif",fontSize:18,fontWeight:700}}>Applications by <span style={{color:"var(--accent)"}}>Domain</span></div>
        <div className="chart-bars" style={{padding:"0 24px"}}>
          {domainStats.map(d=>(
            <div className="chart-bar-wrap" key={d.label}>
              <div style={{fontSize:11,color:"var(--accent)",fontWeight:700}}>{d.apps}</div>
              <div className="chart-bar" style={{height:`${Math.max((d.apps/maxApps)*100,4)}%`}}/>
              <div className="chart-label">{d.label.split(" ")[0]}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>{["Company","Jobs Posted","Total Slots","Applications","Fill Rate"].map(h=><th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {[...new Set(jobs.map(j=>j.company))].map(company => {
              const cJobs = jobs.filter(j=>j.company===company);
              const slots = cJobs.reduce((a,j)=>a+j.slots,0);
              const apps  = cJobs.reduce((a,j)=>a+j.applied,0);
              const pct   = slots > 0 ? Math.round((apps/slots)*100) : 0;
              return (
                <tr key={company}>
                  <td><div style={{display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:20}}>{COMPANY_LOGOS[company]||"🏢"}</span><span className="fw-600">{company}</span></div></td>
                  <td>{cJobs.length}</td>
                  <td>{slots}</td>
                  <td>{apps}</td>
                  <td>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <div style={{flex:1,height:6,background:"var(--border)",borderRadius:3}}>
                        <div style={{height:"100%",width:`${pct}%`,background:pct>80?"var(--accent2)":pct>50?"var(--yellow)":"var(--accent)",borderRadius:3}}/>
                      </div>
                      <span style={{fontSize:12,color:"var(--muted)",minWidth:32}}>{pct}%</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ─── ADMIN MANAGE JOBS ────────────────────────────────────────────────────────
function AdminJobs() {
  const { jobs, dispatch, toast } = useContext(AppCtx);
  const [modal,   setModal]   = useState(null);
  const [search,  setSearch]  = useState("");
  const [typeF,   setTypeF]   = useState("All");
  const [domainF, setDomainF] = useState("All");
  const [delConf, setDelConf] = useState(null);

  const filtered = jobs.filter(j => {
    const q = search.toLowerCase();
    return (
      (typeF   === "All" || j.type   === typeF) &&
      (domainF === "All" || j.domain === domainF) &&
      (!q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q))
    );
  });

  const handleSave = (data) => {
    if (modal === "create") { dispatch({ type:"ADD", payload: data }); toast("Job posted successfully!", "success"); }
    else { dispatch({ type:"UPDATE", payload: { ...modal, ...data } }); toast("Job updated!", "success"); }
    setModal(null);
  };
  const handleDelete = (id) => { dispatch({ type:"DELETE", id }); toast("Job removed.", "success"); setDelConf(null); };
  const pct = j => Math.round((j.applied/j.slots)*100);

  return (
    <>
      <div className="flex-between" style={{marginBottom:24}}>
        <h2 className="section-title">Manage <span>Jobs</span></h2>
        <button className="btn btn-primary" onClick={()=>setModal("create")}>➕ Post New Job</button>
      </div>
      <div className="filter-bar">
        <input className="filter-input" placeholder="🔍  Search jobs..." value={search} onChange={e=>setSearch(e.target.value)} />
        <select className="filter-select" value={typeF} onChange={e=>setTypeF(e.target.value)}>
          <option value="All">All Types</option>
          {TYPES.map(t=><option key={t}>{t}</option>)}
        </select>
        <select className="filter-select" value={domainF} onChange={e=>setDomainF(e.target.value)}>
          <option value="All">All Domains</option>
          {DOMAINS.map(d=><option key={d}>{d}</option>)}
        </select>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>{["Job","Company","Type","Mode","Deadline","Slots","Actions"].map(h=><th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.length === 0
              ? <tr><td colSpan={7} style={{textAlign:"center",padding:40,color:"var(--muted)"}}>No jobs found</td></tr>
              : filtered.map(j => (
              <tr key={j.id}>
                <td>
                  <div className="fw-600" style={{maxWidth:200}}>{j.title}</div>
                  <div style={{fontSize:12,color:"var(--muted)",marginTop:2}}>{j.location} · {j.salary}</div>
                </td>
                <td><div style={{display:"flex",alignItems:"center",gap:8}}><span>{COMPANY_LOGOS[j.company]||"🏢"}</span><span style={{fontSize:13}}>{j.company}</span></div></td>
                <td><span className={`tag ${typeTagMap[j.type]}`}>{j.type}</span></td>
                <td><span className={`tag ${modeTagMap[j.mode]}`}>{j.mode}</span></td>
                <td style={{fontSize:13,whiteSpace:"nowrap"}}>{fmtDate(j.deadline)}</td>
                <td>
                  <div style={{fontSize:13,fontWeight:600}}>{j.applied}/{j.slots}</div>
                  <div className="slots-bar" style={{width:60,marginTop:4}}>
                    <div className="slots-fill" style={{width:`${pct(j)}%`,background:pct(j)>=100?"var(--accent2)":pct(j)>70?"var(--yellow)":"var(--accent)"}}/>
                  </div>
                </td>
                <td>
                  <div className="td-actions">
                    <button className="btn btn-ghost btn-sm" onClick={()=>setModal(j)}>✏️</button>
                    <button className="btn btn-danger btn-sm" onClick={()=>setDelConf(j)}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(modal === "create" || (modal && modal.id)) && (
        <JobFormModal initial={modal==="create"?null:modal} onClose={()=>setModal(null)} onSave={handleSave} />
      )}

      {delConf && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setDelConf(null)}>
          <div className="modal" style={{maxWidth:400}}>
            <div className="modal-header">
              <div className="modal-title">Remove Job?</div>
              <button className="modal-close" onClick={()=>setDelConf(null)}>×</button>
            </div>
            <div className="modal-body">
              <p style={{fontSize:14,color:"var(--text-dim)"}}>Are you sure you want to remove <strong style={{color:"var(--text)"}}>"{delConf.title}"</strong> at <strong style={{color:"var(--text)"}}>{delConf.company}</strong>? This cannot be undone.</p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={()=>setDelConf(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={()=>handleDelete(delConf.id)}>Remove Job</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ─── ADMIN LOGIN ──────────────────────────────────────────────────────────────
function AdminLogin({ onLogin }) {
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [err, setErr] = useState("");
  const handle = () => { if (u==="admin" && p==="admin123") onLogin(); else setErr("Invalid credentials. Try admin / admin123"); };
  return (
    <div className="main">
      <div className="login-wrap">
        <div className="login-logo">⚡ JobPortal</div>
        <div className="login-sub">Admin Portal — Secure Login</div>
        {err && <div className="alert alert-error">{err}</div>}
        <div className="form-group"><label className="form-label">Username</label><input className="form-control" placeholder="admin" value={u} onChange={e=>setU(e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Password</label><input type="password" className="form-control" placeholder="••••••••" value={p} onChange={e=>setP(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handle()} /></div>
        <button className="btn btn-primary" style={{width:"100%",justifyContent:"center"}} onClick={handle}>🔐 Login</button>
        <div style={{marginTop:16,fontSize:12,color:"var(--muted)",textAlign:"center"}}>Hint: admin / admin123</div>
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
function jobsMainReducer(state, action) {
  if (action.type === "MY_APPLY") return state;
  return jobsReducer(state, action);
}

export default function App() {
  const [jobs, dispatch]   = useReducer(jobsReducer, INITIAL_JOBS);
  const [myApps, setMyApps] = useState([]);
  const [view, setView]     = useState("browse");
  const [adminAuth, setAdminAuth] = useState(false);
  const [toastData, setToastData] = useState(null);

  const toast = (msg, type="success") => setToastData({ msg, type, key: Date.now() });

  const fullDispatch = (action) => {
    if (action.type === "MY_APPLY") { setMyApps(a => a.some(x=>x.id===action.job.id) ? a : [...a, action.job]); }
    else dispatch(action);
  };

  const isAdmin = view.startsWith("admin");

  return (
    <AppCtx.Provider value={{ jobs, myApps, dispatch: fullDispatch, toast }}>
      <style>{CSS}</style>
      <div className="app">
        <nav className="nav">
          <div className="nav-logo"><div className="nav-logo-dot"/><span>Job</span>Portal</div>
          <div className="nav-tabs">
            <button className={`nav-tab ${view==="browse"?"active":""}`} onClick={()=>setView("browse")}>Browse Jobs</button>
            <button className={`nav-tab ${view==="myapps"?"active":""}`} onClick={()=>setView("myapps")}>
              My Applications {myApps.length>0 && <span className="nav-pill">{myApps.length}</span>}
            </button>
            <button className={`nav-tab ${isAdmin?"active":""}`} onClick={()=>{ if(!adminAuth){setView("admin-login");}else{setView("admin-dash");} }}>Admin Panel</button>
            {isAdmin && adminAuth && <>
              <button className={`nav-tab ${view==="admin-dash"?"active":""}`} onClick={()=>setView("admin-dash")}>Dashboard</button>
              <button className={`nav-tab ${view==="admin-jobs"?"active":""}`} onClick={()=>setView("admin-jobs")}>Manage Jobs</button>
              <button className="nav-tab" onClick={()=>{ setAdminAuth(false); setView("browse"); }}>Logout</button>
            </>}
          </div>
        </nav>

        {view === "admin-login"
          ? <AdminLogin onLogin={()=>{ setAdminAuth(true); setView("admin-dash"); }} />
          : <div className="main">
              {view==="browse"      && <StudentBrowse />}
              {view==="myapps"      && <StudentMyApps />}
              {view==="admin-dash"  && adminAuth && <AdminDashboard />}
              {view==="admin-jobs"  && adminAuth && <AdminJobs />}
            </div>
        }

        {toastData && <Toast key={toastData.key} msg={toastData.msg} type={toastData.type} onClose={()=>setToastData(null)} />}
      </div>
    </AppCtx.Provider>
  );
}
