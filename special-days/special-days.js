(() => {
/* ---------- Raw team data: name, dob (month/day), doj (day-month-year) ---------- */
const RAW = [
  { i: 1,  name: "Chandra Adhikari",   dob: "July 24",  doj: "9-Oct-23" },
  { i: 2,  name: "Chinmay Banerjee",   dob: "Nov 23",   doj: "21-Apr-22" },
  { i: 3,  name: "Gopi Krishnan",      dob: "Nov 19",   doj: "16-Aug-22" },
  { i: 4,  name: "Gyanesh Arya",       dob: "May 6",    doj: "28-Jul-21" },
  { i: 5,  name: "Harshil",            dob: "Aug 18",   doj: "12-Aug-24" },
  { i: 6,  name: "Neha Bhardwaj",      dob: "Dec 22",   doj: "16-May-22" },
  { i: 7,  name: "Saurabh Khatri",     dob: "July 23",  doj: "18-Aug-22" },
  { i: 8,  name: "Shruti Somni",       dob: "June 25",  doj: "1-Mar-21" },
  { i: 9,  name: "Subhamita Bose",     dob: "Nov 13",   doj: "16-Aug-21" },
  { i: 10, name: "Swathi Rao",         dob: "July 17",  doj: "9-Aug-21" },
  { i: 11, name: "Usman Khan",         dob: "Nov 26",   doj: "22-Aug-22" },
  { i: 12, name: "Anantha Krishnan",   dob: "Oct 31",   doj: "27-Nov-23" },
  { i: 13, name: "Prabu Jebakumar",    dob: "Aug 2",    doj: "1-Aug-24" },
  { i: 14, name: "Sasi",               dob: "Oct 2",    doj: "30-Sep-22" },
  { i: 15, name: "Ram",                dob: "Nov 20",   doj: "15-Nov-22" },
  { i: 16, name: "Suresh",             dob: "Oct 14",   doj: "4-May-23" },
  { i: 17, name: "Pradeep Raj",        dob: "Jan 11",   doj: "12-Apr-22" },
  { i: 18, name: "Biswaranjan Pradhan",dob: "Jan 17",   doj: "18-Oct-23" },
  { i: 19, name: "Ajeetkumar Ravi",    dob: "Aug 30",   doj: "12-Oct-23" },
  { i: 20, name: "Shwet",              dob: "Aug 30",   doj: "4-Aug-25" },
  { i: 21, name: "Aadharsha",          dob: "June 26",  doj: "6-Oct-25" },
  { i: 22, name: "Priyanka",           dob: "Oct 7",    doj: "23-Nov-26" },
  { i: 23, name: "Saurabh Prakash",    dob: "May 12",   doj: "11-Jan-22" }
];

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONTH_MAP = { jan:0, feb:1, mar:2, apr:3, may:4, jun:5, june:5, jul:6, july:6, aug:7, sep:8, sept:8, oct:9, nov:10, dec:11 };
const AVATAR_COLORS = [
  "#6c8cff","#ff7eb6","#ffc857","#4ade80","#a78bfa","#38bdf8",
  "#fb7185","#34d399","#f59e0b","#60a5fa","#f472b6","#2dd4bf"
];

const NOW = new Date();
NOW.setHours(0,0,0,0);
const MS_DAY = 86400000;

function parseDob(str){
  const parts = str.trim().split(/\s+/);
  const m = MONTH_MAP[parts[0].toLowerCase()];
  const d = parseInt(parts[1],10);
  return { month: m, day: d };
}
function parseDoj(str){
  if(!str) return null;
  const [d, mon, yr] = str.split("-");
  const month = MONTH_MAP[mon.toLowerCase()];
  const year = 2000 + parseInt(yr,10);
  return new Date(year, month, parseInt(d,10));
}
function ordinal(n){
  const s=["th","st","nd","rd"], v=n%100;
  return n + (s[(v-20)%10] || s[v] || s[0]);
}
function initials(name){
  const p = name.trim().split(/\s+/);
  return (p[0][0] + (p[1]? p[1][0] : "")).toUpperCase();
}
/* Days from today until next occurrence of month/day (0 = today) */
function daysUntilNext(month, day){
  let target = new Date(NOW.getFullYear(), month, day);
  if(target < NOW) target = new Date(NOW.getFullYear()+1, month, day);
  return Math.round((target - NOW) / MS_DAY);
}
function nextDate(month, day){
  let target = new Date(NOW.getFullYear(), month, day);
  if(target < NOW) target = new Date(NOW.getFullYear()+1, month, day);
  return target;
}
function fmtCountdown(days){
  if(days === 0) return "Today! 🎉";
  if(days === 1) return "Tomorrow";
  if(days < 0) return "—";
  if(days < 7) return `In ${days} days`;
  if(days < 30) return `In ${Math.round(days/7)} wk`;
  if(days < 60) return `In ${days} days`;
  return `In ${Math.round(days/30)} mo`;
}

/* ---------- Build model ---------- */
const PEOPLE = RAW.map((r, idx) => {
  const dob = parseDob(r.dob);
  const doj = parseDoj(r.doj);
  const bdayCd = daysUntilNext(dob.month, dob.day);
  let annivCd = null, tenureYears = null, nextAnnivNum = null, tenureDays = null;
  if(doj){
    annivCd = daysUntilNext(doj.getMonth(), doj.getDate());
    tenureDays = Math.floor((NOW - doj) / MS_DAY);
    tenureYears = tenureDays / 365.25;
    // years completed at next anniversary
    const na = nextDate(doj.getMonth(), doj.getDate());
    nextAnnivNum = na.getFullYear() - doj.getFullYear();
  }
  return {
    ...r, idx, dob, doj,
    bdayCd, annivCd, tenureYears, tenureDays, nextAnnivNum,
    color: AVATAR_COLORS[idx % AVATAR_COLORS.length]
  };
});

/* ---------- State ---------- */
const state = {
  type: "all",
  search: "",
  range: "all",
  month: "all",
  sort: "upcoming",
  view: window.matchMedia("(max-width: 720px)").matches ? "cards" : "table"
};

/* ---------- Helpers for tenure text ---------- */
function tenureText(p){
  if(!p.doj) return null;
  const y = Math.floor(p.tenureDays / 365.25);
  const remDays = p.tenureDays - Math.floor(y*365.25);
  const m = Math.floor(remDays / 30.44);
  if(y === 0 && m === 0) return "New joiner";
  if(y === 0) return `${m} mo`;
  if(m === 0) return `${y} yr${y>1?"s":""}`;
  return `${y}y ${m}m`;
}

/* ---------- Filtering ---------- */
function inRange(days){
  if(days === null) return false;
  switch(state.range){
    case "all": return true;
    case "today": return days === 0;
    case "7": return days <= 7;
    case "30": return days <= 30;
    case "90": return days <= 90;
    case "thismonth": return false; // handled separately
    default: return true;
  }
}
function matchThisMonth(p){
  const cm = NOW.getMonth();
  const bday = p.dob.month === cm;
  const anniv = p.doj && p.doj.getMonth() === cm;
  if(state.type === "birthday") return bday;
  if(state.type === "anniversary") return anniv;
  return bday || anniv;
}

function getFiltered(){
  let list = PEOPLE.filter(p => {
    // search
    if(state.search && !p.name.toLowerCase().includes(state.search)) return false;
    // type requires anniversary but person has no DOJ
    if(state.type === "anniversary" && !p.doj) return false;
    // month chip filter (by relevant event month)
    if(state.month !== "all"){
      const mm = parseInt(state.month,10);
      const bMatch = p.dob.month === mm;
      const aMatch = p.doj && p.doj.getMonth() === mm;
      if(state.type === "birthday" && !bMatch) return false;
      if(state.type === "anniversary" && !aMatch) return false;
      if(state.type === "all" && !bMatch && !aMatch) return false;
    }
    // range filter
    if(state.range !== "all"){
      if(state.range === "thismonth"){
        if(!matchThisMonth(p)) return false;
      } else {
        let ok = false;
        if(state.type === "birthday") ok = inRange(p.bdayCd);
        else if(state.type === "anniversary") ok = inRange(p.annivCd);
        else ok = inRange(p.bdayCd) || inRange(p.annivCd);
        if(!ok) return false;
      }
    }
    return true;
  });
  return sortList(list);
}

function primaryCd(p){
  // countdown used for "upcoming" sort based on active type
  if(state.type === "birthday") return p.bdayCd;
  if(state.type === "anniversary") return p.annivCd ?? 9999;
  const a = p.bdayCd;
  const b = p.annivCd ?? 9999;
  return Math.min(a, b);
}

function sortList(list){
  const s = state.sort;
  const arr = [...list];
  arr.sort((a,b) => {
    switch(s){
      case "name": return a.name.localeCompare(b.name);
      case "tenure": return (b.tenureDays ?? -1) - (a.tenureDays ?? -1);
      case "newest": return (b.doj?.getTime() ?? -Infinity) - (a.doj?.getTime() ?? -Infinity);
      case "index": return a.i - b.i;
      case "upcoming":
      default: return primaryCd(a) - primaryCd(b);
    }
  });
  return arr;
}

/* ---------- Renderers ---------- */
function bdayBadge(p){
  if(p.bdayCd === 0) return `<span class="badge today">Today 🎂</span>`;
  return `<span class="badge cake">${fmtCountdown(p.bdayCd)}</span>`;
}
function annivBadge(p){
  if(!p.doj) return `<span class="badge na">—</span>`;
  if(p.annivCd === 0) return `<span class="badge today">Today 🏆</span>`;
  return `<span class="badge anniv">${fmtCountdown(p.annivCd)}</span>`;
}

function renderCards(list){
  const grid = document.getElementById("cardsView");
  const showB = state.type !== "anniversary";
  const showA = state.type !== "birthday";
  grid.innerHTML = list.map(p => {
    const soon = (showB && p.bdayCd <= 7) || (showA && p.annivCd !== null && p.annivCd <= 7);
    let events = "";
    if(showB){
      events += `
        <div class="event">
          <div class="left"><span class="ico">🎂</span>
            <div><div class="lbl">Birthday</div>
            <div class="val">${MONTHS[p.dob.month]} ${ordinal(p.dob.day)}</div></div>
          </div>
          ${bdayBadge(p)}
        </div>`;
    }
    if(showA){
      const joined = p.doj ? `${MONTHS[p.doj.getMonth()]} ${ordinal(p.doj.getDate())}, ${p.doj.getFullYear()}` : "Not available";
      const annivInfo = p.doj ? `<small>· turning ${ordinal(p.nextAnnivNum)}</small>` : "";
      events += `
        <div class="event">
          <div class="left"><span class="ico">🏆</span>
            <div><div class="lbl">Work Anniversary</div>
            <div class="val">${joined} ${annivInfo}</div></div>
          </div>
          ${annivBadge(p)}
        </div>`;
    }
    const tt = tenureText(p);
    const tenure = tt ? `<div class="tenure">⏱ Tenure: <b>${tt}</b></div>` : `<div class="tenure">⏱ Tenure: <b>—</b></div>`;
    return `
      <div class="card ${soon ? "soon" : ""}">
        <div class="card-top">
          <div class="avatar" style="background:${p.color}">${initials(p.name)}</div>
          <div><div class="card-name">${p.name}</div><div class="card-idx">#${p.i} · Team member</div></div>
        </div>
        ${events}
        ${tenure}
      </div>`;
  }).join("");
}

function renderTable(list){
  const body = document.getElementById("tableBody");
  body.innerHTML = list.map(p => {
    const joined = p.doj ? `${MONTHS[p.doj.getMonth()]} ${p.doj.getDate()}, ${p.doj.getFullYear()}` : "—";
    const tt = tenureText(p) || "—";
    const bSoon = p.bdayCd <= 7 ? "soon" : "";
    const aSoon = (p.annivCd !== null && p.annivCd <= 7) ? "soon" : "";
    const annivCdTxt = p.doj ? fmtCountdown(p.annivCd) : "—";
    return `
      <tr>
        <td><div class="t-name"><span class="t-avatar" style="background:${p.color}">${initials(p.name)}</span>${p.name}</div></td>
        <td>🎂 ${MONTHS[p.dob.month]} ${ordinal(p.dob.day)}</td>
        <td><span class="countdown ${bSoon}">${fmtCountdown(p.bdayCd)}</span></td>
        <td>${joined}</td>
        <td>${tt}</td>
        <td><span class="countdown ${aSoon}">${annivCdTxt}</span></td>
      </tr>`;
  }).join("");
}

function renderStats(){
  const cm = NOW.getMonth();
  document.getElementById("stTotal").textContent = PEOPLE.length;
  document.getElementById("stBdayMonth").textContent = PEOPLE.filter(p => p.dob.month === cm).length;
  document.getElementById("stAnnivMonth").textContent = PEOPLE.filter(p => p.doj && p.doj.getMonth() === cm).length;

  // Next up across both events
  let best = null;
  PEOPLE.forEach(p => {
    const cand = [{ cd: p.bdayCd, t: "🎂", name: p.name }];
    if(p.doj) cand.push({ cd: p.annivCd, t: "🏆", name: p.name });
    cand.forEach(c => { if(best === null || c.cd < best.cd) best = c; });
  });
  document.getElementById("stNext").textContent = best
    ? `${best.t} ${best.name} · ${best.cd === 0 ? "Today!" : fmtCountdown(best.cd)}`
    : "—";
}

function renderMonthRow(){
  const row = document.getElementById("monthRow");
  const chips = [`<button type="button" class="chip ${state.month==="all"?"active":""}" data-month="all" aria-pressed="${state.month==="all"}">All months</button>`];
  MONTHS.forEach((m, i) => {
    const active = state.month === String(i);
    chips.push(`<button type="button" class="chip ${active?"active":""}" data-month="${i}" aria-pressed="${active}">${m}</button>`);
  });
  row.innerHTML = chips.join("");
  row.querySelectorAll(".chip").forEach(c => {
    c.addEventListener("click", () => { state.month = c.dataset.month; render(); });
  });
}

function render(){
  const list = getFiltered();
  const empty = document.getElementById("emptyState");
  const cardsV = document.getElementById("cardsView");
  const tableV = document.getElementById("tableView");
  document.querySelectorAll("#viewToggle button").forEach(button => {
    const active = button.dataset.view === state.view;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  document.getElementById("countShown").textContent = list.length;
  document.getElementById("countTotal").textContent = PEOPLE.length;

  if(list.length === 0){
    empty.classList.remove("hidden");
    cardsV.classList.add("hidden");
    tableV.classList.add("hidden");
    return;
  }
  empty.classList.add("hidden");

  if(state.view === "cards"){
    cardsV.classList.remove("hidden");
    tableV.classList.add("hidden");
    renderCards(list);
  } else {
    tableV.classList.remove("hidden");
    cardsV.classList.add("hidden");
    renderTable(list);
  }
  renderMonthRow();
}

/* ---------- Events ---------- */
document.getElementById("search").addEventListener("input", e => {
  state.search = e.target.value.trim().toLowerCase();
  render();
});
document.getElementById("typeSeg").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if(!btn) return;
  state.type = btn.dataset.type;
  syncTypeSeg();
  render();
});
document.getElementById("rangeSel").addEventListener("change", e => { state.range = e.target.value; render(); });
document.getElementById("sortSel").addEventListener("change", e => { state.sort = e.target.value; render(); });
document.getElementById("viewToggle").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if(!btn) return;
  state.view = btn.dataset.view;
  render();
});

/* Table header sorting */
const tableSortMap = { name:"name", dob:"index", bdaycd:"upcoming", doj:"newest", tenure:"tenure", annivcd:"upcoming" };
document.querySelectorAll("thead th").forEach(th => {
  th.addEventListener("click", () => {
    const key = th.dataset.sort;
    if(key === "name") state.sort = "name";
    else if(key === "tenure") state.sort = "tenure";
    else if(key === "doj") state.sort = "newest";
    else if(key === "bdaycd"){ state.type = "birthday"; syncTypeSeg(); state.sort = "upcoming"; }
    else if(key === "annivcd"){ state.type = "anniversary"; syncTypeSeg(); state.sort = "upcoming"; }
    document.getElementById("sortSel").value = state.sort;
    render();
  });
});
function syncTypeSeg(){
  document.querySelectorAll("#typeSeg button").forEach(b => {
    const active = b.dataset.type === state.type;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  });
}

/* ---------- Init ---------- */
document.getElementById("todayStr").textContent =
  NOW.toLocaleDateString(undefined, { weekday:"long", month:"long", day:"numeric", year:"numeric" });

syncTypeSeg();
renderStats();
render();
})();
