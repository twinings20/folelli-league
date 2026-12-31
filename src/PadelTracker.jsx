import { useState, useEffect, useRef } from "react";

const C = {
  bg:      "#09090B",
  surface: "#141416",
  card:    "#18181B",
  border:  "#27272A",
  accent:  "#CCFF00",   // jaune fluo du TC Folelli
  green:   "#52D17C",
  red:     "#ff6b6b",
  muted:   "#9a9a9a",
  text:    "#ffffff",
  textSub: "#c9c9c9",
  blue:    "#7FB7FF",
};
const LOGO_SRC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGwAAACACAYAAADu4Iw0AAABUWlDQ1BJQ0MgUHJvZmlsZQAAeJx9kL9LAmEcxj+nhWA2RA0NDTdFwxWiQS0NahBFw2EFatN5/gS1l7uLENr6B4T+gwqa25IGGxsagqgpamtqKmgpeePuDI2oZ3k/PO/Dw5cHApOGELUhoN5wrPRKUs1kc2roGQUFT4Zpi4Sur7v8/f7U+72fvZ11u37//6twoWibwCcQNYXlgKIB+p4jXN4HJqxMNgdKy+Wyzycu530+9zKb6RQo14BqVowCKC+Alh/wywNcr+2avRvc6yPFxtaG2wNMsUwVG0ENgyYqOvE/8vNePsUOgiYWVcpUcFBJILyGIiqrNDCZQ0MlRpQYMXfn3n53vf20vnfwBEsdKeVF31vrwNkChNt9b2YRxkbgqi0My/CsIBAoleD1FEazMH4D4W27FI/510eSMPwo5ds0hA6h25Ly40jK7jEEH+Cy8QUDp2ITOrol5gAAUEFJREFUeNrtvXeYXdV57/9Zu51+zvQ+ozLqvQshQDTTjA04CAIumGrfGAc7brnXscH2xTYJjksMAScmJG4JEBsDpnfTBUJ1RtKoTO9zett1/f6YOZMRiCYN/tnJXc+zH2nO2WeX9V3v+37XW9YSy5atOnPHjq2PAArg8e6buP7660VbW5tYtGiReOCBB8Rrr73mvtU1DMNAURQKhYIBBO+9916y2Ww4lUod98gjjyiRSKQuFostHhgY8A8ODnrBYHCWYRi1tu3EksmEyGQy5HJ5pPSE3x+osG1LLxQKWJaFZdlYloWUHlLKNz+oECiKiqap6LqOYRjouoGua+i6jqKoGIbu5fO5MRBOfX2DFgwGunt7e3dFo1Hq6uqor6/3pJQH4/F4x/r167Xm5uY20zQPffKTnxSAGQgE8q7rYtv2W3bY6tWr9XA4LGtqauSiRYvkN77xjdLDynfd6e8CMAFw/fXXi6efflp55pln5MR5b7qJz+ejWCyquVyu+v777492dnaGBgcH123fvj1WXV29qru726/r+mzXdZuGh4dFPp9XpZSRVCqFoigIIbAsC8/zcByH99KEEONvLiXT2RRFQVXHgVZVFcdxCIfDKIpi+ny+QmNjI7qux4eHh3fPmjUrlcvltixevFjOmzdv2O/37zz//PNH6+rqRiORiJfNZt/qNuqmTZtETU2NvPvuu723A/GNgEkpJTfccEMJHO9IIAYCAfL5fODee++t2rFjxzzTNBfu3r27MR6Pt2YymVbP82an0+lwIpFQhRCiWCziOM47gXDYIFAURYzjII4Egij9543fvRvASuAeocnDL3XEi6kT54kjgavrOj6fD03T8Pl8biwWSyiKcqipqSnluu62efPmdZeVle06+eSTE2ecccahcDicyuVyRxwrmzZtUmpqauRdd93lTTyzFCtXrj1rzpyZj73++uva/v37rakPPTGi1J6entg999yzsKOjY9Xw8PDi7u7uatd1l46OjtYWCoWoZVm4rksulztSh7mlFxxXTeNATDlPTKdUTLeEvQ3gcur/J9obB5XyxoGuKAqGYVBVVeX5/f64z+d7vb6+vrO2trZj7ty5W0877bTtq1evTuu6br1xgG/evFkVra3zTzlwYO9TAMFgkIMHD9b+9re/nfniiy+u7e7uXpXL5RZns9kFw8PDUdM0KR1HAMUDFDH+BqW3QLxhOP8hOvSPoU0FdeJfKaX0JkBU32jffT4fuq5TU1OTj8ViB0Oh0M4ZM2a8tnbt2tdPOumktvXr1w/mcjnEn/3Z5ivWrFmV2Lp168bu7u6llmWtGxwcLEulUpimieu6byUtJWDE/xQQphnQUqd5E6IppgKpqip+v59IJEJ5eXmqoqJi+7p16/6RD334PKuqqkoGg0FZGgkThwM4QghXCOFN3OD/He/jIYSQE33tAvYEBpPfn3feeY9omUxGHx0dlRPSIxRFUaSUQkqp/k9SYX8MbaKvxVT7N6FaHSGEcF03ramqihBCSCk1AM/z/jvYjv829rIEohBClVIKTTkybf6TAKZ0HGZkD7e5/13snfA8j3A4XKUJofzJAaUoCp7nvaU2CAQCuK6L4zh/8hpjatM0LaS9zSTyjxIsKeWkFM2aNYuzzjqLZcuWMTw8TDgcJhAIAJBMJtmxYwednZ1s376dQqHwJw+Y67qepijKnxRYqqpyzjnncNVVV7Fhwwaqq6uPeP7BgwdZsWIFL774IgMDA3R1dSHeQf2/X+6taQQM7U+JSMycOZNbb72Vs88++7Dv+/v72b17N319fTiOQ6FQ4IknnqBYLNLR0UF3d/dh6rQEyhvV5Z+CLf+jl7CSVAgh+Ju/+RvOPvtsXNfFsizuvfde7rzzTnbu3MnAwMA7OnHfCNAbP7vhhhtoamric5/7HNls9h0l8g/dLMtCA3lER+YfE1g1NTVcfPHFZDIZXNdFVVU6Ojq49NJLJzt+zZo1hMNhnn76aVRVnexoKeWkNC1cuJDNmzdTX1/PP/zDP9DW1oaqqriui9/v5yMf+QhVVVVcd911f7wjeOWq1XtVVZVT3E7TOnNXFEWqqioVRSnN5KWiKO/pOuXl5XLFihWysbFR7t+/X0op5fbt2+Xll18uf/7zn8unn35atrW1yV//+tfyhBNOmLw3MHmvj3zkI/LQoUMlJ63s6uqS55577uR5c+bMkYVCQT799NOTn0317pTeQ1VV+Yf2+kx4PuS55577MgsWLd6qadr7Atj7cWzZskVKKaVpmvJI7b777pOVlZWHdXgwGJTbt2+XUkr5u9/9Tv7yl7+UUkr54IMPTl73zDPPlFJKedttt0lATgziyUF2pMH4hwbs7LPPfllR3icjVgr8HX/88Zx22mk0NDTg9/vx+/2cccYZaNq75zuqqqIoCueffz5LliwZZ0uadph9SaVS9Pf3oyjKZNyt9GpLly5l4cKF9PT08Bd/8Rf4/X4AtmzZMvn7+fPnA/DMM88c9g4llXriiSfy6U9/ms9//vMEAgGklJNB16nnv5+cQEoJS5Ys3TadElYaebFYTH7ve9+TnudNqqCXXnpJ3nLLLfIrX/mKrKmpedcjtaTWfvzjH0sppbRte1Ki9u3bJ2+77Ta5evVqWVdXJ8vLyyd/V5KSU045RUop5Z133imvuOIKKaWUjz32mIzFYpPnPvjggzIej8uqqqrDfhsKheStt94qu7u7peM4Ukopf/KTn0i/33+Ymn8/Ja4kYWeeeebL0w5YqXPXrVsnC4XCJGCllkgk5HXXXSdXrFhx2Plvd5Q67+Mf/7h0XVd6nidfffVVefrppx/W6W/1LPPnz5dDQ0OTz/DSSy9NAqMoimxsbJSJREL+27/9mwTkRH/I8vJyed9990nbtmVnZ6dMJBLSsiwppZRf+9rXJs8t2eXNmzfLdevWvc+ALV26TZ9GwEqd+7WvfU1KKaXnefKhhx6SbW1tkx32/e9/XwYCgXdNQErX/OAHPzg5AL785S9PdrimaZPEpjTq33iNJUuWyG9961vyC1/4giwrKzsMmK9//etSSilXr149eX5lZaV89tlnpZRSvvrqq/Lee++VX/3qV+W3vvUtWSwW5datW2UoFJq81/r166Vt2/J3v/vdYZpjOiSvBNgpp5zyMkuXLtum69MP2O233y49z5PZbFbOnTtX1tfXywcffFDed999srq6+k3S9XYvVrrm+eefPwn61VdfLVVVlbquH6aW3q16Kt171apVsrOzc1Lyjj/+eOn3++Xjjz8upZTypptukt/97nellFKOjY3JvXv3Std15djYmGxpaZl8vnvvvVdKKeXFF1982DNPp4SdfPLJ7x9g//iP/yillLK3t1c2NTW96SVKHVZfXy+PO+64t33B0nennXaadBxHuq77njtmKi0v3busrEzu27dPSillT0+P/Nd//VcZi8XkjTfeKKWU8oc//KEE5Jo1a+SOHTsm1aGUUv7617+eZKNnnnmm9DxPvvbaazIQCBw2AA3DmDbANm3a9LI2nRPcqa2UnxcMBolEIpNsqhQS8TyPhoYGbrzxRh544AFefvnld/QshMNhVFWd9Mi/l3Ykr30ul+PHP/4x5eXl/OxnP+PgwYOEw2E+8YlP8OCDD3LDDTcA8Oqrr7J+/XoWL17MzJkzSaVSPPPMM1iWRTgc5qtf/SpSSr7yla9QKBQOm7jffvvtCCG45pprsCzrmLwnUkqOScKm2qDSSCqN+C984QtSSild15Wnn3765Hel8ysrK+U999wjt2/fLufNm/e2BKT0+cqVK+W2bdtkf3+/3Lhx47smLe+FMPn9frljxw45MjIif/KTn8jzzz9fNjQ0vElSdF2XgPzc5z4npZTyxhtvnHzHUh98+tOfllJKef/990tN0w5zIhyNhJ1wwgnvXSUeyZh++MMflmecccZhL/LhD394kiB86UtfmjTyJWJwyy23SCmlfPHFF2Vzc/Pb2rHS56FQSC5fvlzOmTPnTedP9aqoqjJ5n3fyTkwlKqVzFi1aJH/wgx/I++67T37961+X559/vmxubpaBQEDqun6Y96RYLB4GSInILF26VMbjcZlIJOTcuXOPaXCVAFu/fv3R2bCpoH32s5+Vd999t6yrqzuMeS1cuFD29/dLKaV8+OGHpaqqk9996lOfkoVCQUop5U9/+tPJDn0nsjD1+6nM8CgSXQ7//F0yudJvy8rK5NVXXy1TqZTcv3//5BShRIDKysomScu11147CVYoFJKXXXaZ/PrXvz45sN8NQTpqwEKh0OS8R1VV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";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@600;700&family=Inter:wght@400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${C.bg}; color: ${C.text}; font-family: 'Inter', sans-serif; min-height: 100vh; }
  ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-thumb { background: #2c3d27; border-radius: 3px; }
  input, select { background: #111A12; border: 1px solid #2c3d27; color: #e8ead4; border-radius: 6px; padding: 8px 12px; font-size: 14px; outline: none; width: 100%; }
  input:focus, select:focus { border-color: #CCFF00; }
  button { cursor: pointer; border: none; font-family: 'Inter', sans-serif; font-weight: 600; border-radius: 6px; transition: all .15s; }
  @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes crownGlow { 0%,100% { box-shadow: 0 0 8px #CCFF0033; } 50% { box-shadow: 0 0 20px #CCFF0088; } }
  .crown-glow { animation: crownGlow 2.5s ease-in-out infinite; }
  @keyframes slideUpM { from { transform: translateY(100%); } to { transform: translateY(0); } }
  .slide-up { animation: popIn .22s cubic-bezier(.2,.8,.3,1) both; }
  @keyframes popIn { from { opacity: 0; transform: scale(.96) translateY(8px); } to { opacity: 1; transform: scale(1) translateY(0); } }
  .sheet-up { animation: slideUpM .3s cubic-bezier(.2,.8,.3,1) both; }
  .tile-press { transition: transform .12s ease; }
  .tile-press:active { transform: scale(.96); }
  @keyframes fadeTab { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  .fade-tab { animation: fadeTab .25s ease; }
`;

const uid = () => Math.random().toString(36).slice(2, 8);
const ELO_START = 1000;
const K = 32;
const MIN_MATCHES = 2;

// ─── Supabase (données partagées en ligne) ───────────────────────────────────
const SUPABASE_URL = "https://xxjbhyxfkhxufisfuspk.supabase.co";
const SUPABASE_KEY = "sb_publishable_lK2zV4x6xnvJZ4ts5z-Gow_iPwH22tO";
const ADMIN_CODE_STORAGE = "folelli_admin_code";
const ROW_ID = "main";   // même base qu avant (les données padel y restent, masquées)
const SAVE_RPC = "save_league_data";

async function loadFromCloud() {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/league_data?id=eq.${ROW_ID}&select=data`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` }
    });
    if (!res.ok) return { data: null, error: true };
    const rows = await res.json();
    if (Array.isArray(rows) && rows[0]?.data?.players) return { data: rows[0].data, error: false };
    return { data: null, error: false }; // base vide (pas encore initialisée)
  } catch {
    return { data: null, error: true };
  }
}

async function loadPending() {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/pending_matches?select=id,created_at,payload&order=created_at.asc`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` }
    });
    if (!res.ok) return [];
    const rows = await res.json();
    return Array.isArray(rows) ? rows : [];
  } catch { return []; }
}
async function rpcCall(name, body) {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!res.ok) return false;
    return (await res.json()) === true;
  } catch { return false; }
}

async function rpcJson(name, body) {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!res.ok) return { ok: false, error: "network" };
    return await res.json();
  } catch { return { ok: false, error: "network" }; }
}
async function loadChallenges() {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/challenges?select=id,created_at,challenger_id,target_id&order=created_at.asc`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` }
    });
    if (!res.ok) return [];
    const rows = await res.json();
    return Array.isArray(rows) ? rows : [];
  } catch { return []; }
}
const SITE_URL = "https://folelli-league.vercel.app";
// Cotes de victoire (même calcul que l'onglet Pronostics) : ELO + duels (±40) + forme sur 5 matchs (±10), marge 5 %
function winOdds(aId, bId, matches, eloStats) {
  const sA = eloStats.find(p => p.id === aId), sB = eloStats.find(p => p.id === bId);
  if (!sA || !sB || aId === bId) return null;
  const sorted = [...matches].map((m, i) => ({ ...m, _idx: i })).sort((x, y) => new Date(x.date) - new Date(y.date) || x._idx - y._idx);
  let wA = 0, wB = 0;
  sorted.forEach(m => {
    const ta = tm(m.a1, m.a2), tb = tm(m.b1, m.b2);
    const aInA = ta.includes(aId), aInB = tb.includes(aId);
    const bInA = ta.includes(bId), bInB = tb.includes(bId);
    if (!((aInA && bInB) || (aInB && bInA))) return;
    const aS = m.sets.filter(s => s.a > s.b).length, bS = m.sets.filter(s => s.b > s.a).length;
    const aWin = aS > bS;
    if ((aInA && aWin) || (!aInA && !aWin)) wA++; else wB++;
  });
  const total = wA + wB;
  const formAdj = pid => {
    const res = sorted.filter(m => tm(m.a1, m.a2, m.b1, m.b2).includes(pid)).slice(-5).map(m => {
      const aS = m.sets.filter(s => s.a > s.b).length, bS = m.sets.filter(s => s.b > s.a).length;
      const inA = tm(m.a1, m.a2).includes(pid);
      return (inA && aS > bS) || (!inA && bS > aS);
    });
    const n = res.length;
    if (n < 2) return 0;
    return 10 * (2 * res.filter(Boolean).length / n - 1) * (n / 5);
  };
  const h2hAdj = 40 * (wA - wB) / (total + 2);
  const effA = sA.elo + h2hAdj / 2 + formAdj(aId);
  const effB = sB.elo - h2hAdj / 2 + formAdj(bId);
  const pA = Math.min(0.97, Math.max(0.03, 1 / (1 + Math.pow(10, (effB - effA) / 400))));
  const od = p => Math.max(1.01, 1 / (p * 1.05));
  return { pA, oA: od(pA), oB: od(1 - pA) };
}
const fmtOdd = o => o.toFixed(2).replace(".", ",");
// Texte d'un score ; le super tie-break s'affiche entre crochets. flip = vue du joueur B
const setsText = (m, flip = false, sep = " · ") => m.sets.map((s, i) => {
  const t = flip ? `${s.b}-${s.a}` : `${s.a}-${s.b}`;
  return m.superTieBreak && i === m.sets.length - 1 ? `[${t}]` : t;
}).join(sep);
// Vérifie un score avec super tie-break : 1 set partout, puis jeu décisif d'au moins 10 points (2 d'écart)
const stbError = (sets) => {
  if (sets.length !== 3) return "Super tie-break : 2 sets puis le jeu décisif.";
  const a1 = sets[0].a > sets[0].b, a2 = sets[1].a > sets[1].b;
  if (a1 === a2) return "Super tie-break : il faut 1 set partout avant le jeu décisif.";
  const hi = Math.max(sets[2].a, sets[2].b), lo = Math.min(sets[2].a, sets[2].b);
  if (hi < 10 || hi - lo < 2) return "Super tie-break : 10 points minimum et 2 points d'écart (ex : 10-7).";
  return null;
};
const DEFI_DAYS = 14;
const normPhone = raw => {
  let s = (raw || "").replace(/[^\d+]/g, "");
  if (s.startsWith("00")) s = "+" + s.slice(2);
  if (s.startsWith("0")) s = "+33" + s.slice(1);
  else if (!s.startsWith("+") && s.length === 9) s = "+33" + s;
  return /^\+\d{8,15}$/.test(s) ? s : null;
};
const defiMessage = meName => `Je suis ${meName}, je te défie pour la ligue TC Folelli 🎾 ${SITE_URL}`;
const chatMessage = (meName, otherName) => `Salut ${otherName.split(" ")[0]}, c'est ${meName}. Pour notre défi de la ligue TC Folelli : on se cale un match ? 🎾`;
const waLink = (phone, msg) => `https://wa.me/${phone.replace("+", "")}?text=${encodeURIComponent(msg)}`;
const smsLink = (phone, msg) => `sms:${phone}&body=${encodeURIComponent(msg)}`;
const surnameOf = n => {
  const w = (n || "").split(" ");
  const up = w.filter(x => x === x.toUpperCase() && /[A-ZÀ-Ý]/.test(x));
  const s = up.length ? up.join(" ") : w[w.length - 1];
  return s.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
};

async function saveToCloud(adminCode, data) {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${SAVE_RPC}`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ admin_code: adminCode, new_data: data })
    });
    if (!res.ok) return false;
    const ok = await res.json();
    return ok === true;
  } catch {
    return false;
  }
}

function eloExpected(rA, rB) {
  return 1 / (1 + Math.pow(10, (rB - rA) / 400));
}

// ─── Streak helper ───────────────────────────────────────────────────────────
function computeStreak(pid, sorted) {
  // Walk matches newest → oldest
  const byDate = [...sorted].slice().reverse();
  let streak = 0;
  let streakType = null;
  for (const m of byDate) {
    const inA = tm(m.a1, m.a2).includes(pid);
    const inB = tm(m.b1, m.b2).includes(pid);
    if (!inA && !inB) continue;
    const aSets = m.sets.filter(s => s.a > s.b).length;
    const bSets = m.sets.filter(s => s.b > s.a).length;
    const aWin = aSets > bSets;
    const won = (inA && aWin) || (inB && !aWin);
    const cur = won ? "W" : "L";
    if (streakType === null) { streakType = cur; streak = 1; }
    else if (cur === streakType) streak++;
    else break;
  }
  return { streak, streakType };
}

// ─── Partner / rival helpers ─────────────────────────────────────────────────
function computePartnerRival(pid, sorted, players) {
  const partnerStats = {}; // partnerId → {w, total}
  const rivalStats = {};   // rivalId → {w, total}

  sorted.forEach(m => {
    const inA = tm(m.a1, m.a2).includes(pid);
    const inB = tm(m.b1, m.b2).includes(pid);
    if (!inA && !inB) return;

    const aSets = m.sets.filter(s => s.a > s.b).length;
    const bSets = m.sets.filter(s => s.b > s.a).length;
    const aWin = aSets > bSets;
    const won = (inA && aWin) || (inB && !aWin);

    const partners = inA ? tm(m.a1, m.a2).filter(x => x !== pid) : tm(m.b1, m.b2).filter(x => x !== pid);
    const rivals = inA ? tm(m.b1, m.b2) : tm(m.a1, m.a2);

    partners.forEach(id => {
      if (!partnerStats[id]) partnerStats[id] = { w: 0, total: 0 };
      partnerStats[id].total++;
      if (won) partnerStats[id].w++;
    });
    rivals.forEach(id => {
      if (!rivalStats[id]) rivalStats[id] = { w: 0, total: 0 };
      rivalStats[id].total++;
      if (won) rivalStats[id].w++;
    });
  });

  const pName = id => players.find(p => p.id === id)?.name || "?";

  // Partenaire favori = celui avec qui on a le plus joué
  const bestPartner = Object.entries(partnerStats)
    .sort(([, a], [, b]) => b.total - a.total)[0];

  // Bête noire = adversaire avec un écart de 2+ défaites (l - w >= 2), sinon aucun
  const beteNoire = Object.entries(rivalStats)
    .map(([id, s]) => [id, s, (s.total - s.w) - s.w]) // écart défaites - victoires
    .filter(([, , gap]) => gap >= 2)
    .sort(([, , a], [, , b]) => b - a)[0];

  // Victime favorite = adversaire avec un écart de 2+ victoires (w - l >= 2), sinon aucun
  const victime = Object.entries(rivalStats)
    .map(([id, s]) => [id, s, s.w - (s.total - s.w)]) // écart victoires - défaites
    .filter(([, , gap]) => gap >= 2)
    .sort(([, , a], [, , b]) => b - a)[0];

  // Rival = adversaire le plus affronté
  const rival = Object.entries(rivalStats)
    .filter(([, s]) => s.total >= 2)
    .sort(([, a], [, b]) => b.total - a.total)[0];

  const topPartners = Object.entries(partnerStats)
    .sort(([, a], [, b]) => b.total - a.total || b.w - a.w)
    .slice(0, 3)
    .map(([id, s]) => ({ name: pName(id), w: s.w, total: s.total, wr: s.total > 0 ? Math.round(s.w / s.total * 100) : 0 }));

  return {
    topPartners,
    bestPartner: bestPartner ? { name: pName(bestPartner[0]), w: bestPartner[1].w, total: bestPartner[1].total } : null,
    beteNoire: beteNoire ? { name: pName(beteNoire[0]), w: beteNoire[1].w, total: beteNoire[1].total } : null,
    victime: victime ? { name: pName(victime[0]), w: victime[1].w, total: victime[1].total } : null,
    rival: rival ? { name: pName(rival[0]), w: rival[1].w, total: rival[1].total } : null,
  };
}

// ─── Main compute ─────────────────────────────────────────────────────────────
// Un match 1v1 est stocké avec a2 = b2 = "" : tm() ignore les places vides.
const tm = (...ids) => ids.filter(Boolean);
const isSolo = m => !m.a2 && !m.b2;
const teamLbl = (fn, ids, sep = " / ", first = false) => tm(...ids).map(id => { const n = fn(id) || ""; return first ? n.split(" ")[0] : n; }).join(sep);
const soloMult = m => (isSolo(m) && m.sport !== "tennis" ? 1.25 : 1); // un 1v1 de padel pèse plus qu'un double ; en tennis tout est en simple
const kFor = (m, n) => K; // K fixe (32) pour tous les sports : la saison de tennis a une fin, les ELO repartent à zéro à la saison suivante
const startOf = p => (p && p.startElo != null ? p.startElo : ELO_START);
const matchSport = m => m.sport || "padel";
const normName = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const TENNIS_ALIASES = { "thomas balestri": "balestri", "jean paul giannorsi": "jp giannorsi" }; // noms différents du padel
const TENNIS_IMPORT = [
  ["Jean-Thomas MONDOLONI","15/1"],["Luca RIBEIRO DE OLIVEIRA","15/2"],["Pierre Jean FINALTERI","15/2"],
  ["Jean François MARCHI","15/3"],["Paul François GIACOMI","15/3"],["Carlu Maria GERONIMI","15/4"],
  ["Thomas ANDREANI","15/4"],["Emmanuel FRERIKS","15/4"],["Philippe ANDREANI","15/5"],
  ["Jean-Louis NICOLOSI","30"],["Eric GIUDICELLI","30"],["Ghjuvan-Camellu PASQUALI","30/1"],
  ["Renaud AUBOIROUX","30/1"],["Pierre Louis SUZZONI","30/1"],["Jean Noël VELLOZZI","30/1"],
  ["Patrick BOTTACCI","30/2"],["Philippe LAZZARINI","30/2"],["Frederic SIMONNET","30/2"],
  ["Florent HOURTOLOU","30/2"],["Joel FINIDORI","30/2"],["Jean-Michel VELLOZZI","30/2"],
  ["pierrefrancois PAGLIARI","30/4"],["Dominique PENARD","40"],["Thomas BALESTRI","40"],
  ["Alain-vincent ANDREOLI","NC"],["Jean paul GIANNORSI","NC"],["Jean-christophe CETTE","NC"],
  ["Theo Sales","NC"],["Joseph GIANNINELLI","NC"],["cyril-valentin VILLA","NC"],["Laurent PIETRANTONI","NC"],
];
const playsSport = (p, sport) => (p.sports || ["padel"]).includes(sport);
const TENNIS_RANKS = ["NC","40","30/5","30/4","30/3","30/2","30/1","30","15/5","15/4","15/3","15/2","15/1","15","5/6","4/6","3/6","2/6","1/6","0"];
const tennisStartElo = rank => { const i = TENNIS_RANKS.indexOf(rank); return i < 0 ? 820 : 820 + 30 * i; }; // 30 pts par échelon, 30/1 = 1000 (tennis uniquement)

// Coefficient de format : le gagnant garde ×1 (2-0 ou 2-1), le perdant perd ×1 sur un 2-0 et moins sur un 2-1 (×0.85)
const fmtMult = (m, total, won) => total === 1 ? 0.70 : (won ? 1.0 : (total === 2 ? 1.0 : 0.85)); // super tie-break (compté comme 3e set) : victoire x1, défaite x0,85

function computeElo(players, matches) {
  const ratings = {};
  const played = {};
  players.forEach(p => { ratings[p.id] = startOf(p); played[p.id] = 0; });

  const sorted = [...matches].map((m, i) => ({ ...m, _idx: i })).sort((a, b) => new Date(a.date) - new Date(b.date) || a._idx - b._idx);
  const history = {};
  players.forEach(p => { history[p.id] = [{ after: startOf(p), matchId: null }]; });
  const ratingSnapshots = []; // snapshot of all ratings after each match

  sorted.forEach(m => {
    const aSets = m.sets.filter(s => s.a > s.b).length;
    const bSets = m.sets.filter(s => s.b > s.a).length;
    const aWin = aSets > bSets;
    // 1 set → ×0.70 | 2-0 → ×1.0 | 2-1 (ou 1-1 + super tie-break) → gagnant ×1.0, perdant ×0.85
    const totalSetsPlayed = aSets + bSets;
    const kMultOf = won => fmtMult(m, totalSetsPlayed, won) * soloMult(m);

    const teamA = tm(m.a1, m.a2).filter(id => ratings[id] !== undefined);
    const teamB = tm(m.b1, m.b2).filter(id => ratings[id] !== undefined);
    const avgA = teamA.reduce((s, id) => s + ratings[id], 0) / (teamA.length || 1);
    const avgB = teamB.reduce((s, id) => s + ratings[id], 0) / (teamB.length || 1);
    const expA = eloExpected(avgA, avgB);
    const expB = 1 - expA;
    const scoreA = aWin ? 1 : 0;
    const scoreB = aWin ? 0 : 1;
    const newRatings = { ...ratings };

    teamA.forEach(id => {
      const delta = Math.round(kFor(m, played[id] || 0) * kMultOf(aWin) * (scoreA - expA));
      newRatings[id] = ratings[id] + delta;
      played[id] = (played[id] || 0) + 1;
      history[id].push({ after: newRatings[id], matchId: m.id, delta });
    });
    teamB.forEach(id => {
      const delta = Math.round(kFor(m, played[id] || 0) * kMultOf(!aWin) * (scoreB - expB));
      newRatings[id] = ratings[id] + delta;
      played[id] = (played[id] || 0) + 1;
      history[id].push({ after: newRatings[id], matchId: m.id, delta });
    });
    Object.assign(ratings, newRatings);
    ratingSnapshots.push({ ...ratings });
  });

  const stats = players.map(p => {
    const wins = sorted.filter(m => {
      const aSets = m.sets.filter(s => s.a > s.b).length;
      const bSets = m.sets.filter(s => s.b > s.a).length;
      const aWin = aSets > bSets;
      return (aWin && tm(m.a1, m.a2).includes(p.id)) || (!aWin && tm(m.b1, m.b2).includes(p.id));
    }).length;
    const losses = (played[p.id] || 0) - wins;
    const elo = ratings[p.id] ?? ELO_START;
    // Jeux gagnés / perdus + nombre de sets joués (hors STB)
    let gamesW = 0, gamesL = 0, setsPlayed = 0;
    sorted.forEach(m => {
      const inA = tm(m.a1, m.a2).includes(p.id);
      const inB = tm(m.b1, m.b2).includes(p.id);
      if (!inA && !inB) return;
      const realSets = m.superTieBreak ? m.sets.slice(0, -1) : m.sets; // exclure le STB des jeux
      realSets.forEach(s => {
        if (inA) { gamesW += s.a; gamesL += s.b; }
        else     { gamesW += s.b; gamesL += s.a; }
        setsPlayed++;
      });
    });
    const hist = history[p.id] || [];
    const lastDelta = hist.length > 1 ? hist[hist.length - 1].delta : null;
    const { streak, streakType } = computeStreak(p.id, sorted);
    const { bestPartner, beteNoire, victime, rival, topPartners } = computePartnerRival(p.id, sorted, players);
    // Évolution du classement sur les 5 derniers matchs du joueur
    const playerMatchIndexes = [];
    sorted.forEach((m, idx) => {
      if (tm(m.a1, m.a2, m.b1, m.b2).includes(p.id)) playerMatchIndexes.push(idx);
    });
    const qualifiedIds = players.filter(pl => (played[pl.id] || 0) >= MIN_MATCHES).map(pl => pl.id);
    const rankHistory = playerMatchIndexes.slice(-5).map(idx => {
      const snap = ratingSnapshots[idx];
      if (!snap) return null;
      const ranked = players.map(pl => ({ id: pl.id, elo: snap[pl.id] ?? ELO_START }))
        .sort((a, b) => b.elo - a.elo);
      return ranked.findIndex(r => r.id === p.id) + 1;
    }).filter(r => r !== null);
    const rankHistoryQ = playerMatchIndexes.slice(-5).map(idx => {
      const snap = ratingSnapshots[idx];
      if (!snap) return null;
      const ranked = players.filter(pl => qualifiedIds.includes(pl.id))
        .map(pl => ({ id: pl.id, elo: snap[pl.id] ?? ELO_START }))
        .sort((a, b) => b.elo - a.elo);
      const pos = ranked.findIndex(r => r.id === p.id);
      return pos >= 0 ? pos + 1 : null;
    }).filter(r => r !== null);

    // Points de la courbe interactive : rang + détail du match (5 derniers)
    const last5Idx = playerMatchIndexes.slice(-5);
    const curvePoints = last5Idx.map((idx, k) => {
      const m = sorted[idx];
      const aS = m.sets.filter(s => s.a > s.b).length;
      const bS = m.sets.filter(s => s.b > s.a).length;
      const inA = tm(m.a1, m.a2).includes(p.id);
      const won = (inA && aS > bS) || (!inA && bS > aS);
      const partnerId = inA ? (m.a1 === p.id ? m.a2 : m.a1) : (m.b1 === p.id ? m.b2 : m.b1);
      const opps = inA ? tm(m.b1, m.b2) : tm(m.a1, m.a2);
      const pn = id => players.find(pl => pl.id === id)?.name || "?";
      const setsTxt = setsText(m, !inA);
      const d = new Date(m.date);
      const dateShort = `${d.getDate()}/${d.getMonth() + 1}`;
      const dateLong = d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
      const histEntry = (history[p.id] || []).find(h => h.matchId === m.id);
      const delta = histEntry ? histEntry.delta : 0;
      // Rang (tous joueurs) après ce match
      const snap = ratingSnapshots[idx];
      const rankedAll = players.map(pl => ({ id: pl.id, elo: snap ? (snap[pl.id] ?? ELO_START) : ELO_START })).sort((a, b) => b.elo - a.elo);
      const rank = rankedAll.findIndex(r => r.id === p.id) + 1;
      // Rang qualifiés après ce match
      const rankedQ = players.filter(pl => qualifiedIds.includes(pl.id))
        .map(pl => ({ id: pl.id, elo: snap ? (snap[pl.id] ?? ELO_START) : ELO_START })).sort((a, b) => b.elo - a.elo);
      const posQ = rankedQ.findIndex(r => r.id === p.id);
      const rankQ = posQ >= 0 ? posQ + 1 : null;
      return { rank, rankQ, dateShort, dateLong, won, partner: partnerId ? pn(partnerId) : "Solo", opp1: pn(opps[0]), opp2: opps[1] ? pn(opps[1]) : "", setsTxt, delta };
    });

    // 5 derniers matchs (enrichis)
    const pNameL = id => players.find(pl => pl.id === id)?.name || "?";
    const last5 = sorted.filter(m => tm(m.a1, m.a2, m.b1, m.b2).includes(p.id)).slice(-5).map(m => {
      const aSets = m.sets.filter(s => s.a > s.b).length;
      const bSets = m.sets.filter(s => s.b > s.a).length;
      const inA = tm(m.a1, m.a2).includes(p.id);
      const won = (inA && aSets>bSets)||(!inA && bSets>aSets);
      const partnerId = inA ? (m.a1 === p.id ? m.a2 : m.a1) : (m.b1 === p.id ? m.b2 : m.b1);
      const opps = inA ? tm(m.b1, m.b2) : tm(m.a1, m.a2);
      const setsTxt = setsText(m, !inA);
      const dateTxt = new Date(m.date).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
      return { won, partner: partnerId ? pNameL(partnerId) : "Solo", opp1: pNameL(opps[0]), opp2: opps[1] ? pNameL(opps[1]) : "", setsTxt, dateTxt };
    }).reverse();

    // Performance par format
    const formats = { "2-0": {w:0,l:0}, "2-1": {w:0,l:0}, "STB": {w:0,l:0}, "1set": {w:0,l:0} };
    sorted.forEach(m => {
      const inA = tm(m.a1, m.a2).includes(p.id), inB = tm(m.b1, m.b2).includes(p.id);
      if (!inA && !inB) return;
      const aSets = m.sets.filter(s=>s.a>s.b).length, bSets = m.sets.filter(s=>s.b>s.a).length;
      const won = (inA && aSets>bSets)||(!inA && bSets>aSets);
      const total = aSets + bSets;
      let fmt = total === 1 ? "1set" : m.superTieBreak ? "STB" : total === 2 ? "2-0" : "2-1";
      if (formats[fmt]) { if (won) formats[fmt].w++; else formats[fmt].l++; }
    });

    return { id: p.id, name: p.name, elo, played: played[p.id] || 0, wins, losses, lastDelta, history: hist, streak, streakType, bestPartner, beteNoire, victime, rival, topPartners, gamesW, gamesL, setsPlayed, last5, formats, rankHistory, rankHistoryQ, curvePoints };
  });

  stats.sort((a, b) => b.elo - a.elo || b.wins - a.wins);
  stats.forEach((p, i) => { p.currentRank = i + 1; });
  const qualifiedStats = stats.filter(p => p.played >= MIN_MATCHES);
  qualifiedStats.forEach((p, i) => { p.currentRankQ = i + 1; });

  // Difficulté du calendrier : formule hybride = moyenne entre l'ELO de l'adversaire
  // au moment du match et son ELO actuel (corrige les débutants sous-cotés à 1000)
  stats.forEach(p => {
    let totalOpp = 0, count = 0;
    sorted.forEach((m, idx) => {
      const inA = tm(m.a1, m.a2).includes(p.id);
      const inB = tm(m.b1, m.b2).includes(p.id);
      if (!inA && !inB) return;
      const pre = idx > 0 ? ratingSnapshots[idx - 1] : null;
      const g = id => {
        const atMatch = pre ? (pre[id] ?? ELO_START) : ELO_START;
        const current = ratings[id] ?? ELO_START;
        return (atMatch + current) / 2;
      };
      const opps = inA ? tm(m.b1, m.b2) : tm(m.a1, m.a2);
      totalOpp += opps.reduce((s, o) => s + g(o), 0) / (opps.length || 1);
      count++;
    });
    p.avgOppElo = count > 0 ? Math.round(totalOpp / count) : null;
  });
  const calSorted = qualifiedStats.filter(p => p.avgOppElo !== null).slice().sort((a, b) => b.avgOppElo - a.avgOppElo);
  calSorted.forEach((p, i) => { p.calRank = i + 1; });
  stats.calCount = calSorted.length;

  // Compute rank movement vs previous match
  // Re-run ELO without the last match to get previous ranks
  if (sorted.length > 0) {
    const prevRatings = {};
    players.forEach(p => { prevRatings[p.id] = startOf(p); });
    const pc = {};
    const withoutLast = sorted.slice(0, -1);
    withoutLast.forEach(m => {
      const aSets = m.sets.filter(s => s.a > s.b).length;
      const bSets = m.sets.filter(s => s.b > s.a).length;
      const aWin = aSets > bSets;
      const totalSetsPlayed = aSets + bSets;
      const kMultOf = won => fmtMult(m, totalSetsPlayed, won) * soloMult(m);
      const tA = tm(m.a1, m.a2).filter(id => prevRatings[id] !== undefined);
      const tB = tm(m.b1, m.b2).filter(id => prevRatings[id] !== undefined);
      const avgA = tA.reduce((s, id) => s + prevRatings[id], 0) / (tA.length || 1);
      const avgB = tB.reduce((s, id) => s + prevRatings[id], 0) / (tB.length || 1);
      const expA = 1 / (1 + Math.pow(10, (avgB - avgA) / 400));
      const nr = { ...prevRatings };
      tA.forEach(id => { nr[id] = prevRatings[id] + Math.round(kFor(m, pc[id] || 0) * kMultOf(aWin) * ((aWin ? 1 : 0) - expA)); });
      tB.forEach(id => { nr[id] = prevRatings[id] + Math.round(kFor(m, pc[id] || 0) * kMultOf(!aWin) * ((aWin ? 0 : 1) - (1 - expA))); });
      [...tA, ...tB].forEach(id => { pc[id] = (pc[id] || 0) + 1; });
      Object.assign(prevRatings, nr);
    });
    const prevStats = players.map(p => ({ id: p.id, elo: prevRatings[p.id] ?? ELO_START }))
      .sort((a, b) => b.elo - a.elo);
    const prevRankMap = {};
    prevStats.forEach((p, i) => { prevRankMap[p.id] = i + 1; });
    stats.forEach((p, i) => {
      const prevRank = prevRankMap[p.id];
      p.rankMove = prevRank !== undefined ? prevRank - (i + 1) : 0;
    });
  } else {
    stats.forEach(p => { p.rankMove = 0; });
  }


  // ── Historique des règnes (#1 après chaque match) ──
  const reigns = [];
  ratingSnapshots.forEach((snap, idx) => {
    const ranked = players.map(pl => ({ id: pl.id, elo: snap[pl.id] ?? ELO_START }))
      .sort((a, b) => b.elo - a.elo);
    const top = ranked[0]?.id;
    if (!top) return;
    if (reigns.length === 0 || reigns[reigns.length - 1].id !== top) {
      reigns.push({ id: top, start: idx + 1, length: 1, date: sorted[idx]?.date });
    } else {
      reigns[reigns.length - 1].length++;
    }
  });
  stats.reigns = reigns;
  stats.snapshots = ratingSnapshots;

  return stats;
}


// ─── Joueur du mois ───────────────────────────────────────────────────────────
// Score = ΔELO du mois + 3×victoires + (% jeux gagnés − 50)/2 · min 2 matchs
// Agrège les scores mensuels en trimestres et années
// Trimestres calendaires : T1 janv-mars, T2 avr-juin, T3 juil-sept, T4 oct-déc
// Trophées de l'année : Attaquant (jeux gagnés/set), Défenseur (jeux encaissés/set), Progression
// Seuil 5 matchs/an pour Attaquant & Défenseur. Progression 2026 : départ = ELO au 3e match (éligible dès 4 matchs).
// ─── Périodes de saison : "mois" du 21 au 21, saison de 12 mois à partir du 21 décembre ───
const periodKeyOf = date => {
  const d = new Date(date);
  let y = d.getFullYear(), mo = d.getMonth() + 1;
  if (d.getDate() < 21) { mo--; if (mo === 0) { mo = 12; y--; } }
  return `${y}-${String(mo).padStart(2, "0")}`;
};
const seasonOfPeriod = key => { const [y, mo] = key.split("-").map(Number); return String(mo >= 12 ? y : y - 1); };
const seasonOfDate = date => seasonOfPeriod(periodKeyOf(date));
const seasonLabel = s => `${s}-${String(Number(s) + 1).slice(2)}`;
const MOIS_COURTS = ["", "janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const periodEnd = key => { const [y, mo] = key.split("-").map(Number); return new Date(y, mo, 21); }; // 21 du mois suivant
const periodRangeLabel = key => { const [y, mo] = key.split("-").map(Number); const nx = mo === 12 ? 1 : mo + 1; return `${MOIS_COURTS[mo]} → ${MOIS_COURTS[nx]} ${mo === 12 ? y + 1 : y}`; };


// ─── Fin de saison (réglable par l'admin) + simulation du titre ───
const DEFAULT_SEASON_END = "2027-12-16";
const SEASON_START = new Date(2026, 11, 21);
const recentForm = (matches, pid) => [...matches].map((m, i) => ({ m, i }))
  .filter(({ m }) => [m.a1, m.a2, m.b1, m.b2].includes(pid))
  .sort((a, b) => new Date(a.m.date) - new Date(b.m.date) || a.i - b.i).slice(-5)
  .map(({ m }) => {
    const aS = m.sets.filter(s => s.a > s.b).length, bS = m.sets.filter(s => s.b > s.a).length;
    return [m.a1, m.a2].includes(pid) ? aS > bS : bS > aS;
  });
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// Simulation de Monte-Carlo de la fin de saison : renvoie { id: probabilité de finir n°1 }
const _simCache = {};
function simulateTitle(stats, now, endDate, N = 3000) {
  const key = stats.map(s => `${s.id}:${s.elo}:${s.played}`).join(",") + `|${endDate.getTime()}|${Math.floor(now / 86400000)}`;
  if (!_simCache[key]) { for (const k in _simCache) delete _simCache[k]; _simCache[key] = simulateTitleRaw(stats, now, endDate, N); }
  return _simCache[key];
}
function simulateTitleRaw(stats, now, endDate, N) {
  const n = stats.length;
  if (n < 2) return null;
  const R = Math.max(0, (endDate - now) / 86400000);
  const probs = {};
  if (R <= 0) { const top = [...stats].sort((a, b) => b.elo - a.elo)[0]; stats.forEach(s => { probs[s.id] = s.id === top.id ? 1 : 0; }); return probs; }
  const t = Math.max(7, (now - SEASON_START) / 86400000);
  const g = stats.reduce((s, x) => s + x.played, 0) / (n * t);
  const lam0 = Math.max(g, 0.04);           // au moins ~1 match par mois et par joueur
  const a = 30;
  const lam = stats.map(s => (s.played + a * lam0) / (t + a));   // matchs par jour
  const M = lam.reduce((s, x) => s + x, 0) * R / 2;              // matchs attendus d'ici la fin
  const sd = stats.map(s => 150 / Math.sqrt(1 + s.played));       // incertitude sur le niveau
  const rng = mulberry32(Math.floor(now / 86400000) * 31 + stats.reduce((s, x) => s + x.played, 0));
  const gauss = () => { let u = 0, v = 0; while (u === 0) u = rng(); v = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const totalLam = lam.reduce((s, x) => s + x, 0);
  const wins = new Array(n).fill(0);
  for (let sim = 0; sim < N; sim++) {
    const elo = stats.map(s => s.elo);                              // ELO affiché (celui qui fait le classement)
    const theta = stats.map((s, i) => s.elo + gauss() * sd[i]);     // niveau réel, inconnu : sert à décider qui gagne
    const K = Math.max(0, Math.round(M + gauss() * Math.sqrt(M)));
    for (let k = 0; k < K; k++) {
      let r = rng() * totalLam, i = 0;
      while (i < n - 1 && (r -= lam[i]) > 0) i++;
      let tot = 0; const w = new Array(n);
      for (let j = 0; j < n; j++) { w[j] = j === i ? 0 : lam[j] * Math.exp(-Math.abs(elo[i] - elo[j]) / 300); tot += w[j]; }
      let r2 = rng() * tot, j = 0;
      while (j < n - 1 && (r2 -= w[j]) > 0) j++;
      if (j === i) j = (i + 1) % n;
      const pTrue = 1 / (1 + Math.pow(10, (theta[j] - theta[i]) / 400));
      const iWins = rng() < pTrue;
      const pTW = iWins ? pTrue : 1 - pTrue;
      const psw = 0.5 + (pTW - 0.5) * 0.69;
      const two0 = rng() < Math.min(1, psw * psw / pTW);
      const mult = two0 ? 1 : 0.85;
      const win = iWins ? i : j, lose = iWins ? j : i;
      const pE = 1 / (1 + Math.pow(10, (elo[iWins ? j : i] - elo[iWins ? i : j]) / 400)); // attente ELO du vainqueur
      elo[win] += 32 * (1 - pE);
      elo[lose] -= 32 * mult * (1 - pE);
    }
    let best = 0; for (let q = 1; q < n; q++) if (elo[q] > elo[best]) best = q;
    wins[best]++;
  }
  // deux joueurs au même ELO et au même nombre de matchs ont exactement la même chance
  const grp = {};
  stats.forEach((s, i) => { const k = `${s.elo}:${s.played}`; (grp[k] = grp[k] || []).push(i); });
  Object.values(grp).forEach(ix => { const avg = ix.reduce((t, i) => t + wins[i], 0) / ix.length / N; ix.forEach(i => { probs[stats[i].id] = avg; }); });
  return probs;
}

// ─── Extras tennis pour l'Accueil ───
function tennisExtras(players, matches) {
  const sorted = [...matches].map((m, i) => ({ ...m, _i: i })).sort((a, b) => new Date(a.date) - new Date(b.date) || a._i - b._i);
  const third = {}, seven = {}, cur = {}, best = {}, duelMap = {}, bagF = {}, bagA = {};
  players.forEach(p => { third[p.id] = 0; seven[p.id] = 0; cur[p.id] = 0; best[p.id] = 0; bagF[p.id] = 0; bagA[p.id] = 0; });
  sorted.forEach(m => {
    const aS = m.sets.filter(s => s.a > s.b).length, bS = m.sets.filter(s => s.b > s.a).length;
    const aWin = aS > bS;
    const W = aWin ? tm(m.a1, m.a2) : tm(m.b1, m.b2), L = aWin ? tm(m.b1, m.b2) : tm(m.a1, m.a2);
    if (m.sets.length >= 3 && !m.superTieBreak) W.forEach(id => { if (third[id] !== undefined) third[id]++; });
    (m.superTieBreak ? m.sets.slice(0, -1) : m.sets).forEach(s => {
      const hi = Math.max(s.a, s.b), lo = Math.min(s.a, s.b);
      if (hi === 6 && lo === 0) { (s.a > s.b ? tm(m.a1, m.a2) : tm(m.b1, m.b2)).forEach(id => { if (bagF[id] !== undefined) bagF[id]++; }); (s.a > s.b ? tm(m.b1, m.b2) : tm(m.a1, m.a2)).forEach(id => { if (bagA[id] !== undefined) bagA[id]++; }); }
      if (hi === 7 && (lo === 5 || lo === 6)) (s.a > s.b ? tm(m.a1, m.a2) : tm(m.b1, m.b2)).forEach(id => { if (seven[id] !== undefined) seven[id]++; });
    });
    W.forEach(id => { if (cur[id] !== undefined) { cur[id]++; best[id] = Math.max(best[id], cur[id]); } });
    L.forEach(id => { if (cur[id] !== undefined) cur[id] = 0; });
    const A = tm(m.a1, m.a2)[0], B = tm(m.b1, m.b2)[0];
    if (A && B) {
      const [x, y] = A < B ? [A, B] : [B, A];
      const k = x + "|" + y;
      if (!duelMap[k]) duelMap[k] = { x, y, n: 0, wx: 0, wy: 0 };
      duelMap[k].n++;
      if ((aWin ? A : B) === x) duelMap[k].wx++; else duelMap[k].wy++;
    }
  });
  return { third, seven, best, bagF, bagA, duels: Object.values(duelMap) };
}

function computeYearTrophies(players, matches, year) {
  year = String(year);
  const sorted = [...matches].map((m, i) => ({ ...m, _i: i }))
    .sort((a, b) => new Date(a.date) - new Date(b.date) || a._i - b._i);

  // Reconstruire les ELO chronologiquement pour connaître l'ELO à chaque match d'un joueur
  const K = 32, START = 1000;
  const ratings = {};
  players.forEach(p => { ratings[p.id] = startOf(p); });
  const eloAtMatch = {}; // playerId -> [{date, eloBefore, eloAfter, year}]
  players.forEach(p => { eloAtMatch[p.id] = []; });

  sorted.forEach(m => {
    const aS = m.sets.filter(s => s.a > s.b).length;
    const bS = m.sets.filter(s => s.b > s.a).length;
    const aWin = aS > bS; const total = aS + bS;
    const kMo = won => fmtMult(m, total, won) * soloMult(m);
    const tAx = tm(m.a1, m.a2), tBx = tm(m.b1, m.b2);
    const avgA = tAx.reduce((s, id) => s + ratings[id], 0) / (tAx.length || 1);
    const avgB = tBx.reduce((s, id) => s + ratings[id], 0) / (tBx.length || 1);
    const eA = 1 / (1 + Math.pow(10, (avgB - avgA) / 400));
    const dA = Math.round(kFor(m, eloAtMatch[tAx[0]]?.length || 0) * kMo(aWin) * ((aWin ? 1 : 0) - eA));
    const dB = Math.round(kFor(m, eloAtMatch[tBx[0]]?.length || 0) * kMo(!aWin) * ((aWin ? 0 : 1) - (1 - eA)));
    const y = seasonOfDate(m.date);
    tm(m.a1, m.a2).forEach(id => { eloAtMatch[id].push({ before: ratings[id], after: ratings[id] + dA, year: y }); ratings[id] += dA; });
    tm(m.b1, m.b2).forEach(id => { eloAtMatch[id].push({ before: ratings[id], after: ratings[id] + dB, year: y }); ratings[id] += dB; });
  });

  // Stats de jeux par set, sur l'année demandée
  const stat = {};
  players.forEach(p => { stat[p.id] = { gW: 0, gL: 0, sets: 0, played: 0 }; });
  sorted.forEach(m => {
    if (seasonOfDate(m.date) !== year) return;
    const real = m.superTieBreak ? m.sets.slice(0, -1) : m.sets;
    [[m.a1, "A"], [m.a2, "A"], [m.b1, "B"], [m.b2, "B"]].forEach(([id, team]) => {
      if (!stat[id]) return;
      stat[id].played++;
      real.forEach(s => {
        const mine = team === "A" ? s.a : s.b;
        const theirs = team === "A" ? s.b : s.a;
        stat[id].gW += mine; stat[id].gL += theirs; stat[id].sets++;
      });
    });
  });

  const pName = id => players.find(p => p.id === id)?.name || "?";

  // Attaquant & Défenseur : seuil 5 matchs/an, égalité → plus de matchs
  const eligibleAD = players.map(p => p.id).filter(id => stat[id].played >= 5 && stat[id].sets > 0);
  const attaquant = eligibleAD
    .map(id => ({ id, name: pName(id), val: stat[id].gW / stat[id].sets, played: stat[id].played, sets: stat[id].sets }))
    .sort((a, b) => b.val - a.val || b.played - a.played);
  const defenseur = eligibleAD
    .map(id => ({ id, name: pName(id), val: stat[id].gL / stat[id].sets, played: stat[id].played, sets: stat[id].sets }))
    .sort((a, b) => a.val - b.val || b.played - a.played);

  // Progression
  const progression = players.map(p => p.id).map(id => {
    const ms = eloAtMatch[id].filter(e => e.year === year);
    if (ms.length === 0) return null;
    const careerThisYearCount = ms.length;
    // base = ELO avant le 1er match de la saison (= ELO de départ FFT pour la 1re saison)
    if (ms.length < MIN_MATCHES) return null;
    const base = ms[0].before;
    const current = eloAtMatch[id][eloAtMatch[id].length - 1].after;
    return { id, name: pName(id), val: current - base, played: careerThisYearCount };
  }).filter(Boolean).sort((a, b) => b.val - a.val || b.played - a.played);

  return { attaquant, defenseur, progression };
}

function computePeriods(players, matches) {
  const rawMonthly = computeMonthly(players, matches); // { "YYYY-MM": [ {id, score, dElo, wins, played, pct}, ... ] }
  const pName = id => players.find(p => p.id === id)?.name || "?";

  // Éligibilité aux titres : réservée aux joueurs du classement officiel (MIN_MATCHES en carrière)
  const careerCount = {};
  matches.forEach(m => tm(m.a1, m.a2, m.b1, m.b2).forEach(id => { careerCount[id] = (careerCount[id] || 0) + 1; }));
  const eligible = id => (careerCount[id] || 0) >= MIN_MATCHES;

  const monthly = {};
  Object.entries(rawMonthly).forEach(([month, rows]) => {
    const kept = rows.filter(r => eligible(r.id));
    if (kept.length > 0) monthly[month] = kept;
  });


  const aggregate = keyFn => {
    const buckets = {}; // periodKey -> playerId -> cumulScore
    Object.entries(monthly).forEach(([month, rows]) => {
      const key = keyFn(month);
      if (!buckets[key]) buckets[key] = {};
      rows.forEach(r => {
        buckets[key][r.id] = (buckets[key][r.id] || 0) + r.score;
      });
    });
    const result = {};
    Object.entries(buckets).forEach(([key, byPlayer]) => {
      const rows = Object.entries(byPlayer)
        .map(([id, score]) => ({ id, score: Math.round(score * 10) / 10 }))
        .sort((a, b) => b.score - a.score);
      if (rows.length > 0) result[key] = rows;
    });
    return result;
  };

  const quarters = {};
  const years = aggregate(m => seasonOfPeriod(m));

  return { monthly, quarters, years, pName };
}

function computeMonthly(players, matches) {
  const sorted = [...matches].map((m, i) => ({ ...m, _idx: i })).sort((a, b) => new Date(a.date) - new Date(b.date) || a._idx - b._idx);
  const ratings = {};
  const mcnt = {};
  players.forEach(p => { ratings[p.id] = startOf(p); });
  const monthly = {}; // month -> playerId -> stats

  sorted.forEach(m => {
    const month = periodKeyOf(m.date);
    const aS = m.sets.filter(s => s.a > s.b).length;
    const bS = m.sets.filter(s => s.b > s.a).length;
    const aWin = aS > bS;
    const total = aS + bS;
    const kMo = won => fmtMult(m, total, won) * soloMult(m);
    const tA = tm(m.a1, m.a2).filter(id => ratings[id] !== undefined);
    const tB = tm(m.b1, m.b2).filter(id => ratings[id] !== undefined);
    const avgA = tA.reduce((s, id) => s + ratings[id], 0) / (tA.length || 1);
    const avgB = tB.reduce((s, id) => s + ratings[id], 0) / (tB.length || 1);
    const expA = 1 / (1 + Math.pow(10, (avgB - avgA) / 400));
    const dA = Math.round(kFor(m, mcnt[tA[0]] || 0) * kMo(aWin) * ((aWin ? 1 : 0) - expA));
    const dB = Math.round(kFor(m, mcnt[tB[0]] || 0) * kMo(!aWin) * ((aWin ? 0 : 1) - (1 - expA)));
    [...tA, ...tB].forEach(id => { mcnt[id] = (mcnt[id] || 0) + 1; });
    const real = m.superTieBreak ? m.sets.slice(0, -1) : m.sets;
    const gA = real.reduce((s, x) => s + x.a, 0);
    const gB = real.reduce((s, x) => s + x.b, 0);
    if (!monthly[month]) monthly[month] = {};
    const upd = (id, delta, won, gw, gl) => {
      if (ratings[id] === undefined) return;
      if (!monthly[month][id]) monthly[month][id] = { dElo: 0, wins: 0, played: 0, gW: 0, gL: 0 };
      const s = monthly[month][id];
      s.dElo += delta; s.played += 1; s.gW += gw; s.gL += gl;
      if (won) s.wins += 1;
      ratings[id] += delta;
    };
    tA.forEach(id => upd(id, dA, aWin, gA, gB));
    tB.forEach(id => upd(id, dB, !aWin, gB, gA));
  });

  // Build ranked list per month
  const result = {};
  Object.entries(monthly).forEach(([month, byPlayer]) => {
    const rows = Object.entries(byPlayer)
      .filter(([, s]) => s.played >= 2)
      .map(([id, s]) => {
        const pct = (s.gW + s.gL) > 0 ? (s.gW / (s.gW + s.gL)) * 100 : 50;
        const score = s.dElo + 5 * s.wins + (pct - 50) / 2;
        return { id, score: Math.round(score * 10) / 10, dElo: s.dElo, wins: s.wins, played: s.played, pct: Math.round(pct) };
      })
      .sort((a, b) => b.score - a.score || b.dElo - a.dElo || b.pct - a.pct);
    if (rows.length > 0) result[month] = rows;
  });
  return result;
}

// ─── Duo stats ────────────────────────────────────────────────────────────────
function computeDuos(players, matches) {
  const duos = {};
  const sorted = [...matches].map((m, i) => ({ ...m, _idx: i })).sort((a, b) => new Date(a.date) - new Date(b.date) || a._idx - b._idx);

  // Individual win rates for complementarity
  const indiv = {};
  players.forEach(p => { indiv[p.id] = { w: 0, l: 0 }; });

  const getDuo = (p1, p2) => {
    const key = [p1, p2].sort().join("__");
    if (!duos[key]) duos[key] = {
      key, p1: [p1,p2].sort()[0], p2: [p1,p2].sort()[1],
      w: 0, l: 0, elo: ELO_START, gamesW: 0, gamesL: 0, matchList: []
    };
    return duos[key];
  };

  sorted.forEach(m => {
    if (isSolo(m)) return; // pas de duo en 1v1
    const aSets = m.sets.filter(s => s.a > s.b).length;
    const bSets = m.sets.filter(s => s.b > s.a).length;
    const aWin = aSets > bSets;
    const totalSetsPlayed = aSets + bSets;
    const kMult = m.superTieBreak ? 0.70 : totalSetsPlayed === 1 ? 0.70 : totalSetsPlayed === 2 ? 1.0 : 0.85;

    const duoA = getDuo(m.a1, m.a2);
    const duoB = getDuo(m.b1, m.b2);

    // Duo ELO transfer
    const expA = eloExpected(duoA.elo, duoB.elo);
    const deltaA = Math.round(K * kMult * ((aWin ? 1 : 0) - expA));
    const deltaB = Math.round(K * kMult * ((aWin ? 0 : 1) - (1 - expA)));
    duoA.elo += deltaA;
    duoB.elo += deltaB;

    // Games
    const realSetsD = m.superTieBreak ? m.sets.slice(0, -1) : m.sets;
    const gamesA = realSetsD.reduce((s, x) => s + x.a, 0);
    const gamesB = realSetsD.reduce((s, x) => s + x.b, 0);
    duoA.gamesW += gamesA; duoA.gamesL += gamesB;
    duoB.gamesW += gamesB; duoB.gamesL += gamesA;

    // W/L + match list
    if (aWin) { duoA.w++; duoB.l++; } else { duoB.w++; duoA.l++; }
    duoA.matchList.push({ ...m, won: aWin, isTeamA: true, deltaElo: deltaA });
    duoB.matchList.push({ ...m, won: !aWin, isTeamA: false, deltaElo: deltaB });

    // Individual W/L
    tm(m.a1, m.a2).forEach(id => { if (indiv[id]) { if (aWin) indiv[id].w++; else indiv[id].l++; } });
    tm(m.b1, m.b2).forEach(id => { if (indiv[id]) { if (!aWin) indiv[id].w++; else indiv[id].l++; } });
  });

  const pName = id => players.find(p => p.id === id)?.name || "?";

  return Object.values(duos)
    .filter(d => d.w + d.l >= 2)
    .map(d => {
      const played = d.w + d.l;
      const winRate = Math.round((d.w / played) * 100);
      // Complémentarité : win rate du duo vs moyenne des win rates individuels
      const wr1 = indiv[d.p1] && (indiv[d.p1].w + indiv[d.p1].l) > 0 ? indiv[d.p1].w / (indiv[d.p1].w + indiv[d.p1].l) : 0;
      const wr2 = indiv[d.p2] && (indiv[d.p2].w + indiv[d.p2].l) > 0 ? indiv[d.p2].w / (indiv[d.p2].w + indiv[d.p2].l) : 0;
      const avgIndiv = Math.round(((wr1 + wr2) / 2) * 100);
      const synergy = winRate - avgIndiv;
      return {
        ...d, played, winRate,
        label: pName(d.p1) + " / " + pName(d.p2),
        name1: pName(d.p1), name2: pName(d.p2),
        avgIndiv, synergy,
      };
    })
    .sort((a, b) => b.elo - a.elo || b.winRate - a.winRate);
}

// ─── Components ──────────────────────────────────────────────────────────────
function CountUp({ target }) {
  const [val, setVal] = useState(target);
  const raf = useRef(null);
  useEffect(() => {
    let start = null;
    const from = Math.max(0, target - 60);
    setVal(from);
    const animate = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 800, 1);
      setVal(Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf.current);
  }, [target]);
  return <>{val}</>;
}

function Rank({ n, qualified }) {
  const colors = ["#CCFF00", "#9eaebd", "#c07a3a"];
  const bg = colors[n - 1] || C.border;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      width: 26, height: 26, borderRadius: "50%",
      background: n <= 3 ? bg : "transparent",
      border: n > 3 ? `1px solid ${qualified ? C.border : C.border + "66"}` : "none",
      fontSize: 13, fontWeight: 700,
      color: n <= 3 ? "#080E0A" : (qualified ? C.muted : C.muted + "66")
    }}>{n}</span>
  );
}

function EloDelta({ delta }) {
  if (delta === null || delta === undefined) return null;
  const color = delta > 0 ? C.green : delta < 0 ? C.red : C.muted;
  return (
    <span style={{ fontSize: 11, color, fontWeight: 600 }}>
      {delta > 0 ? "▲" : delta < 0 ? "▼" : "–"}{Math.abs(delta)}
    </span>
  );
}

function MiniSparkline({ history }) {
  if (history.length < 2) return null;
  const vals = history.map(h => h.after);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const range = max - min || 1;
  const W = 56, H = 20;
  const pts = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * W;
    const y = H - ((v - min) / range) * (H - 2) - 1;
    return `${x},${y}`;
  }).join(" ");
  const last = vals[vals.length - 1];
  const first = vals[0];
  const color = last >= first ? C.green : C.red;
  return (
    <svg width={W} height={H} style={{ display: "block" }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function StreakBadge({ streak, streakType }) {
  if (!streak || streak < 2) return null;
  const isWin = streakType === "W";
  const color = isWin ? C.green : C.red;
  const icon = isWin ? "🔥" : "❄️";
  return (
    <span style={{ fontSize: 11, color, fontWeight: 700, background: color + "18", border: `1px solid ${color}44`, borderRadius: 4, padding: "1px 6px" }}>
      {icon} {streak} {isWin ? "victoires" : "défaites"}
    </span>
  );
}

function StatPill({ icon, label, value, color }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 6, padding: "5px 8px", fontSize: 11 }}>
      <span>{icon}</span>
      <span style={{ color: C.muted }}>{label}</span>
      <span style={{ color: color || C.text, fontWeight: 600 }}>{value}</span>
    </div>
  );
}

function Badge({ label, color }) {
  return (
    <span style={{ background: color + "22", color, border: `1px solid ${color}55`, borderRadius: 4, padding: "2px 8px", fontSize: 11, fontWeight: 600, letterSpacing: 1 }}>
      {label}
    </span>
  );
}

function SetScore({ sets }) {
  return (
    <span style={{ display: "inline-flex", gap: 6 }}>
      {sets.map((s, i) => (
        <span key={i} style={{ fontSize: 12, fontVariantNumeric: "tabular-nums" }}>
          <span style={{ color: s.a > s.b ? C.green : C.text }}>{s.a}</span>
          <span style={{ color: C.muted }}>-</span>
          <span style={{ color: s.b > s.a ? C.green : C.text }}>{s.b}</span>
        </span>
      ))}
    </span>
  );
}

// ─── Player detail modal ──────────────────────────────────────────────────────
function PlayerModal({ player, qualifiedOnly, monthTitles, info, extras, matches, players, onClose }) {
  const [selPoint, setSelPoint] = useState(null);
  useEffect(() => { setSelPoint(null); }, [player]);
  if (!player) return null;
  const winRate = player.played > 0 ? Math.round((player.wins / player.played) * 100) : 0;
  const gamePct = (player.gamesW + player.gamesL) > 0 ? Math.round(player.gamesW / (player.gamesW + player.gamesL) * 100) : null;
  const wrColor = v => v >= 60 ? C.green : v >= 40 ? C.accent : C.red;
  const formRes = [...(matches || [])].map((m, i) => ({ m, i }))
    .filter(({ m }) => [m.a1, m.a2, m.b1, m.b2].includes(player.id))
    .sort((a, b) => new Date(a.m.date) - new Date(b.m.date) || a.i - b.i).slice(-5)
    .map(({ m }) => {
      const aS = m.sets.filter(s => s.a > s.b).length, bS = m.sets.filter(s => s.b > s.a).length;
      const inA = [m.a1, m.a2].includes(player.id);
      return inA ? aS > bS : bS > aS;
    });
  const titles = monthTitles || [];
  const rankLabel = r => r === 1 ? "1er" : `${r}ème`;

  // ── Courbe interactive : points = 5 derniers matchs + Auj. ──
  const useQ = qualifiedOnly && player.currentRankQ;
  const cps = (player.curvePoints || []).filter(cp => !useQ || cp.rankQ !== null);
  const currentRank = useQ ? player.currentRankQ : player.currentRank;
  const curveData = [
    ...cps.map(cp => ({ ...cp, r: useQ ? cp.rankQ : cp.rank, isToday: false })),
    { r: currentRank, dateShort: "Auj.", isToday: true },
  ];

  return (
    <div style={{ position: "fixed", inset: 0, background: "#000a", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: "14px 10px calc(100px + env(safe-area-inset-bottom))" }}
      onClick={onClose}>
      <div className="slide-up" style={{ width: "100%", background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 20, maxHeight: "calc(100dvh - 150px)", overflowY: "auto" }}
        onClick={e => e.stopPropagation()}>

        {/* ── Tête ── */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 2 }}>
          <span style={{ fontFamily: "'Bebas Neue'", fontSize: 30, letterSpacing: 2, color: C.text, lineHeight: 1 }}>{player.name}</span>
          <button onClick={onClose} style={{ background: C.border, color: C.muted, padding: "4px 10px", fontSize: 13 }}>✕</button>
        </div>
        <div style={{ fontSize: 11, color: C.muted, marginBottom: 14 }}>
          {info?.tennisRank ? `${info.tennisRank} · ` : ""}{player.currentRank ? `#${player.currentRank} du classement · ` : ""}{player.played} match{player.played > 1 ? "s" : ""} joué{player.played > 1 ? "s" : ""}
        </div>

        {/* ── 3 stats clés ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
          <div style={{ background: `linear-gradient(135deg, ${C.accent}14, ${C.surface})`, border: `1px solid ${C.accent}44`, borderRadius: 16, padding: "12px 8px", textAlign: "center" }}>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 30, color: C.accent, lineHeight: 1 }}><CountUp target={player.elo} /></div>
            <div style={{ fontSize: 9, color: C.muted, marginTop: 4, letterSpacing: 1 }}>ELO</div>
            {info && (() => { const d = player.elo - startOf(info); return player.played > 0 ? <div style={{ fontSize: 10, fontWeight: 700, marginTop: 3, color: d > 0 ? C.green : d < 0 ? C.red : C.muted }}>{d > 0 ? "+" : ""}{d} depuis le départ</div> : <div style={{ fontSize: 10, color: C.muted, marginTop: 3 }}>départ FFT</div>; })()}
          </div>
          <div style={{ background: C.surface, borderRadius: 16, padding: "12px 8px", textAlign: "center" }}>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 26, color: wrColor(winRate), lineHeight: 1.2 }}>{winRate}%</div>
            <div style={{ fontSize: 9, color: C.muted, marginTop: 2, letterSpacing: 0.5 }}>WIN RATE ({player.wins}V-{player.losses}D)</div>
          </div>
          <div style={{ background: C.surface, borderRadius: 16, padding: "12px 4px", textAlign: "center" }}>
            {formRes.length >= 2 ? (
              <>
                <div style={{ display: "flex", gap: 3, justifyContent: "center", alignItems: "center", minHeight: 26 }}>
                  {formRes.map((w, i) => {
                    const last = i === formRes.length - 1;
                    return (
                      <span key={i} style={{ width: last ? 20 : 16, height: last ? 20 : 16, borderRadius: "50%", background: w ? C.green : C.red, color: "#000", fontSize: last ? 10 : 8, fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: last ? `0 0 0 2px ${C.card}, 0 0 0 3px ${C.text}` : "none" }}>{w ? "V" : "D"}</span>
                    );
                  })}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 7, color: C.muted, padding: "3px 4px 0", letterSpacing: 0.3 }}><span>ancien</span><span>récent</span></div>
              </>
            ) : (
              <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 24, color: C.muted, lineHeight: 1.2 }}>—</div>
            )}
            <div style={{ fontSize: 9, color: C.muted, marginTop: 3, letterSpacing: 0.5 }}>{formRes.length >= 2 ? `FORME (${formRes.length} DERNIERS)` : "FORME · 2 MATCHS MIN."}</div>
          </div>
        </div>

        {/* ── Stats tennis ── */}
        {extras && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6, marginBottom: 14 }}>
            {[["🔥", "3es sets", extras.third[player.id]], ["7️⃣", "Sets au 7e jeu", extras.seven[player.id]], ["🥯", "6-0 donnés", extras.bagF[player.id]], ["😵", "6-0 reçus", extras.bagA[player.id]], ["🎾", "Jeux gagnés", gamePct !== null ? gamePct + "%" : "—"]].map(([ic, lb, v]) => (
              <div key={lb} style={{ background: C.surface, borderRadius: 16, padding: "9px 4px", textAlign: "center" }}>
                <div style={{ fontSize: 14 }}>{ic}</div>
                <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, color: C.accent, lineHeight: 1.1 }}>{v || 0}</div>
                <div style={{ fontSize: 8.5, color: C.muted, letterSpacing: 0.3, marginTop: 2 }}>{lb}</div>
              </div>
            ))}
          </div>
        )}

        {/* ── Évolution de l'ELO ── */}
        {player.history && player.history.length >= 2 && (() => {
          const h = player.history;
          const start = h[0].after;
          const total = player.elo - start;
          const recent = h.slice(1).slice(-5).reverse();
          const dateOf = id => { const mm = (matches || []).find(x => x.id === id); return mm ? new Date(mm.date).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) : ""; };
          const oppOf = id => {
            const mm = (matches || []).find(x => x.id === id);
            if (!mm) return "";
            const inA = [mm.a1, mm.a2].includes(player.id);
            const o = inA ? mm.b1 : mm.a1;
            const op = (players || []).find(p => p.id === o);
            return op ? op.name : "";
          };
          return (
            <div style={{ background: C.surface, borderRadius: 16, padding: 12, marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: C.muted, fontWeight: 700, letterSpacing: 1.5, marginBottom: 8, textAlign: "center" }}>ÉVOLUTION DE L'ELO</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, color: C.muted, lineHeight: 1 }}>{start}</div>
                  <div style={{ fontSize: 9, color: C.muted, marginTop: 2 }}>DÉPART</div>
                </div>
                <span style={{ color: C.muted }}>→</span>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 26, color: C.accent, lineHeight: 1 }}>{player.elo}</div>
                  <div style={{ fontSize: 9, color: C.muted, marginTop: 2 }}>ACTUEL</div>
                </div>
                <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 16, color: total >= 0 ? C.green : C.red, marginLeft: 4 }}>{total >= 0 ? "+" : ""}{total}</span>
              </div>
              <div style={{ textAlign: "center" }}><MiniSparklineWide history={h.slice(-8)} /></div>
              <div style={{ fontSize: 9, color: C.muted, fontWeight: 700, letterSpacing: 1, margin: "8px 0 4px" }}>DERNIERS MATCHS</div>
              {recent.map((r, k) => (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", borderTop: `1px solid ${C.border}`, fontSize: 12 }}>
                  <span style={{ color: C.muted, width: 44, flexShrink: 0, fontSize: 11 }}>{dateOf(r.matchId)}</span>
                  <span style={{ flex: 1, minWidth: 0, color: C.textSub, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>vs {oppOf(r.matchId)}</span>
                  <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, color: r.delta >= 0 ? C.green : C.red, width: 34, textAlign: "right" }}>{r.delta >= 0 ? "+" : ""}{r.delta}</span>
                  <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, color: C.text, width: 40, textAlign: "right" }}>{r.after}</span>
                </div>
              ))}
            </div>
          );
        })()}

        {/* ── Palmarès ── */}
        {titles.length > 0 && (
          <div style={{ background: `linear-gradient(135deg, ${C.accent}10, ${C.surface})`, border: `1px solid ${C.accent}44`, borderRadius: 16, padding: "10px 14px", marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>🏆</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, color: C.muted, fontWeight: 700, letterSpacing: 1, marginBottom: 3 }}>PALMARÈS · {titles.length} TITRE{titles.length > 1 ? "S" : ""}</div>
              {titles.map((t, i) => (
                <div key={i} style={{ fontSize: 12, fontWeight: 600, color: C.accent, lineHeight: 1.5 }}>🏆 {t}</div>
              ))}
            </div>
          </div>
        )}

        {/* ── Courbe interactive ── */}
        {curveData.length > 1 && player.played > 0 && new Set(curveData.map(p => p.r)).size > 1 && (() => {
          const rh = curveData.map(p => p.r);
          const minR = Math.min(...rh), maxR = Math.max(...rh);
          const rankLevels = [];
          for (let r = minR; r <= maxR; r++) rankLevels.push(r);
          const VW = 320, VH = 30 + Math.max(rankLevels.length, 2) * 24;
          const PAD_L = 30, PAD_R = 16, PAD_T = 14, PAD_B = 20;
          const yFor = r => PAD_T + ((r - minR) / Math.max(maxR - minR, 1)) * (VH - PAD_T - PAD_B);
          const xFor = i => PAD_L + (i / (curveData.length - 1)) * (VW - PAD_L - PAD_R);
          const pts = curveData.map((p, i) => ({ ...p, x: xFor(i), y: maxR === minR ? VH / 2 : yFor(p.r) }));
          const line = pts.map(p => `${p.x},${p.y}`).join(" ");
          const selected = selPoint !== null && pts[selPoint] ? pts[selPoint] : null;
          return (
            <div style={{ background: C.surface, borderRadius: 16, padding: 12, marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: C.muted, fontWeight: 700, letterSpacing: 1.5, marginBottom: 8, textAlign: "center" }}>
                PLACE AU CLASSEMENT{useQ ? " (QUALIFIÉS)" : ""}
              </div>
              <svg viewBox={`0 0 ${VW} ${VH}`} style={{ width: "100%", height: "auto", display: "block" }}>
                {rankLevels.map(r => (
                  <g key={r}>
                    <line x1={PAD_L} y1={maxR === minR ? VH / 2 : yFor(r)} x2={VW - PAD_R} y2={maxR === minR ? VH / 2 : yFor(r)}
                      stroke={C.border} strokeWidth="1" strokeDasharray={r === 1 ? "none" : "3,4"} opacity={r === 1 ? 0.9 : 0.5} />
                    <text x={PAD_L - 8} y={(maxR === minR ? VH / 2 : yFor(r)) + 3.5} textAnchor="end" fontSize="10" fontWeight="700"
                      fill={r === 1 ? C.accent : C.muted}>{r}{r === 1 ? "👑" : ""}</text>
                  </g>
                ))}
                <polyline points={line} fill="none" stroke={C.textSub} strokeWidth="2" strokeLinejoin="round" opacity="0.55" />
                {pts.map((p, i) => {
                  const isSel = selPoint === i;
                  const ptColor = p.isToday ? C.accent : p.won ? C.green : C.red;
                  return (
                    <g key={i} onClick={() => setSelPoint(selPoint === i ? null : i)} style={{ cursor: "pointer" }}>
                      <circle cx={p.x} cy={p.y} r="16" fill="transparent" />
                      {isSel && <circle cx={p.x} cy={p.y} r="10" fill={ptColor + "33"} />}
                      <circle cx={p.x} cy={p.y} r={p.isToday ? 6.5 : 5.5}
                        fill={p.isToday ? C.accent : isSel ? ptColor : C.card}
                        stroke={ptColor} strokeWidth="2.5" />
                    </g>
                  );
                })}
                {pts.map((p, i) => (
                  <text key={i} x={p.x} y={VH - 4} textAnchor="middle" fontSize="9"
                    fontWeight={p.isToday || selPoint === i ? "700" : "400"}
                    fill={p.isToday ? C.accent : selPoint === i ? C.text : C.muted}>{p.dateShort}</text>
                ))}
              </svg>

              {selected && !selected.isToday && (
                <div key={selPoint} style={{
                  marginTop: 10, background: C.card,
                  border: `1px solid ${selected.won ? C.green + "44" : C.red + "44"}`,
                  borderRadius: 16, padding: "10px 12px"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 11, color: C.muted }}>
                        <span style={{ color: selected.won ? C.green : C.red, fontWeight: 700 }}>{selected.won ? "Victoire" : "Défaite"}{selected.partner && selected.partner !== "Solo" ? ` avec ${selected.partner}` : ""}</span>
                        {" · "}{selected.dateLong}
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 600, marginTop: 2 }}>contre {selected.opp2 ? `${selected.opp1} / ${selected.opp2}` : selected.opp1}</div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 10 }}>
                      <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 15, color: selected.won ? C.green : C.red }}>{selected.setsTxt}</div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: selected.delta > 0 ? C.green : selected.delta < 0 ? C.red : C.muted }}>
                        {selected.delta > 0 ? "+" : ""}{selected.delta} ELO
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: 10, color: C.muted, marginTop: 6 }}>→ {rankLabel(selected.r)} au classement après ce match</div>
                </div>
              )}
              {selected && selected.isToday && (
                <div key={selPoint} style={{ marginTop: 10, background: C.card, border: `1px solid ${C.accent}44`, borderRadius: 16, padding: "10px 12px", textAlign: "center" }}>
                  <span style={{ fontSize: 12, color: C.accent, fontWeight: 700 }}>Position actuelle : {rankLabel(selected.r)}{selected.r === 1 ? " 👑" : ""}</span>
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
                <span style={{ fontSize: 10, color: C.green, fontWeight: 600 }}>● Victoire</span>
                <span style={{ fontSize: 10, color: C.red, fontWeight: 600 }}>● Défaite</span>
                <span style={{ fontSize: 10, color: C.accent, fontWeight: 600 }}>● Aujourd'hui</span>
              </div>
              <div style={{ fontSize: 11, color: C.accent, textAlign: "center", marginTop: 6, fontWeight: 600 }}>
                👆 Appuie sur un point pour voir le détail du match
              </div>
            </div>
          );
        })()}

        {/* ── Ses partenaires (top 3) ── */}
        {player.topPartners && player.topPartners.length > 0 && (
          <>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: C.muted, marginBottom: 8 }}>🤝 SES PARTENAIRES</div>
            <div style={{ background: C.surface, borderRadius: 16, padding: "6px 12px", marginBottom: 14 }}>
              {player.topPartners.map((p, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: i < player.topPartners.length - 1 ? `1px solid ${C.border}55` : "none" }}>
                  <span style={{ fontSize: 11, color: C.muted, fontWeight: 700, width: 14 }}>{i + 1}.</span>
                  <span style={{ flex: 1, fontSize: 12, fontWeight: 600 }}>{p.name}</span>
                  <span style={{ fontSize: 11, color: C.muted }}>{p.total} match{p.total > 1 ? "s" : ""}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: wrColor(p.wr), width: 38, textAlign: "right" }}>{p.wr}%</span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Relations & calendrier ── */}
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: C.muted, marginBottom: 8 }}>RIVALITÉS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 8 }}>
          {player.rival && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.surface, borderRadius: 16, padding: "8px 12px" }}>
              <span style={{ fontSize: 16 }}>🆚</span>
              <span style={{ fontSize: 10, color: C.muted, fontWeight: 700, width: 88, flexShrink: 0 }}>RIVAL</span>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: C.accent }}>{player.rival.name} ({player.rival.total} confrontation{player.rival.total > 1 ? "s" : ""} · {player.rival.w}V-{player.rival.total - player.rival.w}D)</span>
            </div>
          )}
          {player.beteNoire && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.surface, borderRadius: 16, padding: "8px 12px" }}>
              <span style={{ fontSize: 16 }}>💀</span>
              <span style={{ fontSize: 10, color: C.muted, fontWeight: 700, width: 88, flexShrink: 0 }}>BÊTE NOIRE</span>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: C.red }}>{player.beteNoire.name} ({player.beteNoire.w}V-{player.beteNoire.total - player.beteNoire.w}D)</span>
            </div>
          )}
          {player.victime && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.surface, borderRadius: 16, padding: "8px 12px" }}>
              <span style={{ fontSize: 16 }}>😏</span>
              <span style={{ fontSize: 10, color: C.muted, fontWeight: 700, width: 88, flexShrink: 0 }}>VICTIME FAVORITE</span>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: C.blue }}>{player.victime.name} ({player.victime.w}V-{player.victime.total - player.victime.w}D)</span>
            </div>
          )}
          {!player.rival && !player.beteNoire && !player.victime && (
            <p style={{ fontSize: 12, color: C.muted }}>Pas encore de matchs pour ces stats.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function MiniSparklineWide({ history }) {
  if (history.length < 2) return null;
  const vals = history.map(h => h.after);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const range = max - min || 1;
  const W = 280, H = 48;
  const pts = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * W;
    const y = H - ((v - min) / range) * (H - 4) - 2;
    return `${x},${y}`;
  }).join(" ");
  const last = vals[vals.length - 1];
  const first = vals[0];
  const color = last >= first ? C.green : C.red;
  return (
    <svg width={W} height={H}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
      {vals.map((v, i) => {
        const x = (i / (vals.length - 1)) * W;
        const y = H - ((v - min) / range) * (H - 4) - 2;
        return <circle key={i} cx={x} cy={y} r="3" fill={color} />;
      })}
    </svg>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function PadelTracker() {
  const [data, setData] = useState({ players: [], matches: [] });
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("accueil");
  const [sport, setSport] = useState("tennis");
  const [newRank, setNewRank] = useState("NC");
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const [matchForm, setMatchForm] = useState({ mode: "double", a1: "", a2: "", b1: "", b2: "", sets: [{ a: "", b: "" }, { a: "", b: "" }], superTieBreak: false, note: "", date: todayStr() });
  const [histFilter, setHistFilter] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [editMatchId, setEditMatchId] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [newPlayer, setNewPlayer] = useState("");
  const [flash, setFlash] = useState(null);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [h2hA, setH2hA] = useState("");
  const [showOnlyQualified, setShowOnlyQualified] = useState(false);
  const [activeRecord, setActiveRecord] = useState(null);
  const [selectedDuo, setSelectedDuo] = useState(null);
  const [adminCode, setAdminCode] = useState(() => { try { return localStorage.getItem(ADMIN_CODE_STORAGE) || ""; } catch { return ""; } });
  const [adminInput, setAdminInput] = useState("");
  const [cloudEmpty, setCloudEmpty] = useState(false);
  const [cloudError, setCloudError] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [palmaresView, setPalmaresView] = useState("mois");
  const [titrePeriod, setTitrePeriod] = useState("mois");
  const [showAllMonths, setShowAllMonths] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [editDateId, setEditDateId] = useState(null);
  const [editNameId, setEditNameId] = useState(null);
  const [editNameVal, setEditNameVal] = useState("");
  const [h2hB, setH2hB] = useState("");

  const DEFAULT_DATA = { players: [], matches: [] };
  const [viewSeason, setViewSeason] = useState(null);
  const seasonEnd = data.seasonEnd || DEFAULT_SEASON_END;
  const seasonEndDate = new Date(`${seasonEnd}T23:59:59`);
  const currentSeason = seasonOfDate(new Date());
  const seasonList = [...new Set([currentSeason, ...(data.matches || []).filter(m => matchSport(m) === "tennis").map(m => seasonOfDate(m.date))])].sort().reverse();
  const shownSeason = viewSeason === "all" || (viewSeason && seasonList.includes(viewSeason)) ? viewSeason : currentSeason;
  const renderPills = withAll => {
    const sel = withAll ? shownSeason : (shownSeason === "all" ? currentSeason : shownSeason);
    return (
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontSize: 10, color: C.muted, fontWeight: 700, letterSpacing: 1.5 }}>SAISON</span>
        <div style={{ position: "relative", display: "inline-block" }}>
          <select value={sel} onChange={e => setViewSeason(e.target.value)}
            style={{ appearance: "none", WebkitAppearance: "none", background: C.card, color: C.accent, border: `1px solid ${C.accent}66`,
              borderRadius: 20, padding: "6px 30px 6px 14px", fontSize: 13, fontWeight: 700, width: "auto", margin: 0 }}>
            {seasonList.map(s => <option key={s} value={s}>{seasonLabel(s)}{s === currentSeason ? " ● en cours" : ""}</option>)}
            {withAll && <option value="all">Toutes les saisons</option>}
          </select>
          <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", fontSize: 10, color: C.accent, pointerEvents: "none" }}>▼</span>
        </div>
        {!withAll && sel !== currentSeason && (
          <span style={{ fontSize: 10, color: C.muted, width: "100%" }}>L'affichage détaillé des saisons passées arrive avec la fin de la 1re saison.</span>
        )}
      </div>
    );
  };
  const seasonPills = renderPills(false);
  const seasonPillsAll = renderPills(true);

  const [pending, setPending] = useState([]);
  const reloadPending = () => loadPending().then(setPending);
  useEffect(() => { reloadPending(); }, []);

  useEffect(() => {
    loadFromCloud().then(({ data: cloud, error }) => {
      if (cloud) {
        setData(cloud);
      } else {
        // Base vide ou erreur réseau → données locales par défaut (lecture seule tant que non publiées)
        setData(DEFAULT_DATA);
        if (!error) setCloudEmpty(true);
        if (error) setCloudError(true);
      }
      setLoading(false);
    });
  }, []);

  const allPlayers = data.players, allMatches = data.matches;
  const players = allPlayers.filter(p => playsSport(p, sport))
    .map(p => sport === "tennis" ? { ...p, startElo: p.tennisStart ?? tennisStartElo(p.tennisRank) } : p);
  const matches = allMatches.filter(m => matchSport(m) === sport);
  const soloMode = sport === "tennis" || matchForm.mode === "solo";
  const eloStats = computeElo(players, matches);
  const statsSeason = shownSeason;
  const statsMatches = statsSeason === "all" ? matches : matches.filter(m => seasonOfDate(m.date) === statsSeason);
  const statsElo = statsSeason === "all" || statsMatches.length === matches.length ? eloStats : computeElo(players, statsMatches);

  const isAdmin = adminCode.length > 0;

  // ── Défis, numéros, code du club ──
  const flashMsg = (t, ms = 3000) => { setFlash(t); setTimeout(() => setFlash(null), ms); };
  const [challenges, setChallenges] = useState([]);
  const reloadChallenges = () => loadChallenges().then(setChallenges);
  const [phoneIds, setPhoneIds] = useState([]);
  const reloadPhones = () => rpcJson("players_with_phone", {}).then(r => setPhoneIds(Array.isArray(r) ? r : []));
  useEffect(() => { reloadChallenges(); reloadPhones(); }, []);
  const [meId, setMeIdState] = useState(() => { try { return localStorage.getItem("folelli_me") || ""; } catch { return ""; } });
  const [clubCode, setClubCodeState] = useState(() => { try { return localStorage.getItem("folelli_club_code") || ""; } catch { return ""; } });
  const [codeInput, setCodeInput] = useState("");
  const [matchMode, setMatchMode] = useState("score");
  const [defiTarget, setDefiTarget] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [noPhoneMsg, setNoPhoneMsg] = useState(null);
  const [homeA, setHomeA] = useState("titre");
  const [homeB, setHomeB] = useState("resultats");
  const [adminPhones, setAdminPhones] = useState({});
  const [phoneEditId, setPhoneEditId] = useState(null);
  const [phoneEditVal, setPhoneEditVal] = useState("");
  const [newClubCode, setNewClubCode] = useState("");
  useEffect(() => {
    if (isAdmin) rpcJson("admin_get_phones", { admin_code: adminCode }).then(r => { if (r && r.ok) setAdminPhones(r.phones || {}); });
  }, [isAdmin]);
  const setMe = id => { setMeIdState(id); setNoPhoneMsg(null); try { localStorage.setItem("folelli_me", id); } catch {} };
  const storeClubCode = v => { setClubCodeState(v); try { localStorage.setItem("folelli_club_code", v); } catch {} };
  const pairIn = (m, a, b) => { const ids = [...tm(m.a1, m.a2), ...tm(m.b1, m.b2)]; return ids.includes(a) && ids.includes(b); };
  const activeDefis = challenges.filter(c => {
    const age = Date.now() - new Date(c.created_at).getTime();
    if (age > DEFI_DAYS * 86400000) return false;
    if (!players.some(p => p.id === c.challenger_id) || !players.some(p => p.id === c.target_id)) return false;
    return !matches.some(m => new Date(m.date) >= new Date(c.created_at) && pairIn(m, c.challenger_id, c.target_id));
  }).map(c => ({
    ...c,
    left: Math.max(0, DEFI_DAYS - Math.floor((Date.now() - new Date(c.created_at).getTime()) / 86400000)),
    awaiting: pending.some(r => r.payload && pairIn(r.payload, c.challenger_id, c.target_id)),
  }));
  const receivedCount = id => activeDefis.filter(c => c.target_id === id).length;
  const sentCount = id => activeDefis.filter(c => c.challenger_id === id).length;
  const myDefis = meId ? activeDefis.filter(c => c.challenger_id === meId || c.target_id === meId) : [];
  const nameOf = id => players.find(p => p.id === id)?.name || "?";

  async function submitClubCode() {
    const v = codeInput.trim();
    if (!v) return;
    const r = await rpcJson("check_club_code", { code: v });
    if (r && r.ok) { storeClubCode(v); setCodeInput(""); flashMsg("✓ Code du club enregistré sur ce téléphone."); }
    else flashMsg("Code du club incorrect (ou pas encore défini par l'admin).", 3500);
  }
  async function openChat(otherId, channel, isNew) {
    const me = players.find(p => p.id === meId), other = players.find(p => p.id === otherId);
    if (!me || !other) return;
    const msg = isNew ? defiMessage(me.name) : chatMessage(me.name, other.name);
    const r = await rpcJson("get_phone", { club_code: clubCode, pid: otherId });
    if (!r.ok && r.error === "code") { flashMsg("Code du club incorrect."); return; }
    if (!r.ok) { flashMsg("Connexion impossible, réessaie."); return; }
    if (!r.phone) { setNoPhoneMsg({ name: other.name, msg }); return; }
    window.location.href = channel === "wa" ? waLink(r.phone, msg) : smsLink(r.phone, msg);
  }
  async function launchDefi(channel) {
    if (!meId || !defiTarget) return;
    if (!clubCode) { flashMsg("Entre d'abord le code du club."); return; }
    const r = await rpcJson("create_challenge", { club_code: clubCode, challenger: meId, target: defiTarget });
    if (!r.ok) {
      const t = nameOf(defiTarget).split(" ")[0];
      flashMsg(({
        code: "Code du club incorrect.",
        pair: "Un défi existe déjà entre vous deux.",
        target_full: `${t} a déjà 2 défis : il n'est plus disponible.`,
        sender_full: "Tu as déjà lancé 2 défis. Attends qu'un soit joué.",
        same: "Choisis un adversaire.",
      })[r.error] || "Connexion impossible, réessaie.", 3800);
      return;
    }
    await reloadChallenges();
    const tgt = defiTarget; setDefiTarget("");
    openChat(tgt, channel, true);
  }
  async function saveMyPhone() {
    const ph = normPhone(phoneInput);
    if (!ph) { flashMsg("Numéro invalide (ex : 06 12 34 56 78)."); return; }
    const r = await rpcJson("set_my_phone", { club_code: clubCode, pid: meId, phone: ph });
    if (r.ok) { setPhoneInput(""); reloadPhones(); flashMsg("✓ Numéro enregistré."); }
    else if (r.error === "exists") flashMsg("Un numéro existe déjà : demande à l'admin de le modifier.", 4000);
    else if (r.error === "code") flashMsg("Code du club incorrect.");
    else flashMsg("Échec, réessaie.");
  }
  async function cancelDefi(cd) {
    if (!window.confirm("Annuler ce défi ?")) return;
    const r = isAdmin
      ? await rpcJson("admin_cancel_challenge", { admin_code: adminCode, cid: cd.id })
      : await rpcJson("cancel_challenge", { club_code: clubCode, cid: cd.id, me: meId });
    if (r.ok) { reloadChallenges(); flashMsg("Défi annulé."); } else flashMsg("Échec, réessaie.");
  }
  async function saveAdminPhone(pid, raw) {
    const t = (raw || "").trim();
    const ph = t === "" ? "" : normPhone(t);
    if (t !== "" && !ph) { flashMsg("Numéro invalide (ex : 06 12 34 56 78)."); return; }
    const r = await rpcJson("admin_set_phone", { admin_code: adminCode, pid, phone: ph });
    if (r.ok) {
      setAdminPhones(prev => { const n = { ...prev }; if (ph) n[pid] = ph; else delete n[pid]; return n; });
      setPhoneEditId(null); reloadPhones(); flashMsg("✓ Numéro mis à jour.");
    } else flashMsg("Échec (code admin ?).");
  }
  async function exportData() {
    const ph = await rpcJson("admin_get_phones", { admin_code: adminCode });
    const payload = {
      app: "TC Folelli League", exportedAt: new Date().toISOString(),
      data, phones: ph && ph.ok ? ph.phones : null, challenges, pendingScores: pending,
    };
    const d = new Date();
    const name = `folelli-sauvegarde-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}.json`;
    const text = JSON.stringify(payload, null, 2);
    try {
      const file = new File([text], name, { type: "application/json" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "Sauvegarde TC Folelli League" });
        flashMsg("✓ Sauvegarde prête."); return;
      }
    } catch (e) { if (e && e.name === "AbortError") return; }
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    flashMsg("✓ Sauvegarde téléchargée.");
  }
  async function saveNewClubCode() {
    const v = newClubCode.trim();
    if (v.length < 6) { flashMsg("6 caractères minimum."); return; }
    const r = await rpcJson("set_club_code", { admin_code: adminCode, new_code: v });
    if (r.ok) { storeClubCode(v); setNewClubCode(""); flashMsg("✓ Code du club enregistré. Donne-le aux joueurs.", 4000); }
    else flashMsg("Échec (code admin ?).");
  }

  function persist(next, force = false) {
    // Garde-fou : si les données affichées sont le jeu par défaut (cloud illisible ou vide),
    // on refuse d'écrire pour ne jamais écraser la vraie base par des données périmées.
    if (!force && (cloudError || cloudEmpty)) {
      setFlash("🛑 Données du cloud non chargées — enregistrement bloqué pour protéger ta base. Recharge l'appli.");
      setTimeout(() => setFlash(null), 5000);
      return false;
    }
    if (!isAdmin) {
      setFlash("🔒 Mode lecture — entre le code admin dans l'onglet Joueurs.");
      setTimeout(() => setFlash(null), 3500);
      return false;
    }
    setData(next);
    setSyncing(true);
    saveToCloud(adminCode, next).then(ok => {
      setSyncing(false);
      if (ok) {
        setCloudEmpty(false);
      } else {
        setFlash("⚠️ Échec de synchronisation — code admin invalide ou réseau. Modif non enregistrée en ligne !");
        setTimeout(() => setFlash(null), 4000);
      }
    });
    return true;
  }

  function refreshData() {
    if (refreshing || syncing) return;
    setRefreshing(true);
    loadFromCloud().then(({ data: cloud, error }) => {
      setRefreshing(false);
      reloadPending(); reloadChallenges(); reloadPhones();
      if (cloud) {
        setData(cloud); setCloudError(false); setCloudEmpty(false);
        setFlash("✓ Données à jour."); setTimeout(() => setFlash(null), 1800);
      } else {
        setFlash(error ? "⚠️ Connexion impossible, réessaie." : "Base vide."); setTimeout(() => setFlash(null), 3000);
      }
    });
  }

  function unlockAdmin() {
    const code = adminInput.trim();
    if (!code) return;
    setAdminCode(code);
    try { localStorage.setItem(ADMIN_CODE_STORAGE, code); } catch {}
    setAdminInput("");
    setFlash("✓ Mode admin activé sur cet appareil.");
    setTimeout(() => setFlash(null), 2500);
  }

  function lockAdmin() {
    setAdminCode("");
    try { localStorage.removeItem(ADMIN_CODE_STORAGE); } catch {}
  }

  function addPlayer() {
    const name = newPlayer.trim();
    if (!name) return;
    const rk = sport === "tennis" ? { tennisRank: newRank } : {};
    const existing = allPlayers.find(p => p.name.toLowerCase() === name.toLowerCase());
    if (existing) {
      if (playsSport(existing, sport)) return;
      persist({ ...data, players: allPlayers.map(p => p.id === existing.id ? { ...p, sports: [...(p.sports || ["padel"]), sport], ...rk } : p) });
    } else {
      persist({ ...data, players: [...allPlayers, { id: uid(), name, sports: [sport], ...rk }] });
    }
    setNewPlayer("");
  }

  function importTennis() {
    const merges = [];
    const next = [...allPlayers];
    TENNIS_IMPORT.forEach(([name, rank]) => {
      const key = TENNIS_ALIASES[normName(name)] || normName(name);
      const idx = next.findIndex(p => normName(p.name) === key);
      if (idx >= 0) {
        merges.push(`${name} = ${next[idx].name}`);
        next[idx] = { ...next[idx], sports: [...new Set([...(next[idx].sports || ["padel"]), "tennis"])], tennisRank: rank };
      } else {
        next.push({ id: uid(), name, sports: ["tennis"], tennisRank: rank });
      }
    });
    if (!window.confirm(`Importer ${TENNIS_IMPORT.length} joueurs de tennis ?\n\nFusionnés avec des joueurs de padel existants :\n${merges.join("\n") || "(aucun)"}`)) return;
    persist({ ...data, players: next }, true);
  }

  function setPlayerRank(id, rank) {
    persist({ ...data, players: allPlayers.map(p => p.id === id ? { ...p, tennisRank: rank } : p) });
  }

  function removePlayer(id) {
    if (allMatches.some(m => tm(m.a1, m.a2, m.b1, m.b2).includes(id))) {
      setFlash("Ce joueur a des matchs. Supprimez d'abord ses matchs.");
      setTimeout(() => setFlash(null), 3000);
      return;
    }
    persist({ ...data, players: allPlayers.filter(p => p.id !== id) });
  }

  function toggleStb() {
    setMatchForm(f => {
      if (f.superTieBreak) return { ...f, superTieBreak: false, sets: f.sets.slice(0, 2) };
      const base = f.sets.slice(0, 2);
      while (base.length < 2) base.push({ a: "", b: "" });
      return { ...f, superTieBreak: true, sets: [...base, f.sets[2] || { a: "", b: "" }] };
    });
  }
  function toggleStbEdit() {
    setEditForm(f => {
      if (f.superTieBreak) return { ...f, superTieBreak: false, sets: f.sets.slice(0, 2) };
      const base = f.sets.slice(0, 2);
      while (base.length < 2) base.push({ a: "", b: "" });
      return { ...f, superTieBreak: true, sets: [...base, f.sets[2] || { a: "", b: "" }] };
    });
  }
  function addSet() { setMatchForm(f => ({ ...f, sets: [...f.sets, { a: "", b: "" }] })); }
  function removeSet(i) {
    if (matchForm.sets.length <= 1) return;
    setMatchForm(f => ({ ...f, sets: f.sets.filter((_, idx) => idx !== i) }));
  }
  function setSet(i, side, val) {
    setMatchForm(f => ({ ...f, sets: f.sets.map((s, idx) => idx === i ? { ...s, [side]: val } : s) }));
  }

  // Date d'un nouveau match : maintenant si c'est aujourd'hui, sinon midi du jour choisi (+1 min par match déjà ce jour-là pour garder l'ordre)
  function dateForNewMatch(dateStr) {
    if (!dateStr || dateStr === todayStr()) return new Date().toISOString();
    const n = allMatches.filter(m => { const d = new Date(m.date); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}` === dateStr; }).length;
    return new Date(new Date(`${dateStr}T12:00:00`).getTime() + n * 60000).toISOString();
  }

  function submitMatch() {
    const { a1, a2, b1, b2, sets, note } = matchForm;
    const solo = soloMode;
    const p4 = solo ? [a1, b1] : [a1, a2, b1, b2];
    if (p4.some(p => !p) || new Set(p4).size < p4.length) {
      setFlash(solo ? "2 joueurs différents requis." : "4 joueurs différents requis."); setTimeout(() => setFlash(null), 3000); return;
    }
    const parsedSets = sets.map(s => ({ a: parseInt(s.a), b: parseInt(s.b) }));
    if (parsedSets.some(s => isNaN(s.a) || isNaN(s.b))) {
      setFlash("Remplis tous les scores."); setTimeout(() => setFlash(null), 3000); return;
    }
    if (matchForm.superTieBreak) {
      const err = stbError(parsedSets);
      if (err) { setFlash(err); setTimeout(() => setFlash(null), 4000); return; }
    }
    const match = { id: uid(), ...(sport === "tennis" ? { sport: "tennis" } : {}), date: dateForNewMatch(matchForm.date), a1, a2: solo ? "" : a2, b1, b2: solo ? "" : b2, sets: parsedSets, superTieBreak: matchForm.superTieBreak, note };
    if (!isAdmin) {
      if (cloudError || cloudEmpty) { setFlash("⚠️ Connexion impossible, réessaie."); setTimeout(() => setFlash(null), 3000); return; }
      rpcCall("submit_pending_match", { new_match: match }).then(ok => {
        if (ok) {
          setMatchForm({ mode: "double", a1: "", a2: "", b1: "", b2: "", sets: [{ a: "", b: "" }, { a: "", b: "" }], superTieBreak: false, note: "", date: todayStr() });
          setFlash("✓ Score envoyé ! Il sera compté après validation par l'admin."); setTimeout(() => setFlash(null), 3500);
          reloadPending(); setTab("history");
        } else {
          setFlash("⚠️ Envoi impossible (trop de scores en attente ou réseau)."); setTimeout(() => setFlash(null), 3500);
        }
      });
      return;
    }
    if (!persist({ ...data, matches: [match, ...allMatches] })) return;
    setMatchForm({ mode: "double", a1: "", a2: "", b1: "", b2: "", sets: [{ a: "", b: "" }, { a: "", b: "" }], superTieBreak: false, note: "", date: todayStr() });
    setFlash("✓ Match enregistré ! Gains d'ELO dans l'historique."); setTimeout(() => setFlash(null), 2500);
    setTab("history");
  }

  function validatePending(row) {
    const m = row.payload;
    if (allMatches.some(x => x.id === m.id)) { rpcCall("resolve_pending_match", { admin_code: adminCode, pending_id: row.id }).then(reloadPending); return; }
    const ok = persist({ ...data, matches: [m, ...allMatches] });
    if (!ok) return;
    rpcCall("resolve_pending_match", { admin_code: adminCode, pending_id: row.id }).then(done => {
      reloadPending();
      setFlash(done ? "✓ Score validé." : "Score ajouté, mais impossible de le retirer de la liste d'attente."); setTimeout(() => setFlash(null), 2500);
    });
  }
  function refusePending(row) {
    if (!window.confirm("Refuser ce score ?")) return;
    rpcCall("resolve_pending_match", { admin_code: adminCode, pending_id: row.id }).then(ok => {
      reloadPending();
      setFlash(ok ? "Score refusé." : "⚠️ Échec (code admin ?)."); setTimeout(() => setFlash(null), 2500);
    });
  }

  function deleteMatch(id) {
    if (!window.confirm("Supprimer ce match ? Le classement sera recalculé.")) return;
    persist({ ...data, matches: allMatches.filter(m => m.id !== id) });
  }
  function startEdit(m) {
    setEditMatchId(m.id);
    setEditForm({ a1: m.a1, b1: m.b1, sets: m.sets.map(s => ({ a: String(s.a), b: String(s.b) })), superTieBreak: !!m.superTieBreak, note: m.note || "" });
  }
  function saveEdit() {
    const f = editForm;
    if (!f.a1 || !f.b1 || f.a1 === f.b1) { setFlash("2 joueurs différents requis."); setTimeout(() => setFlash(null), 3000); return; }
    const parsed = f.sets.map(s => ({ a: parseInt(s.a), b: parseInt(s.b) }));
    if (parsed.some(s => isNaN(s.a) || isNaN(s.b))) { setFlash("Remplis tous les scores."); setTimeout(() => setFlash(null), 3000); return; }
    if (f.superTieBreak) { const err = stbError(parsed); if (err) { setFlash(err); setTimeout(() => setFlash(null), 4000); return; } }
    if (persist({ ...data, matches: allMatches.map(m => m.id === editMatchId ? { ...m, a1: f.a1, a2: "", b1: f.b1, b2: "", sets: parsed, superTieBreak: f.superTieBreak, note: f.note } : m) })) {
      setEditMatchId(null); setEditForm(null);
      setFlash("✓ Match modifié."); setTimeout(() => setFlash(null), 2000);
    }
  }
  function updateMatchDate(id, isoDate) {
    persist({ ...data, matches: allMatches.map(m => m.id === id ? { ...m, date: new Date(isoDate + "T12:00:00").toISOString() } : m) });
  }
  function renamePlayer(id, name) {
    const trimmed = name.trim();
    if (!trimmed) return;
    persist({ ...data, players: allPlayers.map(p => p.id === id ? { ...p, name: trimmed } : p) });
  }

  const pName = id => players.find(p => p.id === id)?.name || "?";

  const mainTabs = [
    { id: "accueil", label: "Accueil", icon: "🏠" },
    { id: "ranking", label: "Classement", icon: "🏆" },
    { id: "match", label: "Match", icon: "➕" },
    { id: "reigns", label: "Palmarès", icon: "👑" },
  ];
  const moreTabs = [
    { id: "duos", label: "Duos", icon: "🤝" },
    { id: "h2h", label: "Pronostics", icon: "🔮" },
    { id: "records", label: "Statistiques", icon: "📊" },
    { id: "history", label: "Historique", icon: "📋" },
    { id: "players", label: "Joueurs", icon: "👤" },
  ];
  const isMoreTab = moreTabs.some(t => t.id === tab);

  const cardSt = { background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: 14 };
  const lblSt = { fontSize: 10, color: C.muted, fontWeight: 700, letterSpacing: 1.5, marginBottom: 6 };
  const chatBtns = (otherId) => (
    <div style={{ display: "flex", gap: 6 }}>
      <button onClick={() => openChat(otherId, "wa", false)} style={{ background: "#25D36622", color: "#25D366", border: "1px solid #25D36655", padding: "6px 10px", fontSize: 11, fontWeight: 700, borderRadius: 12 }}>💬 WhatsApp</button>
      <button onClick={() => openChat(otherId, "sms", false)} style={{ background: C.surface, color: C.text, border: `1px solid ${C.border}`, padding: "6px 10px", fontSize: 11, fontWeight: 700, borderRadius: 12 }}>✉️ SMS</button>
    </div>
  );
  const tousView = (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="tile-press" onClick={() => setMatchMode("defi")} style={{ fontSize: 12, color: C.muted, cursor: "pointer" }}>‹ Retour aux défis</div>
      <div style={cardSt}>
        <div style={lblSt}>📅 TOUS LES DÉFIS À VENIR · {activeDefis.length}</div>
        <div style={{ fontSize: 10, color: C.muted, marginBottom: 6 }}>Cotes de victoire pour le plaisir, pas de vrais paris.</div>
        {activeDefis.length === 0 && <div style={{ fontSize: 12, color: C.muted, borderTop: `1px solid ${C.border}`, padding: "12px 0 4px" }}>Aucun match prévu pour le moment.</div>}
        {[...activeDefis].sort((a, b) => a.left - b.left).map(cd => {
          const o = winOdds(cd.challenger_id, cd.target_id, matches, eloStats);
          const fav = o ? (o.oA <= o.oB ? "A" : "B") : null;
          const chip = (id, odd, isFav) => (
            <div style={{ flex: 1, minWidth: 0, background: C.surface, border: `1px solid ${isFav ? C.accent + "66" : C.border}`, borderRadius: 12, padding: "8px 10px", textAlign: "center" }}>
              <div style={{ fontSize: 11, fontWeight: 700, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{surnameOf(nameOf(id))}</div>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, color: isFav ? C.accent : C.text }}>{fmtOdd(odd)}</div>
            </div>
          );
          return (
            <div key={cd.id} style={{ padding: "10px 0", borderTop: `1px solid ${C.border}` }}>
              {o ? (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {chip(cd.challenger_id, o.oA, fav === "A")}
                  <span style={{ fontSize: 11, color: C.muted }}>vs</span>
                  {chip(cd.target_id, o.oB, fav === "B")}
                </div>
              ) : (
                <div style={{ fontSize: 13, fontWeight: 700 }}>{surnameOf(nameOf(cd.challenger_id))} <span style={{ color: C.muted, fontWeight: 400 }}>vs</span> {surnameOf(nameOf(cd.target_id))}</div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
                <span style={{ fontSize: 10, color: cd.awaiting ? C.accent : C.muted }}>{cd.awaiting ? "score envoyé, en attente de validation" : `${cd.left} jour${cd.left > 1 ? "s" : ""} pour jouer`}</span>
                {isAdmin && <button onClick={() => cancelDefi(cd)} style={{ background: "transparent", color: C.muted, fontSize: 11, padding: "2px 8px" }}>✕ Annuler</button>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
  const sortedPlayers = [...players].sort((a, b) => a.name.localeCompare(b.name));
  const targetOk = id => id && id !== meId && receivedCount(id) < 2 && !activeDefis.some(c => (c.challenger_id === meId && c.target_id === id) || (c.challenger_id === id && c.target_id === meId));
  const defiView = (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="tile-press" onClick={() => setMatchMode("tous")} style={{ ...cardSt, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", fontSize: 12, fontWeight: 700 }}>
        <span>📅 Tous les défis à venir · {activeDefis.length}</span><span style={{ color: C.muted }}>›</span>
      </div>
      <div style={cardSt}>
        <div style={lblSt}>🔑 CODE DU CLUB</div>
        {clubCode ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span style={{ fontSize: 12, color: C.green }}>✓ Enregistré sur ce téléphone</span>
            <button onClick={() => storeClubCode("")} style={{ background: C.border, color: C.muted, padding: "6px 10px", fontSize: 11 }}>Changer</button>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", gap: 8 }}>
              <input type="password" placeholder="Code du club" value={codeInput} onChange={e => setCodeInput(e.target.value)} onKeyDown={e => e.key === "Enter" && submitClubCode()} />
              <button onClick={submitClubCode} style={{ background: C.accent, color: "#080E0A", padding: "8px 16px", fontWeight: 700 }}>OK</button>
            </div>
            <div style={{ fontSize: 10, color: C.muted, marginTop: 6 }}>Le code est donné par l'admin du club. Il n'est demandé qu'une fois.</div>
          </>
        )}
      </div>

      <div style={cardSt}>
        <div style={lblSt}>👤 JE SUIS</div>
        <select value={meId} onChange={e => setMe(e.target.value)} style={{ width: "100%" }}>
          <option value="">— choisis ton nom —</option>
          {sortedPlayers.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </div>

      {meId && clubCode && !phoneIds.includes(meId) && (
        <div style={{ ...cardSt, border: `1px solid ${C.accent}44` }}>
          <div style={lblSt}>📞 TON NUMÉRO (FACULTATIF)</div>
          <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>Pour que les autres puissent te contacter par WhatsApp ou SMS. Il n'est jamais affiché, seulement utilisé par les boutons. Une fois enregistré, seul l'admin peut le modifier.</div>
          <div style={{ display: "flex", gap: 8 }}>
            <input type="tel" placeholder="06 12 34 56 78" value={phoneInput} onChange={e => setPhoneInput(e.target.value)} onKeyDown={e => e.key === "Enter" && saveMyPhone()} />
            <button onClick={saveMyPhone} style={{ background: C.accent, color: "#080E0A", padding: "8px 14px", fontWeight: 700 }}>OK</button>
          </div>
        </div>
      )}

      {meId && myDefis.length > 0 && (
        <div style={cardSt}>
          <div style={lblSt}>⚔️ TES DÉFIS</div>
          {myDefis.map(cd => {
            const mine = cd.challenger_id === meId;
            const other = mine ? cd.target_id : cd.challenger_id;
            return (
              <div key={cd.id} style={{ padding: "10px 0", borderTop: `1px solid ${C.border}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{mine ? `Tu as défié ${surnameOf(nameOf(other))}` : `${surnameOf(nameOf(other))} t'a défié !`}</span>
                  <span style={{ fontSize: 11, color: cd.awaiting ? C.accent : C.muted, flexShrink: 0 }}>{cd.awaiting ? "score envoyé" : `${cd.left} j restants`}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, gap: 8 }}>
                  {clubCode ? chatBtns(other) : <span style={{ fontSize: 10, color: C.muted }}>Entre le code du club pour écrire.</span>}
                  {(mine || isAdmin) && <button onClick={() => cancelDefi(cd)} style={{ background: "transparent", color: C.muted, fontSize: 11, padding: "6px 8px" }}>✕ Annuler</button>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {meId && clubCode && (
        <div style={cardSt}>
          <div style={lblSt}>🎾 LANCER UN DÉFI</div>
          {sentCount(meId) >= 2 ? (
            <div style={{ fontSize: 12, color: C.muted }}>Tu as déjà lancé 2 défis. Tu pourras en lancer un autre quand un sera joué ou expiré ({DEFI_DAYS} jours).</div>
          ) : (
            <>
              <select value={defiTarget} onChange={e => setDefiTarget(e.target.value)} style={{ width: "100%" }}>
                <option value="">— choisis ton adversaire —</option>
                {sortedPlayers.filter(p => p.id !== meId).map(p => (
                  <option key={p.id} value={p.id} disabled={!targetOk(p.id)}>{p.name}{!targetOk(p.id) ? (receivedCount(p.id) >= 2 ? " (indisponible)" : " (défi en cours)") : ""}</option>
                ))}
              </select>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <button disabled={!defiTarget} onClick={() => launchDefi("wa")} style={{ flex: 1, background: defiTarget ? "#25D366" : C.border, color: defiTarget ? "#06210f" : C.muted, padding: "13px", fontWeight: 800, fontSize: 13, borderRadius: 14 }}>💬 WHATSAPP</button>
                <button disabled={!defiTarget} onClick={() => launchDefi("sms")} style={{ flex: 1, background: C.surface, border: `1px solid ${C.border}`, color: defiTarget ? C.text : C.muted, padding: "13px", fontWeight: 800, fontSize: 13, borderRadius: 14 }}>✉️ SMS</button>
              </div>
              <div style={{ fontSize: 10, color: C.muted, marginTop: 8 }}>Le message est prêt : « Je suis {meId ? nameOf(meId) : "…"}, je te défie pour la ligue TC Folelli ». Il n'y a plus qu'à l'envoyer. {DEFI_DAYS} jours pour jouer le match.</div>
            </>
          )}
        </div>
      )}

      {noPhoneMsg && (
        <div style={{ ...cardSt, border: `1px solid ${C.accent}44` }}>
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>{noPhoneMsg.name.split(" ")[0]} n'a pas partagé son numéro</div>
          <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>Le défi est enregistré. Copie le message et envoie-le où tu veux (groupe WhatsApp du club, par exemple) :</div>
          <div style={{ fontSize: 12, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: 10, marginBottom: 8 }}>{noPhoneMsg.msg}</div>
          <button onClick={() => { try { navigator.clipboard.writeText(noPhoneMsg.msg); flashMsg("✓ Message copié."); } catch { flashMsg("Copie impossible : sélectionne le texte."); } }}
            style={{ background: C.accent, color: "#080E0A", padding: "10px 14px", fontWeight: 700, fontSize: 12, borderRadius: 12 }}>📋 Copier le message</button>
        </div>
      )}
    </div>
  );

  if (loading) return (
    <>
      <style>{css}</style>
      <div style={{ minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 4, color: C.accent }}>TC FOLELLI LEAGUE</div>
        <div style={{ color: C.muted, fontSize: 13 }}>Connexion à la ligue…</div>
      </div>
    </>
  );

  return (
    <>
      <style>{css}</style>
      <div style={{ minHeight: "100vh", background: C.bg }}>

        {/* Header — Folelli League */}
        <div style={{
          background: `linear-gradient(160deg, ${C.accent}14, ${C.card} 55%)`,
          borderBottom: `2px solid ${C.accent}55`,
          padding: "14px 20px", display: "flex", alignItems: "center", gap: 14
        }}>
          {/* Écusson */}
          <img src={LOGO_SRC} alt="TC Folelli" className="crown-glow" style={{ width: 46, height: 54, flexShrink: 0, objectFit: "contain", filter: "drop-shadow(0 0 8px #CCFF0044)" }} />
          <div style={{ minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, letterSpacing: 2, color: C.text, lineHeight: 1 }}>TC FOLELLI</span>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, letterSpacing: 2, color: C.accent, lineHeight: 1 }}>LEAGUE</span>
            </div>
            <div style={{ fontSize: 9, color: C.muted, letterSpacing: 2.5, fontWeight: 700, marginTop: 2 }}>
              {matches.length} MATCHS · {players.length} JOUEURS{(() => {
                const champ = eloStats.reigns && eloStats.reigns.length > 0 ? eloStats.reigns[eloStats.reigns.length - 1] : null;
                if (!champ) return "";
                const cName = players.find(p => p.id === champ.id)?.name || "";
                return ` · 👑 ${cName.toUpperCase()}`;
              })()}
            </div>
          </div>
          <button onClick={refreshData} aria-label="Actualiser" style={{ marginLeft: "auto", flexShrink: 0, width: 38, height: 38, borderRadius: "50%", background: C.surface, border: `1px solid ${C.border}`, color: C.accent, fontSize: 18, lineHeight: 1, padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ display: "inline-block", animation: refreshing ? "spin 0.8s linear infinite" : "none" }}>↻</span>
          </button>
        </div>

        <div style={{ display: "none" }}>
          {[["padel", "PADEL"], ["tennis", "🎾 TENNIS"]].map(([id, label]) => (
            <button key={id} onClick={() => setSport(id)} style={{
              flex: 1, padding: "8px 0", borderRadius: 16, fontSize: 12, fontWeight: 700, letterSpacing: 1.5,
              border: `1px solid ${sport === id ? C.accent : C.border}`,
              background: sport === id ? C.accent + "22" : "transparent",
              color: sport === id ? C.accent : C.muted,
            }}>{label}</button>
          ))}
        </div>

        {flash && (
          <div style={{ background: flash.startsWith("✓") ? C.green + "22" : C.red + "22", border: `1px solid ${flash.startsWith("✓") ? C.green : C.red}`, color: flash.startsWith("✓") ? C.green : C.red, padding: "10px 20px", fontSize: 14, textAlign: "center" }}>
            {flash}
          </div>
        )}

        <div key={tab} className="fade-tab" style={{ padding: "16px 16px calc(110px + env(safe-area-inset-bottom))", maxWidth: 640, margin: "0 auto" }}>

          {/* ── CLASSEMENT ELO ── */}
          {/* ── ACCUEIL ── */}
          {tab === "accueil" && (() => {
            const reigns = eloStats.reigns || [];
            const champ = reigns.length > 0 ? reigns[reigns.length - 1] : null;
            const champStats = champ ? eloStats.find(p => p.id === champ.id) : null;
            const pNameA = id => players.find(p => p.id === id)?.name || "?";
            const now = new Date();
            const surname = surnameOf;
            const ranked = [...eloStats].sort((a, b) => b.elo - a.elo);
            const lead = ranked.length > 1 ? ranked[0].elo - ranked[1].elo : 0;
            const playedCount = eloStats.filter(p => p.played > 0).length;
            const daysLeftS = Math.max(0, Math.ceil((seasonEndDate - now) / 86400000));

            // Course au titre (top 3)
            const probs = simulateTitle(ranked, now, seasonEndDate) || {};
            const titleTop = ranked.map(s => ({ id: s.id, name: s.name, p: probs[s.id] || 0 })).sort((a, b) => b.p - a.p).slice(0, 3);
            const pctOf = p => p > 0 && p < 0.01 ? "<1%" : `${Math.round(p * 100)}%`;
            const titleCols = ["#CCFF00", "#52D17C", "#7FB7FF"];

            // Joueur du mois (top 3)
            const monthKey = periodKeyOf(now);
            const monthRows = [...((computePeriods(players, matches).monthly || {})[monthKey] || [])].sort((a, b) => b.score - a.score).slice(0, 3);
            const daysLeftM = Math.max(0, Math.ceil((periodEnd(monthKey) - now) / 86400000));

            if (matches.length === 0) return (
              <p style={{ color: C.muted, fontSize: 13, textAlign: "center", marginTop: 40 }}>Pas encore de matchs — la ligue démarre bientôt !</p>
            );

            const tile = (big, label) => (
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "12px 8px", textAlign: "center" }}>
                <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 24, color: C.accent, lineHeight: 1 }}>{big}</div>
                <div style={{ fontSize: 9, color: C.muted, marginTop: 4, lineHeight: 1.3 }}>{label}</div>
              </div>
            );
            const seg = (value, setValue, items) => (
              <div style={{ display: "flex", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: 3, marginBottom: 8 }}>
                {items.map(([k, l]) => (
                  <button key={k} onClick={() => setValue(k)} style={{ flex: 1, padding: "7px 4px", fontSize: 11, fontWeight: 700, borderRadius: 9,
                    background: value === k ? C.accent : "transparent", color: value === k ? "#09090B" : C.muted }}>{l}</button>
                ))}
              </div>
            );

            // 3 derniers matchs
            const lastThree = [...matches].map((m, i) => ({ ...m, _idx: i }))
              .sort((a, b) => new Date(b.date) - new Date(a.date) || b._idx - a._idx).slice(0, 3);

            // Défis à venir : les miens d'abord
            const upcoming = [...activeDefis].sort((a, b) => {
              const am = meId && (a.challenger_id === meId || a.target_id === meId) ? 0 : 1;
              const bm = meId && (b.challenger_id === meId || b.target_id === meId) ? 0 : 1;
              return am - bm || a.left - b.left;
            });
            const receivedForMe = meId ? activeDefis.filter(cd => cd.target_id === meId) : [];
            const goDefi = () => { setMatchMode("defi"); setTab("match"); };

            return (
              <div style={{ display: "flex", flexDirection: "column", gap: 0, paddingBottom: 96 }}>
                {receivedForMe.length > 0 && (
                  <div className="tile-press" onClick={goDefi} style={{ background: C.accent + "18", border: `1px solid ${C.accent}66`, borderRadius: 16, padding: "10px 14px", marginBottom: 10, cursor: "pointer", fontSize: 13, fontWeight: 700, color: C.accent }}>
                    ⚔️ {receivedForMe.map(cd => surname(pNameA(cd.challenger_id))).join(" et ")} {receivedForMe.length > 1 ? "t'ont défié" : "t'a défié"} ! <span style={{ color: C.muted, fontWeight: 500 }}>Répondre ›</span>
                  </div>
                )}

                {/* Hero champion provisoire */}
                {champStats && (
                  <div style={{ textAlign: "center", padding: "12px 0 16px" }}>
                    <div style={{ fontSize: 10, letterSpacing: 3, color: C.muted, fontWeight: 700, marginBottom: 6 }}>👑 CHAMPION PROVISOIRE · {seasonLabel(currentSeason)}</div>
                    <div style={{ fontFamily: "'Bebas Neue'", fontSize: 32, letterSpacing: 2, color: C.accent, lineHeight: 1.05 }}>{champStats.name.toUpperCase()}</div>
                    {(() => { const rk = players.find(x => x.id === champStats.id)?.tennisRank; return rk ? <div style={{ display: "inline-block", marginTop: 6, fontSize: 12, fontWeight: 700, color: C.accent, border: `1px solid ${C.accent}66`, borderRadius: 8, padding: "1px 8px" }}>{rk}</div> : null; })()}
                    <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 30, color: C.text, marginTop: 6 }}>
                      <CountUp target={champStats.elo} /> <span style={{ fontSize: 12, color: C.muted, fontWeight: 600 }}>ELO</span>
                    </div>
                    <div style={{ fontSize: 12, color: C.textSub, marginTop: 4 }}>
                      N° 1 {champ.date ? `depuis le ${new Date(champ.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}` : "actuel"}{lead > 0 ? <> · <b style={{ color: C.text }}>+{lead} pts</b> d'avance</> : ""}
                    </div>
                  </div>
                )}

                {/* Compteurs */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 12 }}>
                  {tile(matches.length, "matchs joués")}
                  {tile(<>{playedCount}<span style={{ fontSize: 13, color: C.muted }}>/{eloStats.length}</span></>, "joueurs ont joué")}
                  {tile(daysLeftS, "jours avant la fin de saison")}
                </div>

                {/* Carte à 2 volets : course au titre / joueur du mois */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: 14, marginBottom: 12 }}>
                  {seg(homeA, setHomeA, [["titre", "🎯 Course au titre"], ["mois", "🏆 Joueur du mois"]])}
                  {homeA === "titre" ? (
                    <>
                      <div style={{ fontSize: 10, color: C.muted, margin: "2px 0 4px" }}>Chances de finir 1er · {daysLeftS} jours restants</div>
                      {titleTop.map((t, i) => (
                        <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderTop: `1px solid ${C.border}` }}>
                          <span style={{ width: 104, fontSize: 13, fontWeight: 700, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{surname(t.name)}</span>
                          <div style={{ flex: 1, height: 5, background: C.surface, borderRadius: 3 }}><div style={{ width: `${Math.min(100, Math.round(t.p * 100))}%`, height: "100%", background: titleCols[i], borderRadius: 3 }} /></div>
                          <span style={{ width: 40, textAlign: "right", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 17, color: titleCols[i] }}>{pctOf(t.p)}</span>
                        </div>
                      ))}
                      <div className="tile-press" onClick={() => { setPalmaresView("regnes"); setTab("reigns"); }} style={{ fontSize: 10, color: C.muted, textAlign: "right", marginTop: 6, cursor: "pointer" }}>Voir la course complète ›</div>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: 10, color: C.muted, margin: "2px 0 4px" }}>{daysLeftM} jour{daysLeftM > 1 ? "s" : ""} restant{daysLeftM > 1 ? "s" : ""} dans la période</div>
                      {monthRows.length > 0 ? monthRows.map((r, i) => (
                        <div key={r.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderTop: `1px solid ${C.border}` }}>
                          <span style={{ width: 20, fontSize: 15 }}>{["🥇", "🥈", "🥉"][i]}</span>
                          <span style={{ flex: 1, minWidth: 0, fontSize: 13, fontWeight: 700, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{surname(pNameA(r.id))}</span>
                          <span style={{ fontSize: 10, color: C.muted }}>ΔELO {r.dElo >= 0 ? "+" : ""}{r.dElo} · {r.played} match{r.played > 1 ? "s" : ""}</span>
                          <span style={{ width: 38, textAlign: "right", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 17, color: i === 0 ? C.accent : i === 1 ? C.text : C.muted }}>{r.score > 0 ? "+" : ""}{Math.round(r.score)}</span>
                        </div>
                      )) : <div style={{ fontSize: 11, color: C.muted, borderTop: `1px solid ${C.border}`, paddingTop: 10 }}>Pas encore de classement : il faut 2 matchs dans la période.</div>}
                      <div className="tile-press" onClick={() => { setPalmaresView("mois"); setTitrePeriod("mois"); setTab("reigns"); }} style={{ fontSize: 10, color: C.muted, textAlign: "right", marginTop: 6, cursor: "pointer" }}>Voir le palmarès ›</div>
                    </>
                  )}
                </div>

                {/* Carte à 2 volets : derniers résultats / à venir */}
                <div style={{ background: C.card, border: `1px solid ${C.accent}44`, borderRadius: 20, padding: 14, marginBottom: 16 }}>
                  {seg(homeB, setHomeB, [["resultats", "🎾 Derniers résultats"], ["venir", `📅 À venir · ${activeDefis.length}`]])}
                  {homeB === "resultats" ? (
                    <>
                      {lastThree.map(lm => {
                        const aS = lm.sets.filter(s => s.a > s.b).length;
                        const bS = lm.sets.filter(s => s.b > s.a).length;
                        const aWin = aS > bS;
                        const winners = aWin ? tm(lm.a1, lm.a2) : tm(lm.b1, lm.b2);
                        const losers = aWin ? tm(lm.b1, lm.b2) : tm(lm.a1, lm.a2);
                        const setsTxt = setsText(lm, !aWin);
                        const d = new Date(lm.date).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
                        const dateTxt = d.charAt(0).toUpperCase() + d.slice(1);
                        return (
                          <div key={lm.id || lm._idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "9px 0", borderTop: `1px solid ${C.border}` }}>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: 10, color: C.muted }}>{dateTxt}</div>
                              <div style={{ fontSize: 13, fontWeight: 700, color: C.green }}>{teamLbl(pNameA, winners)} <span style={{ fontSize: 11 }}>✓</span></div>
                              <div style={{ fontSize: 12, color: C.muted, marginTop: 1 }}>{teamLbl(pNameA, losers)}</div>
                            </div>
                            <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 17, color: C.text, flexShrink: 0, textAlign: "right" }}>{setsTxt}</div>
                          </div>
                        );
                      })}
                      <div className="tile-press" onClick={() => setTab("history")} style={{ fontSize: 10, color: C.muted, textAlign: "right", marginTop: 4, cursor: "pointer" }}>Tout voir ›</div>
                    </>
                  ) : (
                    <>
                      {upcoming.length === 0 && <div style={{ fontSize: 12, color: C.muted, borderTop: `1px solid ${C.border}`, padding: "12px 0 4px" }}>Aucun match prévu pour le moment.</div>}
                      {upcoming.slice(0, 3).map(cd => (
                        <div key={cd.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "9px 0", borderTop: `1px solid ${C.border}` }}>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, fontWeight: 700 }}>{surname(pNameA(cd.challenger_id))} <span style={{ color: C.muted, fontWeight: 400 }}>vs</span> {surname(pNameA(cd.target_id))}</div>
                            <div style={{ fontSize: 10, color: cd.awaiting ? C.accent : C.muted, marginTop: 2 }}>{cd.awaiting ? "score envoyé, en attente de validation" : `${cd.left} jour${cd.left > 1 ? "s" : ""} pour jouer`}</div>
                          </div>
                          {isAdmin && <button onClick={() => cancelDefi(cd)} style={{ background: "transparent", color: C.muted, fontSize: 12, padding: "4px 8px" }}>✕</button>}
                          <span style={{ fontSize: 18 }}>🎾</span>
                        </div>
                      ))}
                      {upcoming.length > 0 && <div className="tile-press" onClick={() => { setMatchMode("tous"); setTab("match"); }} style={{ fontSize: 11, color: C.muted, padding: "6px 0", cursor: "pointer", textAlign: "right" }}>Voir tous les défis ›</div>}
                      <div className="tile-press" onClick={goDefi} style={{ background: C.accent, color: "#09090B", fontWeight: 800, textAlign: "center", padding: "11px", borderRadius: 14, fontSize: 12, marginTop: 8, cursor: "pointer" }}>⚔️ LANCER UN DÉFI</div>
                    </>
                  )}
                </div>

                {/* CTA */}
                <div style={{ display: "flex", gap: 10 }}>
                  <button onClick={() => setTab("ranking")} style={{ flex: 1, background: C.accent, color: "#080E0A", fontWeight: 700, borderRadius: 16, padding: "14px", fontSize: 13 }}>
                    VOIR LE CLASSEMENT
                  </button>
                  <button onClick={() => { setMatchMode("score"); setTab("match"); }} style={{ flex: 1, background: "transparent", border: `1px solid ${C.border}`, color: C.text, fontWeight: 600, borderRadius: 16, padding: "14px", fontSize: 13 }}>
                    + NOUVEAU MATCH
                  </button>
                </div>
              </div>
            );
          })()}

          {tab === "ranking" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {seasonPills}

              {/* Ligne info + toggle */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <button onClick={() => setShowRules(true)} className="tile-press"
                  style={{ background: C.card, border: `1px solid ${C.border}`, color: C.muted, fontSize: 11, padding: "6px 10px", borderRadius: 6, display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 15, height: 15, borderRadius: "50%", border: `1px solid ${C.accent}`, color: C.accent, fontSize: 10, display: "inline-flex", alignItems: "center", justifyContent: "center", fontStyle: "italic", fontWeight: 700 }}>i</span>
                  Règles ELO
                </button>
              </div>

              {eloStats.length === 0 && (
                <p style={{ color: C.muted, fontSize: 13 }}>Ajoute des joueurs et des matchs pour voir le classement.</p>
              )}

              {eloStats.length > 0 && (
                <div style={{ display: "grid", gridTemplateColumns: "30px 1fr 46px 46px 58px", gap: 8, padding: "4px 12px", fontSize: 10, color: C.muted, fontWeight: 700, letterSpacing: 1 }}>
                  <span>#</span><span>JOUEUR</span><span style={{ textAlign: "center" }}>V-D</span><span style={{ textAlign: "center" }}>WIN%</span><span style={{ textAlign: "right" }}>ELO</span>
                </div>
              )}

              {(() => {
                const displayed = showOnlyQualified ? eloStats.filter(p => p.played >= MIN_MATCHES) : eloStats;
                const rankColors = ["#CCFF00", "#9eaebd", "#c07a3a"];
                return displayed.map((p, i) => {
                  const qualified = p.played >= MIN_MATCHES;
                  const glowColor = i < 3 ? rankColors[i] : null;
                  return (
                    <div key={p.id}
                      onClick={() => setSelectedPlayer(p)}
                      className="tile-press"
                      style={{
                        display: "grid", gridTemplateColumns: "30px 1fr 46px 46px 58px", gap: 8, alignItems: "center",
                        background: glowColor ? `linear-gradient(135deg, ${glowColor}12, ${C.card})` : C.card,
                        border: `1px solid ${glowColor ? glowColor + "55" : C.border}`,
                        borderRadius: 16, padding: "10px 12px", cursor: "pointer",
                        boxShadow: glowColor ? `0 0 12px ${glowColor}22, inset 0 0 20px ${glowColor}08` : "none",
                      }}>
                      <Rank n={i + 1} qualified={true} />
                      <div style={{ minWidth: 0, overflow: "hidden" }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{p.name}{(() => { const rk = players.find(x => x.id === p.id)?.tennisRank; return rk ? <span style={{ marginLeft: 6, fontSize: 10, fontWeight: 700, color: C.accent, border: `1px solid ${C.accent}55`, borderRadius: 4, padding: "0 4px" }}>{rk}</span> : null; })()}</div>
                        {p.rankMove !== 0 || p.played < MIN_MATCHES || p.streak >= 2 ? (
                          <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 2, flexWrap: "wrap" }}>
                            {p.rankMove !== 0 && (
                              <span style={{
                                fontSize: 10, fontWeight: 700,
                                color: p.rankMove > 0 ? C.green : C.red,
                                background: p.rankMove > 0 ? C.green + "18" : C.red + "18",
                                border: `1px solid ${p.rankMove > 0 ? C.green + "44" : C.red + "44"}`,
                                borderRadius: 4, padding: "1px 5px",
                              }}>
                                {p.rankMove > 0 ? `▲${p.rankMove}` : `▼${Math.abs(p.rankMove)}`}
                              </span>
                            )}
                            {p.streak >= 2 && <StreakBadge streak={p.streak} streakType={p.streakType} />}
                          </div>
                        ) : null}
                        {activeDefis.filter(cd => cd.challenger_id === p.id || cd.target_id === p.id).map(cd => (
                          <div key={cd.id} style={{ fontSize: 10, color: C.accent, marginTop: 3 }}>🎾 Match prévu contre {surnameOf(nameOf(cd.challenger_id === p.id ? cd.target_id : cd.challenger_id))}</div>
                        ))}
                      </div>
                      <span style={{ textAlign: "center", fontSize: 12, fontWeight: 600 }}>
                        <span style={{ color: C.green }}>{p.wins}</span>
                        <span style={{ color: C.muted }}>-</span>
                        <span style={{ color: C.red }}>{p.losses}</span>
                      </span>
                      <span style={{ textAlign: "center", fontSize: 12, fontWeight: 700, color: p.played > 0 ? (Math.round(p.wins/p.played*100) >= 60 ? C.green : Math.round(p.wins/p.played*100) >= 40 ? C.accent : C.red) : C.muted }}>
                        {p.played > 0 ? Math.round(p.wins/p.played*100) + "%" : "—"}
                      </span>
                      <div style={{ textAlign: "right" }}><span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 21, color: C.accent }}>
{p.elo}
                      </span>
                      {(() => { const st = startOf(players.find(x => x.id === p.id)); const d = p.elo - st; return d !== 0 && p.played > 0 ? <div style={{ fontSize: 10, fontWeight: 700, color: d > 0 ? C.green : C.red }}>{d > 0 ? "+" : ""}{d}</div> : null; })()}
                      </div>
                    </div>
                  );
                });
              })()}

              {eloStats.some(p => p.played < MIN_MATCHES) && (
                <p style={{ fontSize: 11, color: C.muted, textAlign: "center" }}>
                  Classement de tous les joueurs, selon l'ELO (le rang FFT fixe le départ). Les joueurs à moins de {MIN_MATCHES} matchs ne sont pas encore éligibles aux trophées.
                </p>
              )}

              {/* Modal règles ELO */}
              {showRules && (
                <div style={{ position: "fixed", inset: 0, background: "#000a", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "14px 10px calc(100px + env(safe-area-inset-bottom))" }} onClick={() => setShowRules(false)}>
                  <div className="slide-up" style={{ width: "100%", background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 20 }} onClick={e => e.stopPropagation()}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                      <span style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: 2, color: C.accent }}>RÈGLES DU CLASSEMENT</span>
                      <button onClick={() => setShowRules(false)} style={{ background: C.border, color: C.muted, padding: "4px 10px", fontSize: 13 }}>✕</button>
                    </div>
                    <div style={{ fontSize: 13, color: C.textSub, lineHeight: 1.8 }}>
                      <b style={{ color: C.text }}>ELO</b> — chaque joueur démarre selon son <b>rang FFT</b> : 30 pts par échelon, 30/1 = 1000 (NC = 820, 30 = 1030, 15/3 = 1120, 15/1 = 1180). Le rang ne sert qu'au départ : ensuite seuls les résultats font bouger l'ELO. On gagne ou on perd des points selon le résultat et l'écart avec l'adversaire (K=32). Battre un mieux classé rapporte plus, battre un moins bien classé rapporte moins.<br/>
                      <b style={{ color: C.text }}>Multiplicateurs</b> — le gagnant garde ×1 (2-0 ou 2-1) · le perdant perd ×1 sur un 2-0 et ×0,85 sur un 2-1 · match en 1 set : ×0,70 pour les deux. Matchs en simple uniquement.<br/>
                      <b style={{ color: C.text }}>Qualification</b> — minimum {MIN_MATCHES} matchs joués pour être classé.<br/>
                      <b style={{ color: C.text }}>Badges</b> — rang FFT à côté du nom · petit chiffre sous l'ELO = points gagnés ou perdus depuis le départ · ▲▼ places gagnées/perdues au dernier match · 🔥 série de victoires · ❄️ série de défaites.
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── DUOS ── */}
          {tab === "duos" && (() => {
            const duos = computeDuos(players, matches);
            const pNameD = id => players.find(p => p.id === id)?.name || "?";
            return (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "10px 14px", fontSize: 12, color: C.muted }}>
                  🤝 Paires avec <b style={{ color: C.text }}>2+ matchs ensemble</b> · classées par <b style={{ color: C.accent }}>ELO de duo</b> (départ 1000) · Appuie sur un duo pour ses stats
                </div>

                {duos.length === 0 && (
                  <p style={{ color: C.muted, fontSize: 13 }}>Pas encore assez de matchs par duo (min. 2).</p>
                )}

                {duos.length > 0 && (
                  <div style={{ display: "grid", gridTemplateColumns: "30px 1fr 50px 50px 60px", gap: 8, padding: "4px 12px", fontSize: 11, color: C.muted, fontWeight: 600, letterSpacing: 1 }}>
                    <span>#</span><span>Duo</span><span style={{ textAlign: "center" }}>V/D</span><span style={{ textAlign: "center" }}>Win%</span><span style={{ textAlign: "right" }}>ELO</span>
                  </div>
                )}

                {duos.map((d, i) => {
                  const colors = ["#CCFF00","#9eaebd","#c07a3a"];
                  const rankColor = colors[i] || C.border;
                  const isTop = i < 3;
                  return (
                    <div key={d.key}
                      onClick={() => setSelectedDuo(d)}
                      className="tile-press"
                      style={{
                        display: "grid", gridTemplateColumns: "30px 1fr 50px 50px 60px", gap: 8, alignItems: "center",
                        background: isTop ? `linear-gradient(135deg, ${rankColor}12, ${C.card})` : C.card,
                        border: `1px solid ${isTop ? rankColor + "55" : C.border}`,
                        borderRadius: 16, padding: "12px 12px", cursor: "pointer",
                        boxShadow: isTop ? `0 0 12px ${rankColor}22` : "none"
                      }}>
                      <span style={{
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                        width: 26, height: 26, borderRadius: "50%",
                        background: isTop ? rankColor : "transparent",
                        border: !isTop ? `1px solid ${C.border}` : "none",
                        fontSize: 13, fontWeight: 700,
                        color: isTop ? "#080E0A" : C.muted
                      }}>{i + 1}</span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{d.label}</div>
                        <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 3 }}>
                          {d.synergy !== 0 && (
                            <span style={{
                              fontSize: 10, fontWeight: 700,
                              color: d.synergy > 0 ? C.green : C.red,
                              background: d.synergy > 0 ? C.green + "18" : C.red + "18",
                              border: `1px solid ${d.synergy > 0 ? C.green + "44" : C.red + "44"}`,
                              borderRadius: 4, padding: "1px 5px",
                            }}>
                              {d.synergy > 0 ? "⚗️ +" : "⚗️ "}{d.synergy}% synergie
                            </span>
                          )}
                        </div>
                      </div>
                      <span style={{ textAlign: "center", fontSize: 13 }}>
                        <span style={{ color: C.green }}>{d.w}</span>
                        <span style={{ color: C.muted }}>/</span>
                        <span style={{ color: C.red }}>{d.l}</span>
                      </span>
                      <span style={{ textAlign: "center", fontSize: 13, color: d.winRate >= 60 ? C.green : d.winRate >= 40 ? C.accent : C.red, fontWeight: 600 }}>
                        {d.winRate}%
                      </span>
                      <span style={{ textAlign: "right", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 21, color: C.accent }}>
                        {d.elo}
                      </span>
                    </div>
                  );
                })}

                {/* Duo modal */}
                {selectedDuo && (
                  <div style={{ position: "fixed", inset: 0, background: "#000a", zIndex: 150, display: "flex", alignItems: "center", justifyContent: "center", padding: "14px 10px calc(100px + env(safe-area-inset-bottom))" }}
                    onClick={() => setSelectedDuo(null)}>
                    <div className="slide-up" style={{ width: "100%", background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 20, maxHeight: "calc(100dvh - 150px)", overflowY: "auto" }}
                      onClick={e => e.stopPropagation()}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                        <span style={{ fontFamily: "'Bebas Neue'", fontSize: 20, letterSpacing: 2, color: C.text }}>{selectedDuo.label}</span>
                        <button onClick={() => setSelectedDuo(null)} style={{ background: C.border, color: C.muted, padding: "4px 10px", fontSize: 13 }}>✕</button>
                      </div>

                      {/* ELO */}
                      <div style={{ textAlign: "center", marginBottom: 16 }}>
                        <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 52, color: C.accent, lineHeight: 1 }}><CountUp target={selectedDuo.elo} /></div>
                        <div style={{ fontSize: 12, color: C.muted, letterSpacing: 2 }}>ELO DUO</div>
                      </div>

                      {/* Core stats */}
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 14 }}>
                        <div style={{ background: C.surface, borderRadius: 16, padding: 10, textAlign: "center" }}>
                          <div style={{ fontSize: 20, fontWeight: 700, color: C.green }}>{selectedDuo.w}</div>
                          <div style={{ fontSize: 11, color: C.muted }}>Victoires</div>
                        </div>
                        <div style={{ background: C.surface, borderRadius: 16, padding: 10, textAlign: "center" }}>
                          <div style={{ fontSize: 20, fontWeight: 700, color: C.red }}>{selectedDuo.l}</div>
                          <div style={{ fontSize: 11, color: C.muted }}>Défaites</div>
                        </div>
                        <div style={{ background: C.surface, borderRadius: 16, padding: 10, textAlign: "center" }}>
                          <div style={{ fontSize: 20, fontWeight: 700, color: C.accent }}>{selectedDuo.winRate}%</div>
                          <div style={{ fontSize: 11, color: C.muted }}>Win rate</div>
                        </div>
                      </div>

                      {/* Games */}
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 14 }}>
                        <div style={{ background: C.surface, borderRadius: 16, padding: 10, textAlign: "center" }}>
                          <div style={{ fontSize: 20, fontWeight: 700, color: C.green }}>{selectedDuo.gamesW}</div>
                          <div style={{ fontSize: 11, color: C.muted }}>Jeux gagnés</div>
                        </div>
                        <div style={{ background: C.surface, borderRadius: 16, padding: 10, textAlign: "center" }}>
                          <div style={{ fontSize: 20, fontWeight: 700, color: C.red }}>{selectedDuo.gamesL}</div>
                          <div style={{ fontSize: 11, color: C.muted }}>Jeux perdus</div>
                        </div>
                        <div style={{ background: C.surface, borderRadius: 16, padding: 10, textAlign: "center" }}>
                          <div style={{ fontSize: 20, fontWeight: 700, color: (selectedDuo.gamesW - selectedDuo.gamesL) > 0 ? C.green : (selectedDuo.gamesW - selectedDuo.gamesL) < 0 ? C.red : C.muted }}>
                            {(selectedDuo.gamesW - selectedDuo.gamesL) > 0 ? "+" : ""}{selectedDuo.gamesW - selectedDuo.gamesL}
                          </div>
                          <div style={{ fontSize: 11, color: C.muted }}>Différentiel</div>
                        </div>
                      </div>

                      {/* Synergie */}
                      <div style={{ background: C.surface, border: `1px solid ${selectedDuo.synergy > 0 ? C.green + "44" : selectedDuo.synergy < 0 ? C.red + "44" : C.border}`, borderRadius: 16, padding: 12, marginBottom: 14 }}>
                        <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>⚗️ COMPLÉMENTARITÉ</div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.textSub, marginBottom: 6 }}>
                          <span>Win rate du duo : <b style={{ color: C.text }}>{selectedDuo.winRate}%</b></span>
                          <span>Moy. individuelle : <b style={{ color: C.text }}>{selectedDuo.avgIndiv}%</b></span>
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: selectedDuo.synergy > 0 ? C.green : selectedDuo.synergy < 0 ? C.red : C.muted }}>
                          {selectedDuo.synergy > 0
                            ? `+${selectedDuo.synergy}% — ils jouent mieux ensemble que séparément 🔥`
                            : selectedDuo.synergy < 0
                            ? `${selectedDuo.synergy}% — ils performent moins bien ensemble 🤔`
                            : "Ils jouent pareil ensemble que séparément"}
                        </div>
                      </div>

                      {/* Match history */}
                      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: C.muted, marginBottom: 8 }}>HISTORIQUE DU DUO</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {[...selectedDuo.matchList].reverse().map((m, idx) => {
                          const opps = m.isTeamA ? tm(m.b1, m.b2) : tm(m.a1, m.a2);
                          const displaySets = m.sets.map(s => m.isTeamA ? s : { a: s.b, b: s.a });
                          const dSets = displaySets.filter(s => s.a > s.b).length;
                          const oSets = displaySets.filter(s => s.b > s.a).length;
                          const dateStr = new Date(m.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" });
                          return (
                            <div key={idx} style={{ background: C.surface, border: `1px solid ${m.won ? C.green + "33" : C.red + "33"}`, borderRadius: 16, padding: 10 }}>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div>
                                  <span style={{ fontSize: 11, fontWeight: 700, color: m.won ? C.green : C.red }}>{m.won ? "VICTOIRE" : "DÉFAITE"}</span>
                                  <span style={{ fontSize: 11, color: C.muted }}> vs {teamLbl(pNameD, opps)}</span>
                                </div>
                                <span style={{ fontSize: 10, color: C.muted }}>{dateStr}</span>
                              </div>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
                                <div style={{ display: "flex", gap: 6 }}>
                                  {displaySets.map((s, si) => (
                                    <span key={si} style={{ fontSize: 12 }}>
                                      <span style={{ color: s.a > s.b ? C.green : C.text }}>{s.a}</span>
                                      <span style={{ color: C.muted }}>-</span>
                                      <span style={{ color: s.b > s.a ? C.green : C.text }}>{s.b}</span>
                                    </span>
                                  ))}
                                  <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 14, color: C.accent, marginLeft: 4 }}>{dSets}—{oSets}</span>
                                </div>
                                <span style={{ fontSize: 11, fontWeight: 700, color: m.deltaElo > 0 ? C.green : C.red }}>
                                  {m.deltaElo > 0 ? "▲" : "▼"}{Math.abs(m.deltaElo)} ELO
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* ── PRONOSTICS ── */}
          {tab === "h2h" && (() => {
            const pName = id => players.find(p => p.id === id)?.name || "?";
            const sortedAsc = [...matches].map((m, i) => ({ ...m, _idx: i })).sort((a, b) => new Date(a.date) - new Date(b.date) || a._idx - b._idx);

            let wA = 0, wB = 0, gA = 0, gB = 0;
            let duels = []; // chronologique

            if (h2hA && h2hB && h2hA !== h2hB) {
              duels = sortedAsc.filter(m => {
                const inA = tm(m.a1, m.a2).includes(h2hA);
                const inB = tm(m.b1, m.b2).includes(h2hA);
                const oppInA = tm(m.a1, m.a2).includes(h2hB);
                const oppInB = tm(m.b1, m.b2).includes(h2hB);
                return (inA && oppInB) || (inB && oppInA);
              });
              duels.forEach(m => {
                const aSets = m.sets.filter(s => s.a > s.b).length;
                const bSets = m.sets.filter(s => s.b > s.a).length;
                const aWin = aSets > bSets;
                const pAinA = tm(m.a1, m.a2).includes(h2hA);
                const pAwon = (pAinA && aWin) || (!pAinA && !aWin);
                if (pAwon) wA++; else wB++;
                const real = m.superTieBreak ? m.sets.slice(0, -1) : m.sets;
                real.forEach(s => {
                  if (pAinA) { gA += s.a; gB += s.b; } else { gA += s.b; gB += s.a; }
                });
              });
            }

            const total = wA + wB;
            const sA = eloStats.find(p => p.id === h2hA);
            const sB = eloStats.find(p => p.id === h2hB);

            const shortN = id => { const w = pName(id).split(" "); const up = w.filter(x => x === x.toUpperCase() && /[A-ZÀ-Ý]/.test(x)); return up.length ? up.join(" ") : w[0]; };
            // ── Cotes : ELO + duels (±40) + forme sur 5 matchs (±10) · marge 5 % ──
            let odds = null;
            if (sA && sB && h2hA !== h2hB) {
              const formAdj = pid => {
                const res = sortedAsc.filter(m => tm(m.a1, m.a2, m.b1, m.b2).includes(pid)).slice(-5).map(m => {
                  const aS = m.sets.filter(s => s.a > s.b).length;
                  const bS = m.sets.filter(s => s.b > s.a).length;
                  const inA = tm(m.a1, m.a2).includes(pid);
                  return (inA && aS > bS) || (!inA && bS > aS);
                });
                const n = res.length;
                if (n < 2) return { adj: 0, n, res };
                const w = res.filter(Boolean).length;
                return { adj: 10 * (2 * w / n - 1) * (n / 5), n, res };
              };
              const fA = formAdj(h2hA), fB = formAdj(h2hB);
              const h2hAdj = 40 * (wA - wB) / (total + 2);
              const effA = sA.elo + h2hAdj / 2 + fA.adj;
              const effB = sB.elo - h2hAdj / 2 + fB.adj;
              const pA = Math.min(0.97, Math.max(0.03, 1 / (1 + Math.pow(10, (effB - effA) / 400))));
              let lo = 0.01, hi = 0.99;
              for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2; if (mid * mid * (3 - 2 * mid) < pA) lo = mid; else hi = mid; }
              const ps = (lo + hi) / 2, qs = 1 - ps;
              const MARGIN = 1.05;
              const od = p => Math.max(1.01, 1 / (p * MARGIN));
              odds = {
                pA, oA: od(pA), oB: od(1 - pA),
                s: [
                  { k: "A20", p: ps * ps }, { k: "A21", p: 2 * ps * ps * qs },
                  { k: "B21", p: 2 * qs * qs * ps }, { k: "B20", p: qs * qs },
                ].map(x => ({ ...x, o: od(x.p) })),
                h2hAdj: Math.round(h2hAdj), fA: Math.round(fA.adj), fB: Math.round(fB.adj), nA: fA.n, nB: fB.n,
              };
            }

            // ── Verdict ──
            let verdict = null;
            if (total > 0) {
              const last3 = duels.slice(-3).map(m => {
                const aS = m.sets.filter(s => s.a > s.b).length;
                const bS = m.sets.filter(s => s.b > s.a).length;
                const pAinA = tm(m.a1, m.a2).includes(h2hA);
                return (pAinA && aS > bS) || (!pAinA && bS > aS);
              });
              const recentA = last3.filter(Boolean).length;
              if (wA === wB) verdict = "⚖️ Rivalité parfaitement équilibrée";
              else if (wA > wB && recentA >= 2) verdict = `🔥 ${pName(h2hA).split(" ")[0]} domine la rivalité`;
              else if (wB > wA && recentA <= 1) verdict = `🔥 ${pName(h2hB).split(" ")[0]} domine la rivalité`;
              else if (wA > wB) verdict = `📈 ${pName(h2hB).split(" ")[0]} renverse la tendance`;
              else verdict = `📈 ${pName(h2hA).split(" ")[0]} renverse la tendance`;
            }

            // ── Ensemble ──
            let togW = 0, togN = 0;
            if (h2hA && h2hB && h2hA !== h2hB) {
              sortedAsc.forEach(m => {
                const bothA = tm(m.a1, m.a2).includes(h2hA) && tm(m.a1, m.a2).includes(h2hB);
                const bothB = tm(m.b1, m.b2).includes(h2hA) && tm(m.b1, m.b2).includes(h2hB);
                if (!bothA && !bothB) return;
                const aS = m.sets.filter(s => s.a > s.b).length;
                const bS = m.sets.filter(s => s.b > s.a).length;
                togN++;
                if ((bothA && aS > bS) || (bothB && bS > aS)) togW++;
              });
            }

            // ── Match référence (plus gros écart de jeux) ──
            let ref = null;
            duels.forEach(m => {
              const real = m.superTieBreak ? m.sets.slice(0, -1) : m.sets;
              const ga = real.reduce((s, x) => s + x.a, 0);
              const gb = real.reduce((s, x) => s + x.b, 0);
              const diff = Math.abs(ga - gb);
              if (!ref || diff > ref.diff) ref = { m, diff };
            });

            const last3Squares = duels.slice(-3).map(m => {
              const aS = m.sets.filter(s => s.a > s.b).length;
              const bS = m.sets.filter(s => s.b > s.a).length;
              const pAinA = tm(m.a1, m.a2).includes(h2hA);
              return (pAinA && aS > bS) || (!pAinA && bS > aS);
            });

            return (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <h2 style={{ fontFamily: "'Bebas Neue'", fontSize: 20, letterSpacing: 2, color: C.accent }}>PRONOSTICS</h2>

                {/* Sélecteurs */}
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <select value={h2hA} onChange={e => setH2hA(e.target.value)} style={{ flex: 1 }}>
                    <option value="">— Joueur A —</option>
                    {players.map(p => <option key={p.id} value={p.id} disabled={p.id === h2hB}>{p.name}</option>)}
                  </select>
                  <span style={{ fontFamily: "'Bebas Neue'", fontSize: 18, color: C.muted, flexShrink: 0 }}>VS</span>
                  <select value={h2hB} onChange={e => setH2hB(e.target.value)} style={{ flex: 1 }}>
                    <option value="">— Joueur B —</option>
                    {players.map(p => <option key={p.id} value={p.id} disabled={p.id === h2hA}>{p.name}</option>)}
                  </select>
                </div>

                {(!h2hA || !h2hB) && (
                  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 20, textAlign: "center", color: C.muted, fontSize: 13 }}>
                    Sélectionne deux joueurs pour voir leur rivalité.
                  </div>
                )}

                {h2hA && h2hB && h2hA !== h2hB && sA && sB && (
                  <>
                    {/* ── Cotes ── */}
                    {odds !== null && (
                      <div style={{ background: C.card, border: `1px solid ${C.accent}33`, borderRadius: 20, padding: 14 }}>
                        <div style={{ fontSize: 10, color: C.accent, fontWeight: 700, letterSpacing: 1.5, marginBottom: 10 }}>🎲 COTES — PROCHAIN DUEL</div>
                        <div style={{ display: "flex", gap: 10 }}>
                          {[[h2hA, odds.oA, odds.pA], [h2hB, odds.oB, 1 - odds.pA]].map(([id, o, p], k) => (
                            <div key={k} style={{ flex: 1, textAlign: "center", background: o <= (k === 0 ? odds.oB : odds.oA) ? `${C.accent}14` : C.surface, border: `1px solid ${o <= (k === 0 ? odds.oB : odds.oA) ? C.accent + "66" : C.border}`, borderRadius: 16, padding: "12px 6px" }}>
                              <div style={{ fontSize: 11, color: C.textSub, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{shortN(id)}</div>
                              <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 30, color: C.accent, lineHeight: 1.1 }}>{o.toFixed(2)}</div>
                              <div style={{ fontSize: 10, color: C.muted }}>{Math.round(p * 100)}% de chances</div>
                            </div>
                          ))}
                        </div>
                        <div style={{ fontSize: 10, color: C.muted, fontWeight: 700, letterSpacing: 1, margin: "12px 0 6px" }}>COTES SUR LE SCORE</div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                          {odds.s.map(x => (
                            <div key={x.k} style={{ display: "flex", alignItems: "center", gap: 8, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "8px 10px" }}>
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontSize: 11, fontWeight: 700, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{shortN(x.k[0] === "A" ? h2hA : h2hB)} {x.k.slice(1) === "20" ? "2-0" : "2-1"}</div>
                                <div style={{ fontSize: 9, color: C.muted }}>{Math.round(x.p * 100)}%</div>
                              </div>
                              <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 18, color: C.accent }}>{x.o.toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                        <div style={{ fontSize: 10, color: C.muted, marginTop: 10, textAlign: "center", lineHeight: 1.5 }}>
                          Base : ELO {sA.elo} vs {sB.elo}
                          {total > 0 ? ` · duels ${odds.h2hAdj >= 0 ? "+" : ""}${odds.h2hAdj} pts` : ""}
                          {odds.nA >= 2 || odds.nB >= 2 ? ` · forme ${odds.fA >= 0 ? "+" : ""}${odds.fA} / ${odds.fB >= 0 ? "+" : ""}${odds.fB} pts` : ""}
                          <br />Marge 5 % · cotes pour le plaisir, pas de vrais paris
                        </div>
                      </div>
                    )}

                    {/* ── Affiche du duel ── */}
                    <div style={{ background: `linear-gradient(160deg, ${C.accent}0C, ${C.card})`, border: `1px solid ${C.border}`, borderRadius: 20, padding: "18px 14px", textAlign: "center" }}>
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 20, letterSpacing: 1.5, lineHeight: 1.1 }}>{pName(h2hA).toUpperCase()}</div>
                          {players.find(x => x.id === h2hA)?.tennisRank && <div style={{ fontSize: 10, fontWeight: 700, color: C.muted, marginTop: 3 }}>{players.find(x => x.id === h2hA).tennisRank}</div>}
                          <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 15, color: C.accent, marginTop: 4 }}>{sA.elo} <span style={{ fontSize: 9, color: C.muted }}>ELO</span></div>
                        </div>
                        <div style={{ fontFamily: "'Bebas Neue'", fontSize: 15, letterSpacing: 3, color: C.muted, paddingTop: 4 }}>VS</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 20, letterSpacing: 1.5, lineHeight: 1.1 }}>{pName(h2hB).toUpperCase()}</div>
                          {players.find(x => x.id === h2hB)?.tennisRank && <div style={{ fontSize: 10, fontWeight: 700, color: C.muted, marginTop: 3 }}>{players.find(x => x.id === h2hB).tennisRank}</div>}
                          <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 15, color: C.accent, marginTop: 4 }}>{sB.elo} <span style={{ fontSize: 9, color: C.muted }}>ELO</span></div>
                        </div>
                      </div>

                      {total > 0 ? (
                        <>
                          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 14, marginTop: 14 }}>
                            <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 48, lineHeight: 1, color: wA >= wB ? C.green : C.text }}>{wA}</span>
                            <span style={{ fontSize: 11, color: C.muted, letterSpacing: 2 }}>{total} DUEL{total > 1 ? "S" : ""}</span>
                            <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 48, lineHeight: 1, color: wB > wA ? C.green : C.text }}>{wB}</span>
                          </div>
                          <div style={{ height: 6, background: C.red + "66", borderRadius: 3, overflow: "hidden", marginTop: 8 }}>
                            <div style={{ height: "100%", width: (wA / total * 100) + "%", background: C.green, borderRadius: 3 }} />
                          </div>
                          {verdict && <div style={{ marginTop: 12, fontSize: 12, fontWeight: 700, color: C.accent }}>{verdict}</div>}
                        </>
                      ) : (
                        <div style={{ marginTop: 14, fontSize: 12, color: C.muted }}>Jamais affrontés — le premier duel reste à écrire.</div>
                      )}
                    </div>

                    {/* ── Stats de la rivalité ── */}
                    {total > 0 && (
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 12, textAlign: "center" }}>
                          <div style={{ fontSize: 9, color: C.muted, fontWeight: 700, letterSpacing: 1 }}>🎾 JEUX DANS LES DUELS</div>
                          <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 22, marginTop: 4 }}>
                            <span style={{ color: gA >= gB ? C.green : C.text }}>{gA}</span>
                            <span style={{ color: C.muted }}> — </span>
                            <span style={{ color: gB > gA ? C.green : C.text }}>{gB}</span>
                          </div>
                          <div style={{ fontSize: 9, color: C.muted, marginTop: 2 }}>
                            {gA === gB ? "Égalité parfaite" : `${pName(gA > gB ? h2hA : h2hB).split(" ")[0]} domine les échanges`}
                          </div>
                        </div>
                        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 12, textAlign: "center" }}>
                          <div style={{ fontSize: 9, color: C.muted, fontWeight: 700, letterSpacing: 1 }}>📈 DYNAMIQUE</div>
                          <div style={{ display: "flex", justifyContent: "center", gap: 5, marginTop: 7 }}>
                            {last3Squares.map((won, i) => (
                              <span key={i} style={{
                                width: 24, height: 24, borderRadius: 6, fontSize: 10, fontWeight: 700,
                                display: "inline-flex", alignItems: "center", justifyContent: "center",
                                background: (won ? C.green : C.red) + "22",
                                border: `1.5px solid ${won ? C.green : C.red}`,
                                color: won ? C.green : C.red,
                              }}>{pName(won ? h2hA : h2hB).charAt(0).toUpperCase()}</span>
                            ))}
                          </div>
                          <div style={{ fontSize: 9, color: C.muted, marginTop: 6 }}>
                            {last3Squares.length > 0 && (last3Squares[last3Squares.length - 1]
                              ? `${pName(h2hA).split(" ")[0]} a pris le dernier duel`
                              : `${pName(h2hB).split(" ")[0]} a pris le dernier duel`)}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ── Ensemble ── */}
                    {togN > 0 && (
                      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 12, display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ fontSize: 22 }}>🤝</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 10, color: C.muted, fontWeight: 700, letterSpacing: 1 }}>ET EN ÉQUIPE ENSEMBLE ?</div>
                          <div style={{ fontSize: 12, fontWeight: 600, marginTop: 2 }}>
                            {togN} match{togN > 1 ? "s" : ""} côte à côte · <span style={{ color: togW > togN - togW ? C.green : togW < togN - togW ? C.red : C.accent, fontWeight: 700 }}>{togW}V-{togN - togW}D</span>
                          </div>
                          <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>
                            {togW > togN - togW ? "Redoutables quand ils s'allient 🔗" : togW < togN - togW ? "Meilleurs ennemis que partenaires 😄" : "Aussi imprévisibles ensemble que face à face"}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ── Match référence ── */}
                    {ref && total > 1 && (() => {
                      const m = ref.m;
                      const aS = m.sets.filter(s => s.a > s.b).length;
                      const bS = m.sets.filter(s => s.b > s.a).length;
                      const aWin = aS > bS;
                      const winners = aWin ? tm(m.a1, m.a2) : tm(m.b1, m.b2);
                      const losers = aWin ? tm(m.b1, m.b2) : tm(m.a1, m.a2);
                      const setsTxt = setsText(m, !aWin);
                      const dateStr = new Date(m.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
                      return (
                        <div style={{ background: `linear-gradient(135deg, ${C.accent}0A, ${C.card})`, border: `1px solid ${C.accent}33`, borderRadius: 16, padding: 12 }}>
                          <div style={{ fontSize: 10, color: C.accent, fontWeight: 700, letterSpacing: 1.5, marginBottom: 6 }}>💥 LE MATCH RÉFÉRENCE</div>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontSize: 12, fontWeight: 600 }}>{teamLbl(pName, winners, "/", true)} battent {teamLbl(pName, losers, "/", true)}</div>
                              <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>{dateStr} · le plus gros écart de la rivalité (+{ref.diff} jeux)</div>
                            </div>
                            <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 16, color: C.green, flexShrink: 0 }}>{setsTxt}</span>
                          </div>
                        </div>
                      );
                    })()}

                    {/* ── Historique des confrontations ── */}
                    {total > 0 && (
                      <>
                        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: C.muted }}>HISTORIQUE DES CONFRONTATIONS</div>
                        {[...duels].reverse().map(m => {
                          const aSets = m.sets.filter(s => s.a > s.b).length;
                          const bSets = m.sets.filter(s => s.b > s.a).length;
                          const aWin = aSets > bSets;
                          const pAinA = tm(m.a1, m.a2).includes(h2hA);
                          const pAwin = (pAinA && aWin) || (!pAinA && !aWin);
                          const dateStr = new Date(m.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
                          const pApartner = pAinA ? tm(m.a1, m.a2).find(x => x !== h2hA) : tm(m.b1, m.b2).find(x => x !== h2hA);
                          const pBpartner = pAinA ? tm(m.b1, m.b2).find(x => x !== h2hB) : tm(m.a1, m.a2).find(x => x !== h2hB);
                          const displaySets = m.sets.map(s => pAinA ? s : { a: s.b, b: s.a });
                          return (
                            <div key={m.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 12 }}>
                              <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>{dateStr}{m.superTieBreak ? " · STB" : ""}</div>
                              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <div style={{ flex: 1, textAlign: "right" }}>
                                  <div style={{ fontSize: 13, fontWeight: 700, color: pAwin ? C.green : C.text }}>{pName(h2hA)}</div>
                                  <div style={{ fontSize: 11, color: C.muted }}>avec {pName(pApartner)}</div>
                                </div>
                                <div style={{ textAlign: "center", minWidth: 80 }}>
                                  <div style={{ display: "flex", gap: 4, justifyContent: "center", marginBottom: 2 }}>
                                    {displaySets.map((s, i) => (
                                      <span key={i} style={{ fontSize: 11 }}>
                                        <span style={{ color: s.a > s.b ? C.green : C.text }}>{s.a}</span>
                                        <span style={{ color: C.muted }}>-</span>
                                        <span style={{ color: s.b > s.a ? C.green : C.text }}>{s.b}</span>
                                      </span>
                                    ))}
                                  </div>
                                  <div style={{ fontFamily: "'Bebas Neue'", fontSize: 18, color: C.accent }}>
                                    {displaySets.filter(s => s.a > s.b).length} — {displaySets.filter(s => s.b > s.a).length}
                                  </div>
                                </div>
                                <div style={{ flex: 1 }}>
                                  <div style={{ fontSize: 13, fontWeight: 700, color: !pAwin ? C.green : C.text }}>{pName(h2hB)}</div>
                                  <div style={{ fontSize: 11, color: C.muted }}>avec {pName(pBpartner)}</div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </>
                    )}
                  </>
                )}
              </div>
            );
          })()}

          {/* ── RECORDS ── */}
          {tab === "records" && ((matches, eloStats) => {
            const pName = id => players.find(p => p.id === id)?.name || "?";
            const sorted = [...matches].map((m,i) => ({...m, _idx:i})).sort((a,b) => new Date(a.date)-new Date(b.date)||a._idx-b._idx);

            // Per-match stats
            const matchStats = sorted.map(m => {
              const aSets = m.sets.filter(s => s.a > s.b).length;
              const bSets = m.sets.filter(s => s.b > s.a).length;
              const aWin = aSets > bSets;
              const realSetsR = m.superTieBreak ? m.sets.slice(0, -1) : m.sets;
              const totalGamesA = realSetsR.reduce((s, x) => s + x.a, 0);
              const totalGamesB = realSetsR.reduce((s, x) => s + x.b, 0);
              const diff = Math.abs(totalGamesA - totalGamesB);
              const dateStr = new Date(m.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" });
              const winners = aWin ? tm(m.a1, m.a2) : tm(m.b1, m.b2);
              const losers  = aWin ? tm(m.b1, m.b2) : tm(m.a1, m.a2);
              const winnerGames = aWin ? totalGamesA : totalGamesB;
              const loserGames  = aWin ? totalGamesB : totalGamesA;
              return { ...m, aSets, bSets, aWin, totalGamesA, totalGamesB, diff, dateStr, winners, losers, winnerGames, loserGames };
            });

            // Upsets : victoires d'équipes avec un ELO moyen inférieur (ELO au moment du match)
            const snapshots = eloStats.snapshots || [];
            const upsets = matchStats.map((m, idx) => {
              const preSnap = idx > 0 ? snapshots[idx - 1] : null;
              const getElo = id => preSnap ? (preSnap[id] ?? ELO_START) : ELO_START;
              const avgWinners = tm(...m.winners).reduce((s, id) => s + getElo(id), 0) / (tm(...m.winners).length || 1);
              const avgLosers = tm(...m.losers).reduce((s, id) => s + getElo(id), 0) / (tm(...m.losers).length || 1);
              const eloGap = Math.round(avgLosers - avgWinners); // positif = surprise
              return { ...m, avgWinners: Math.round(avgWinners), avgLosers: Math.round(avgLosers), eloGap };
            }).filter(m => m.eloGap > 0).sort((a, b) => b.eloGap - a.eloGap);

            // Per-player max streaks
            const qualified3 = eloStats.filter(p => p.played >= 2); // statistiques : 2 matchs minimum
            const streakStats = qualified3.map(p => {
              let curW = 0, curL = 0, maxW = 0, maxL = 0;
              sorted.forEach(m => {
                const inA = tm(m.a1, m.a2).includes(p.id), inB = tm(m.b1, m.b2).includes(p.id);
                if (!inA && !inB) return;
                const aS = m.sets.filter(s=>s.a>s.b).length, bS = m.sets.filter(s=>s.b>s.a).length;
                const won = (inA && aS>bS)||(inB && bS>aS);
                if (won) { curW++; curL=0; maxW=Math.max(maxW,curW); }
                else     { curL++; curW=0; maxL=Math.max(maxL,curL); }
              });
              return { name: p.name, maxW, maxL, onW: curW === maxW && maxW >= 2, onL: curL === maxL && maxL >= 2 };
            });

            const medals = ["🥇", "🥈", "🥉"];

            // Generic top-3 detail renderer
            const Top3 = ({ entries, valueColor, limit = 8 }) => (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {entries.slice(0, limit).map((e, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, background: C.surface, border: `1px solid ${i === 0 ? C.accent + "55" : C.border}`, borderRadius: 16, padding: "10px 12px" }}>
                    <span style={{ fontSize: 20, width: 24, textAlign: "center" }}>{medals[i] || <span style={{ fontSize: 13, color: C.muted, fontWeight: 700 }}>{i + 1}</span>}</span>
                    <span style={{ flex: 1, fontSize: 13, fontWeight: i === 0 ? 700 : 500, color: C.text }}>{e.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: valueColor || C.accent }}>{e.value}</span>
                  </div>
                ))}
              </div>
            );

            const matchLabel = m => `${teamLbl(pName, m.winners, "/")} vs ${teamLbl(pName, m.losers, "/")}`;
            // Sets orientés du point de vue des vainqueurs (listés en premier dans matchLabel)
            const setsStr = m => setsText(m, !m.aWin);

            // Rankings for each record
            const rBiggestWin = [...matchStats].sort((a,b) => b.diff - a.diff);
            const rTightest   = [...matchStats].sort((a,b) => a.diff - b.diff);
            const rLongest    = [...matchStats].sort((a,b) => b.sets.length - a.sets.length || (b.totalGamesA+b.totalGamesB) - (a.totalGamesA+a.totalGamesB));
            const rMostPlayed = [...eloStats].filter(p=>p.played>0).sort((a,b) => b.played - a.played);
            const gwPerSet = p => p.setsPlayed > 0 ? p.gamesW / p.setsPlayed : 0;
            const glPerSet = p => p.setsPlayed > 0 ? p.gamesL / p.setsPlayed : 0;
            const rGwPerSet = [...qualified3].filter(p => p.setsPlayed > 0).sort((a,b) => gwPerSet(b) - gwPerSet(a));
            const rGlPerSet = [...qualified3].filter(p => p.setsPlayed > 0).sort((a,b) => glPerSet(a) - glPerSet(b));

            // ── 6-0 infligés / encaissés + % de sets + régicide ──
            const bagelsFor = {}, bagelsAgainst = {}, setsWon = {}, setsLost = {};
            eloStats.forEach(p => { bagelsFor[p.id] = 0; bagelsAgainst[p.id] = 0; setsWon[p.id] = 0; setsLost[p.id] = 0; });
            sorted.forEach(m => {
              const realG = m.superTieBreak ? m.sets.slice(0, -1) : m.sets;
              [[m.a1, "A"], [m.a2, "A"], [m.b1, "B"], [m.b2, "B"]].forEach(([id, team]) => {
                if (setsWon[id] === undefined) return;
                realG.forEach(s => {
                  const mine = team === "A" ? s.a : s.b;
                  const theirs = team === "A" ? s.b : s.a;
                  if (mine > theirs) setsWon[id]++; else setsLost[id]++;
                });
                realG.forEach(s => {
                  const mine = team === "A" ? s.a : s.b;
                  const theirs = team === "A" ? s.b : s.a;
                  if (mine === 6 && theirs === 0) bagelsFor[id]++;
                  if (theirs === 6 && mine === 0) bagelsAgainst[id]++;
                });
              });
            });
            const pctSets = id => (setsWon[id] + setsLost[id]) > 0 ? setsWon[id] / (setsWon[id] + setsLost[id]) : 0;
            const rBagelsFor = qualified3.filter(p => bagelsFor[p.id] > 0).sort((a, b) => bagelsFor[b.id] - bagelsFor[a.id]);
            const rBagelsAgainst = qualified3.filter(p => bagelsAgainst[p.id] > 0).sort((a, b) => bagelsAgainst[b.id] - bagelsAgainst[a.id]);
            const rBestSets = [...qualified3].sort((a, b) => pctSets(b.id) - pctSets(a.id));
            const rWorstSets = [...qualified3].sort((a, b) => pctSets(a.id) - pctSets(b.id));

            // Régicide : victoires contre le n°1 en titre (avant le match)
            const regicide = {};
            eloStats.forEach(p => { regicide[p.id] = 0; });
            sorted.forEach((m, idx) => {
              if (idx === 0) return;
              const pre = snapshots[idx - 1];
              if (!pre) return;
              const topId = players.map(pl => ({ id: pl.id, elo: pre[pl.id] ?? ELO_START })).sort((a, b) => b.elo - a.elo)[0]?.id;
              if (!topId) return;
              const aS = m.sets.filter(s => s.a > s.b).length;
              const bS = m.sets.filter(s => s.b > s.a).length;
              const winners = aS > bS ? tm(m.a1, m.a2) : tm(m.b1, m.b2);
              const losers = aS > bS ? tm(m.b1, m.b2) : tm(m.a1, m.a2);
              if (losers.includes(topId)) winners.forEach(w => { if (regicide[w] !== undefined) regicide[w]++; });
            });
            const rRegicide = qualified3.filter(p => regicide[p.id] > 0).sort((a, b) => regicide[b.id] - regicide[a.id]);

            // Calendrier le plus dur : formule hybride (déjà calculée dans eloStats)
            const oppEloStats = qualified3
              .filter(p => p.avgOppElo !== null && p.avgOppElo !== undefined)
              .map(p => ({ name: p.name, avgOppElo: p.avgOppElo, count: p.played }))
              .sort((a, b) => b.avgOppElo - a.avgOppElo);

            // Tueur de géants : win rate contre les joueurs actuellement top 3 (qualifiés)
            const top3Ids = eloStats.filter(p => p.played >= MIN_MATCHES).slice(0, 3).map(p => p.id);
            const giantStats = qualified3.map(p => {
              let w = 0, l = 0;
              sorted.forEach(m => {
                const inA = tm(m.a1, m.a2).includes(p.id);
                const inB = tm(m.b1, m.b2).includes(p.id);
                if (!inA && !inB) return;
                const opps = inA ? tm(m.b1, m.b2) : tm(m.a1, m.a2);
                if (!opps.some(id => top3Ids.includes(id))) return;
                const aS = m.sets.filter(s => s.a > s.b).length;
                const bS = m.sets.filter(s => s.b > s.a).length;
                const won = (inA && aS > bS) || (inB && bS > aS);
                if (won) w++; else l++;
              });
              return { name: p.name, w, l, total: w + l };
            }).filter(g => g.total >= 2).sort((a, b) => (b.w / b.total) - (a.w / a.total) || b.w - a.w);
            const rStreakW    = [...streakStats].filter(s=>s.maxW>=2).sort((a,b) => b.maxW - a.maxW);
            const rStreakL    = [...streakStats].filter(s=>s.maxL>=2).sort((a,b) => b.maxL - a.maxL);


            // ── Stats tennis : 3es sets, sets au 7e jeu, duels ──
            const thirdSetWins = {}, sevenSets = {};
            eloStats.forEach(p => { thirdSetWins[p.id] = 0; sevenSets[p.id] = 0; });
            sorted.forEach(m => {
              const aS = m.sets.filter(s => s.a > s.b).length, bS = m.sets.filter(s => s.b > s.a).length;
              const aWin = aS > bS;
              if (m.sets.length >= 3 && !m.superTieBreak) (aWin ? tm(m.a1, m.a2) : tm(m.b1, m.b2)).forEach(id => { if (thirdSetWins[id] !== undefined) thirdSetWins[id]++; });
              const realS = m.superTieBreak ? m.sets.slice(0, -1) : m.sets;
              realS.forEach(s => {
                const hi = Math.max(s.a, s.b), lo = Math.min(s.a, s.b);
                if (hi !== 7 || (lo !== 5 && lo !== 6)) return;
                (s.a > s.b ? tm(m.a1, m.a2) : tm(m.b1, m.b2)).forEach(id => { if (sevenSets[id] !== undefined) sevenSets[id]++; });
              });
            });
            const rThird = qualified3.filter(p => thirdSetWins[p.id] > 0).sort((a, b) => thirdSetWins[b.id] - thirdSetWins[a.id]);
            const rSeven = qualified3.filter(p => sevenSets[p.id] > 0).sort((a, b) => sevenSets[b.id] - sevenSets[a.id]);

            const duelMap = {};
            sorted.forEach(m => {
              const A = tm(m.a1, m.a2)[0], B = tm(m.b1, m.b2)[0];
              if (!A || !B) return;
              const aWin = m.sets.filter(s => s.a > s.b).length > m.sets.filter(s => s.b > s.a).length;
              const [x, y] = A < B ? [A, B] : [B, A];
              const k = x + "|" + y;
              if (!duelMap[k]) duelMap[k] = { x, y, n: 0, wx: 0, wy: 0 };
              const d = duelMap[k]; d.n++;
              const winner = aWin ? A : B;
              if (winner === x) d.wx++; else d.wy++;
            });
            const qIds = new Set(qualified3.map(p => p.id));
            const duels = Object.values(duelMap).filter(d => d.n >= 2);
            const duelLabel = d => `${pName(d.x)} vs ${pName(d.y)}`;
            const duelScore = d => `${d.wx}-${d.wy}`;
            const rRivalry = [...duels].sort((a, b) => b.n - a.n || Math.abs(a.wx - a.wy) - Math.abs(b.wx - b.wy));
            const rClose = duels.filter(d => d.n >= 3).sort((a, b) => Math.abs(a.wx - a.wy) - Math.abs(b.wx - b.wy) || b.n - a.n);

            const playerRecords = [
              rGwPerSet[0] && { icon: "🎯", title: "Jeux gagnés / set", holder: rGwPerSet[0].name, value: gwPerSet(rGwPerSet[0]).toFixed(1), color: C.green,
                detail: <Top3 valueColor={C.green} entries={rGwPerSet.map(p => ({ label: `${p.name} (${p.setsPlayed} sets)`, value: gwPerSet(p).toFixed(2) }))} /> },
              rGlPerSet[0] && { icon: "🧱", title: "Moins de jeux encaissés / set", holder: rGlPerSet[0].name, value: glPerSet(rGlPerSet[0]).toFixed(1), color: C.blue,
                detail: <Top3 valueColor={C.blue} entries={rGlPerSet.map(p => ({ label: `${p.name} (${p.setsPlayed} sets)`, value: glPerSet(p).toFixed(2) }))} /> },
              rBagelsFor[0] && { icon: "🥯", title: "Roi du 6-0", holder: rBagelsFor[0].name, value: `${bagelsFor[rBagelsFor[0].id]}`, color: C.green,
                detail: <Top3 valueColor={C.green} entries={rBagelsFor.map(p => ({ label: p.name, value: `${bagelsFor[p.id]} set${bagelsFor[p.id] > 1 ? "s" : ""} blanc${bagelsFor[p.id] > 1 ? "s" : ""}` }))} /> },
              rBagelsAgainst[0] && { icon: "😵", title: "Encaisseur de 6-0", holder: rBagelsAgainst[0].name, value: `${bagelsAgainst[rBagelsAgainst[0].id]}`, color: C.red,
                detail: <Top3 valueColor={C.red} entries={rBagelsAgainst.map(p => ({ label: p.name, value: `${bagelsAgainst[p.id]} set${bagelsAgainst[p.id] > 1 ? "s" : ""} blanc${bagelsAgainst[p.id] > 1 ? "s" : ""}` }))} /> },
              rStreakW[0] && rStreakW[0].maxW >= 2 && { icon: "⚡", title: "Série de victoires", holder: rStreakW[0].name, value: `${rStreakW[0].maxW}`, color: C.green,
                detail: <Top3 valueColor={C.green} entries={rStreakW.map(s => ({ label: s.name, value: `${s.maxW} victoires${s.onW ? " (en cours)" : ""}` }))} /> },
              rStreakL[0] && rStreakL[0].maxL >= 2 && { icon: "❄️", title: "Série de défaites", holder: rStreakL[0].name, value: `${rStreakL[0].maxL}`, color: C.red,
                detail: <Top3 valueColor={C.red} entries={rStreakL.map(s => ({ label: s.name, value: `${s.maxL} défaites${s.onL ? " (en cours)" : ""}` }))} /> },
              rThird[0] && { icon: "🔥", title: "3es sets remportés", holder: rThird[0].name, value: `${thirdSetWins[rThird[0].id]}`, color: C.accent,
                detail: <Top3 valueColor={C.accent} entries={rThird.map(p => ({ label: p.name, value: `${thirdSetWins[p.id]} match${thirdSetWins[p.id] > 1 ? "s" : ""} décisif${thirdSetWins[p.id] > 1 ? "s" : ""}` }))} /> },
              rSeven[0] && { icon: "7️⃣", title: "Sets gagnés au 7e jeu", holder: rSeven[0].name, value: `${sevenSets[rSeven[0].id]}`, color: C.blue,
                detail: <Top3 valueColor={C.blue} entries={rSeven.map(p => ({ label: `${p.name} (7-5 ou 7-6)`, value: `${sevenSets[p.id]}` }))} /> },
              rRivalry[0] && { icon: "🆚", title: "Rivalité n°1", holder: duelLabel(rRivalry[0]), value: `${rRivalry[0].n} matchs (${duelScore(rRivalry[0])})`, color: C.accent,
                detail: <Top3 valueColor={C.accent} entries={rRivalry.map(d => ({ label: duelLabel(d), value: `${d.n} matchs · ${duelScore(d)}` }))} /> },
              rClose[0] && { icon: "🤝", title: "Duel le + serré", holder: duelLabel(rClose[0]), value: duelScore(rClose[0]), color: C.green,
                detail: <Top3 valueColor={C.green} entries={rClose.map(d => ({ label: `${duelLabel(d)} (${d.n} matchs)`, value: duelScore(d) }))} /> },
            ].filter(Boolean);

            // Trophy tile
            const Tile = ({ r, i }) => (
              <div onClick={() => setActiveRecord(r)}
                className="tile-press"
                style={{
                  background: `linear-gradient(160deg, ${r.color}10, ${C.card} 60%)`,
                  border: `1px solid ${r.color}33`,
                  borderRadius: 20, padding: "14px 12px", cursor: "pointer",
                  display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 6,
                  minHeight: 120, justifyContent: "center"
                }}>
                <span style={{ fontSize: 26 }}>{r.icon}</span>
                <div style={{ fontSize: 10, color: C.muted, fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase", lineHeight: 1.3 }}>{r.title}</div>
                <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 22, color: r.color, lineHeight: 1 }}>{r.value}</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: C.text, lineHeight: 1.3 }}>{r.holder}</div>
              </div>
            );

            const RecordModal = ({ record, onClose }) => {
              if (!record) return null;
              return (
                <div style={{ position: "fixed", inset: 0, background: "#000a", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "14px 10px calc(100px + env(safe-area-inset-bottom))" }}
                  onClick={onClose}>
                  <div className="slide-up" style={{ width: "100%", background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 20, maxHeight: "calc(100dvh - 150px)", overflowY: "auto" }}
                    onClick={e => e.stopPropagation()}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 24 }}>{record.icon}</span>
                        <span style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: 2, color: record.color || C.text }}>{record.title}</span>
                      </div>
                      <button onClick={onClose} style={{ background: C.border, color: C.muted, padding: "4px 10px", fontSize: 13 }}>✕</button>
                    </div>
                    <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, letterSpacing: 1, marginBottom: 10 }}>TOP 8</div>
                    {record.detail}
                  </div>
                </div>
              );
            };

            if (matches.length === 0) return (
              <p style={{ color: C.muted, fontSize: 13 }}>Pas encore de matchs enregistrés.</p>
            );

            return (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {seasonPillsAll}
                {playerRecords.length === 0 && (
                  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: 18, textAlign: "center" }}>
                    <div style={{ fontSize: 28 }}>📊</div>
                    <div style={{ fontSize: 14, fontWeight: 700, marginTop: 6 }}>Pas encore de statistiques</div>
                    <div style={{ fontSize: 12, color: C.muted, marginTop: 6, lineHeight: 1.5 }}>
                      Les statistiques comptent les joueurs qui ont disputé au moins 2 matchs.<br />
                      {qualified3.length} joueur{qualified3.length > 1 ? "s" : ""} qualifié{qualified3.length > 1 ? "s" : ""} pour l'instant.
                    </div>
                  </div>
                )}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {playerRecords.map((r, i) => <Tile key={i} r={r} i={i} />)}
                </div>

                <div style={{ fontSize: 11, color: C.muted, textAlign: "center", marginTop: 4 }}>
                  Appuie sur une tuile pour voir le top 8
                </div>

                <RecordModal record={activeRecord} onClose={() => setActiveRecord(null)} />
              </div>
            );
          })(statsMatches, statsElo)}

          {/* ── RÈGNES ── */}
          {tab === "reigns" && (() => {
            const pName = id => players.find(p => p.id === id)?.name || "?";
            const medals = ["🥇", "🥈", "🥉"];

            const Section = ({ title }) => (
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 16, letterSpacing: 3, color: C.accent, marginTop: 8 }}>{title}</div>
            );

            const Top3 = ({ entries, valueColor, limit = 8 }) => (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {entries.slice(0, limit).map((e, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, background: C.surface, border: `1px solid ${i === 0 ? C.accent + "55" : C.border}`, borderRadius: 16, padding: "10px 12px" }}>
                    <span style={{ fontSize: 20, width: 24, textAlign: "center" }}>{medals[i] || <span style={{ fontSize: 13, color: C.muted, fontWeight: 700 }}>{i + 1}</span>}</span>
                    <span style={{ flex: 1, fontSize: 13, fontWeight: i === 0 ? 700 : 500, color: C.text }}>{e.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: valueColor || C.accent }}>{e.value}</span>
                  </div>
                ))}
              </div>
            );

            const RecordCard = ({ icon, title, value, sub, color, detail }) => (
              <div onClick={() => detail && setActiveRecord({ icon, title, value, sub, color, detail })}
                style={{ background: C.card, border: `1px solid ${C.border}`,
                  borderRadius: 16, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14,
                  cursor: detail ? "pointer" : "default" }}>
                <span style={{ fontSize: 28, flexShrink: 0 }}>{icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, letterSpacing: 1, marginBottom: 2 }}>{title}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: color || C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{value}</div>
                  {sub && <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{sub}</div>}
                </div>
                {detail && <span style={{ fontSize: 16, color: C.muted, flexShrink: 0 }}>›</span>}
              </div>
            );

            const RecordModal = ({ record, onClose }) => {
              if (!record) return null;
              return (
                <div style={{ position: "fixed", inset: 0, background: "#000a", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "14px 10px calc(100px + env(safe-area-inset-bottom))" }}
                  onClick={onClose}>
                  <div className="slide-up" style={{ width: "100%", background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 20, maxHeight: "calc(100dvh - 150px)", overflowY: "auto" }}
                    onClick={e => e.stopPropagation()}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 24 }}>{record.icon}</span>
                        <span style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: 2, color: record.color || C.text }}>{record.title}</span>
                      </div>
                      <button onClick={onClose} style={{ background: C.border, color: C.muted, padding: "4px 10px", fontSize: 13 }}>✕</button>
                    </div>
                    <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, letterSpacing: 1, marginBottom: 10 }}>CLASSEMENT</div>
                    {record.detail}
                  </div>
                </div>
              );
            };

            if (!eloStats.reigns || eloStats.reigns.length === 0) return (
              <p style={{ color: C.muted, fontSize: 13 }}>Pas encore de matchs enregistrés.</p>
            );

            // ── Joueur du mois ──
            const monthlyAll = computeMonthly(players, matches);
            const monthKeys = Object.keys(monthlyAll).sort();
            const nowMonth = periodKeyOf(new Date());
            const currentRace = monthlyAll[nowMonth] || null;
            const pastMonths = monthKeys.filter(m => m < nowMonth).reverse();
            const monthLabel = m => {
              const [y, mo] = m.split("-");
              const noms = ["", "Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
              return `${noms[parseInt(mo)]} ${y}`;
            };
            const daysLeft = (() => {
              const now = new Date();
              const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
              return end.getDate() - now.getDate();
            })();
            return (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {seasonPills}

                {/* ── Sous-menu ── */}
                <div style={{ display: "flex", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 4, gap: 4 }}>
                  {[["mois", "🏆 Titres"], ["regnes", "🥇 Champion"]].map(([id, label]) => (
                    <button key={id} onClick={() => setPalmaresView(id)} style={{
                      flex: 1, padding: "9px 0", borderRadius: 7, fontSize: 12, fontWeight: 700,
                      background: palmaresView === id ? C.accent : "transparent",
                      color: palmaresView === id ? "#080E0A" : C.muted,
                    }}>{label}</button>
                  ))}
                </div>

                {palmaresView === "mois" && (() => {
                  const { monthly, years, pName: pn } = computePeriods(players, matches);
                  const noms = ["", "Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
                  const now = new Date();
                  const nowMonth = periodKeyOf(now);
                  const nowYear = seasonOfDate(now);

                  const monthLabel = m => `21 ${periodRangeLabel(m).replace(" → ", " → 21 ")}`;

                  const daysLeftMonth = Math.max(0, Math.ceil((periodEnd(nowMonth) - now) / 86400000));
                  const daysLeftYear = Math.max(0, Math.ceil((seasonEndDate - now) / 86400000));

                  // Config selon la période choisie
                  const cfg = {
                    mois: { data: monthly, currentKey: nowMonth, label: monthLabel, icon: "🏆", title: "JOUEUR DU MOIS", daysLeft: daysLeftMonth, palmLabel: "MOIS" },
                    annee: { data: years, currentKey: nowYear, label: y => `Saison ${seasonLabel(y)}`, icon: "👑", title: "JOUEUR DE LA SAISON", daysLeft: daysLeftYear, palmLabel: "SAISONS" },
                  }[titrePeriod];

                  const keys = Object.keys(cfg.data).sort();
                  const currentRace = cfg.data[cfg.currentKey] || null;
                  const pastKeys = keys.filter(k => k < cfg.currentKey).reverse();

                  // Détail d'un classement (pour le podium au tap) — mois a le détail complet, trimestre/année juste le score cumulé
                  const detailFor = key => {
                    if (titrePeriod === "mois") {
                      return monthly[key].map(r => [`${pn(r.id)} (ΔELO ${r.dElo >= 0 ? "+" : ""}${r.dElo} · ${r.wins}V/${r.played}m · ${r.pct}% jeux)`, `${r.score}`]);
                    }
                    return cfg.data[key].map(r => [`${pn(r.id)}`, `${r.score}`]);
                  };

                  return (
                    <>
                      {/* Sélecteur de période */}
                      <div style={{ display: "flex", gap: 6 }}>
                        {[["mois", "🏆 Mois"], ["annee", "👑 Saison"]].map(([id, label]) => (
                          <button key={id} onClick={() => setTitrePeriod(id)} style={{
                            flex: 1, padding: "8px 0", borderRadius: 16, fontSize: 11, fontWeight: 700,
                            border: `1px solid ${titrePeriod === id ? C.accent : C.border}`,
                            background: titrePeriod === id ? C.accent + "18" : "transparent",
                            color: titrePeriod === id ? C.accent : C.muted,
                          }}>{label}</button>
                        ))}
                      </div>

                      <div style={{ fontSize: 10, color: C.muted }}>
                        Score = ΔELO + 5×victoires + (% jeux − 50)÷2{titrePeriod !== "mois" ? " · cumul des périodes de la saison" : " · période du 21 au 21 · min. 2 matchs"} · réservé aux joueurs classés ({MIN_MATCHES}+ matchs)
                      </div>

                      {/* Course en cours */}
                      {titrePeriod === "annee" ? null : currentRace ? (
                        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 14 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5 }}>{cfg.icon} COURSE — {cfg.label(cfg.currentKey).toUpperCase()}</span>
                            <span style={{ fontSize: 10, color: C.green }}>● {cfg.daysLeft}j restant{cfg.daysLeft > 1 ? "s" : ""}</span>
                          </div>
                          <div style={{ marginTop: 6 }}>
                            {currentRace.slice(0, 5).map((r, i) => {
                              const rc = ["#CCFF00", "#9eaebd", "#c07a3a"][i] || null;
                              const detail = titrePeriod === "mois" ? monthly[cfg.currentKey].find(x => x.id === r.id) : null;
                              return (
                                <div key={r.id} style={{
                                  display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", marginBottom: 6,
                                  background: rc ? `linear-gradient(135deg, ${rc}10, ${C.surface})` : C.surface,
                                  border: `1px solid ${rc ? rc + "44" : C.border}`, borderRadius: 16
                                }}>
                                  <span style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, background: rc || "transparent", border: rc ? "none" : `1px solid ${C.border}`, color: rc ? "#080E0A" : C.muted, fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
                                  <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontSize: 12, fontWeight: 600 }}>{pn(r.id)}</div>
                                    {detail && <div style={{ fontSize: 10, color: C.muted }}>ΔELO {detail.dElo >= 0 ? "+" : ""}{detail.dElo} · {detail.wins}V/{detail.played}m · {detail.pct}% jeux</div>}
                                  </div>
                                  <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 19, color: r.score >= 0 ? C.accent : C.red }}>{r.score}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ) : (
                        <p style={{ fontSize: 12, color: C.muted }}>Pas encore de scores pour cette période.</p>
                      )}

                      {/* ── Trophées de l'année (volet Année uniquement) ── */}
                      {titrePeriod === "annee" && (() => {
                        const year = cfg.currentKey;
                        const { attaquant, defenseur, progression } = computeYearTrophies(players, matches, year);
                        const Trophy = ({ icon, title, sub, color, top3, valueFmt, empty }) => (
                          <div className="tile-press" onClick={() => top3.length > 0 && setActiveRecord({
                            icon, title: `${title} — ${year}`, color,
                            detail: <Top3 valueColor={color} entries={top3.slice(0, 5).map(e => ({ label: `${e.name} (${e.played} matchs)`, value: valueFmt(e.val) }))} />
                          })} style={{
                            background: `linear-gradient(150deg, ${color}12, ${C.card})`, border: `1px solid ${color}44`,
                            borderRadius: 20, padding: 14, cursor: top3.length > 0 ? "pointer" : "default", marginBottom: 8
                          }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                              <div style={{ width: 44, height: 44, flexShrink: 0, borderRadius: 20, background: `${color}1c`, border: `1px solid ${color}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{icon}</div>
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontSize: 10, color, fontWeight: 700, letterSpacing: 1.5 }}>{title}</div>
                                <div style={{ fontSize: 15, fontWeight: 700, marginTop: 1 }}>{top3.length > 0 ? top3[0].name : "—"}</div>
                                <div style={{ fontSize: 10, color: C.muted, marginTop: 1 }}>{sub}</div>
                              </div>
                              {top3.length > 0 && (
                                <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 22, color, flexShrink: 0 }}>{valueFmt(top3[0].val)}</div>
                              )}
                            </div>
                            {top3.length === 0 && <div style={{ fontSize: 10, color: C.muted, marginTop: 6 }}>{empty}</div>}
                          </div>
                        );
                        return (
                          <>
                            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: 2, color: C.accent, marginTop: 6 }}>🏆 TROPHÉES {seasonLabel(year)}</div>
                            <div style={{ fontSize: 10, color: C.muted, marginBottom: 4 }}>Remis à zéro chaque saison · appuie pour le top 5</div>
                            <Trophy icon="🚀" title="ATTAQUANT DE LA SAISON" sub="Jeux gagnés par set · min. 5 matchs" color={C.red}
                              top3={attaquant} valueFmt={v => v.toFixed(1)} empty="Aucun joueur à 5 matchs cette saison." />
                            <Trophy icon="🧱" title="DÉFENSEUR DE LA SAISON" sub="Jeux encaissés par set · min. 5 matchs" color={C.blue}
                              top3={defenseur} valueFmt={v => v.toFixed(1)} empty="Aucun joueur à 5 matchs cette saison." />
                            <Trophy icon="📈" title="PROGRESSION DE LA SAISON" sub={`Gain d'ELO depuis le départ · min. ${MIN_MATCHES} matchs`} color={C.green}
                              top3={progression} valueFmt={v => `${v >= 0 ? "+" : ""}${v}`} empty="Pas encore assez de matchs." />

                            {/* Palmarès des trophées des années passées (top 3 archivé) */}
                            {(() => {
                              const allYears = [...new Set(matches.map(m => seasonOfDate(m.date)))].filter(y => y < year).sort().reverse();
                              if (allYears.length === 0) return null;
                              const line = (yr, icon, title, color, top3, valueFmt) => top3.length > 0 ? (
                                <div className="tile-press" onClick={() => setActiveRecord({
                                  icon, title: `${title} — ${yr}`, color,
                                  detail: <Top3 valueColor={color} entries={top3.slice(0, 3).map(e => ({ label: `${e.name} (${e.played} matchs)`, value: valueFmt(e.val) }))} />
                                })} style={{ display: "flex", alignItems: "center", gap: 10, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "8px 12px", cursor: "pointer", marginBottom: 5 }}>
                                  <span style={{ fontSize: 15 }}>{icon}</span>
                                  <span style={{ fontSize: 11, color: C.muted, fontWeight: 700, width: 78, flexShrink: 0 }}>{title.split(" ")[0]}</span>
                                  <span style={{ flex: 1, fontSize: 12, fontWeight: 700, color }}>{top3[0].name}</span>
                                  <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 13, color }}>{valueFmt(top3[0].val)}</span>
                                  <span style={{ fontSize: 13, color: C.muted }}>›</span>
                                </div>
                              ) : null;
                              return (
                                <>
                                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: C.muted, marginTop: 10 }}>PALMARÈS DES TROPHÉES</div>
                                  {allYears.map(yr => {
                                    const t = computeYearTrophies(players, matches, yr);
                                    return (
                                      <div key={yr} style={{ marginTop: 6 }}>
                                        <div style={{ fontSize: 12, fontWeight: 700, color: C.accent, marginBottom: 4 }}>Saison {seasonLabel(yr)}</div>
                                        {line(yr, "🚀", "ATTAQUANT", C.red, t.attaquant, v => v.toFixed(1))}
                                        {line(yr, "🧱", "DÉFENSEUR", C.blue, t.defenseur, v => v.toFixed(1))}
                                        {line(yr, "📈", "PROGRESSION", C.green, t.progression, v => `${v >= 0 ? "+" : ""}${v}`)}
                                      </div>
                                    );
                                  })}
                                </>
                              );
                            })()}
                          </>
                        );
                      })()}

                      {/* Palmarès de la période */}
                      {pastKeys.length > 0 && (
                        <>
                          {(() => {
                            const counts = {};
                            pastKeys.forEach(k => { const w = cfg.data[k][0].id; counts[w] = (counts[w] || 0) + 1; });
                            const board = Object.entries(counts).sort(([, a], [, b]) => b - a);
                            return board.length > 0 ? (
                              <div style={{ background: `linear-gradient(135deg, ${C.accent}0C, ${C.card})`, border: `1px solid ${C.accent}33`, borderRadius: 16, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                                <span style={{ fontSize: 10, color: C.muted, fontWeight: 700, letterSpacing: 1 }}>TABLEAU DES TITRES</span>
                                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                                  {board.map(([id, n], i) => (
                                    <span key={id} style={{ fontSize: 12, fontWeight: 700, color: i === 0 ? C.accent : C.textSub }}>
                                      {cfg.icon} {pn(id)} <span style={{ fontFamily: "'Rajdhani', sans-serif" }}>×{n}</span>
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ) : null;
                          })()}

                          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: C.muted, marginTop: 4 }}>PALMARÈS · {cfg.palmLabel}</div>
                          {pastKeys.map(key => {
                            const winner = cfg.data[key][0];
                            return (
                              <div key={key} className="tile-press"
                                onClick={() => setActiveRecord({ icon: cfg.icon, title: `${cfg.title} — ${cfg.label(key).toUpperCase()}`, color: C.accent, detail: <Top3 valueColor={C.accent} entries={detailFor(key).slice(0, 3).map(([label, value]) => ({ label, value }))} /> })}
                                style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer", background: `linear-gradient(135deg, ${C.accent}0A, ${C.card})`, border: `1px solid ${C.accent}30`, borderRadius: 16, padding: "11px 14px" }}>
                                <span style={{ fontSize: 18 }}>{cfg.icon}</span>
                                <div style={{ flex: 1 }}>
                                  <div style={{ fontSize: 10, color: C.muted, fontWeight: 700, letterSpacing: 1 }}>{cfg.label(key).toUpperCase()}</div>
                                  <div style={{ fontSize: 13, fontWeight: 700, color: C.accent }}>{pn(winner.id)}</div>
                                </div>
                                <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 16, color: C.accent }}>{winner.score}</span>
                                <span style={{ fontSize: 14, color: C.muted }}>›</span>
                              </div>
                            );
                          })}
                          <div style={{ fontSize: 10, color: C.muted, textAlign: "center" }}>Appuie pour voir le podium complet</div>
                        </>
                      )}
                    </>
                  );
                })()}

                {palmaresView === "regnes" && (() => {
                  const nowYear = seasonOfDate(new Date());
                  const snaps = eloStats.snapshots || [];
                  const order = [...matches].map((mm, i) => ({ mm, i })).sort((a, b) => new Date(a.mm.date) - new Date(b.mm.date) || a.i - b.i);
                  const champBySeason = {};
                  order.forEach(({ mm }, idx) => {
                    const s = seasonOfDate(mm.date);
                    const snap = snaps[idx];
                    if (!snap) return;
                    const t = players.map(p => ({ id: p.id, name: p.name, elo: snap[p.id] ?? startOf(p) })).sort((a, b) => b.elo - a.elo)[0];
                    if (t) champBySeason[s] = t;
                  });
                  const ranked = [...eloStats].sort((a, b) => b.elo - a.elo);
                  const leader = ranked[0];
                  const past = Object.keys(champBySeason).filter(s => s < nowYear).sort().reverse();
                  const now = new Date();
                  const daysLeftS = Math.max(0, Math.ceil((seasonEndDate - now) / 86400000));
                  const probs = simulateTitle(ranked, now, seasonEndDate) || {};
                  const contenders = ranked.filter((s, i) => i === 0 || leader.elo - s.elo <= 100);
                  const shown = contenders.slice(0, 8);
                  const hidden = contenders.length - shown.length;
                  const shownSum = shown.reduce((s, x) => s + (probs[x.id] || 0), 0);
                  const others = Math.max(0, 1 - shownSum);
                  const pctOf = p => p > 0 && p < 0.01 ? "<1%" : `${Math.round(p * 100)}%`;
                  const colors = ["#CCFF00", "#52D17C", "#7FB7FF", "#ff9f6b", "#c79bff", "#ff8fb1", "#7fe3d6", "#e6c36a"];
                  const gap2 = ranked[1] ? leader.elo - ranked[1].elo : 0;
                  const tile = (big, label) => (
                    <div style={{ flex: 1, background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "10px 4px", textAlign: "center" }}>
                      <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 24, color: C.accent, lineHeight: 1.1 }}>{big}</div>
                      <div style={{ fontSize: 9, color: C.muted, marginTop: 3, lineHeight: 1.3 }}>{label}</div>
                    </div>
                  );
                  return (
                    <>
                      <div style={{ background: `linear-gradient(135deg, ${C.accent}18, ${C.card})`, border: `1px solid ${C.accent}66`, borderRadius: 20, padding: 14 }}>
                        <div style={{ fontSize: 10, color: C.accent, fontWeight: 700, letterSpacing: 1.5, marginBottom: 8 }}>🏆 CHAMPIONNAT {seasonLabel(nowYear)}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ fontSize: 30 }}>👑</span>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 21, letterSpacing: 1.5, color: C.accent, lineHeight: 1.05 }}>{leader ? pName(leader.id).toUpperCase() : "—"}</div>
                            <div style={{ fontSize: 10, color: C.muted, marginTop: 3 }}>Champion provisoire · fin de saison le {seasonEndDate.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</div>
                          </div>
                          <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 26, color: C.accent }}>{leader?.elo}</span>
                        </div>
                      </div>

                      <div style={{ display: "flex", gap: 8 }}>
                        {tile(gap2 > 0 ? `+${gap2}` : "0", "points d'avance sur le 2e")}
                        {tile(daysLeftS, `jour${daysLeftS > 1 ? "s" : ""} restant${daysLeftS > 1 ? "s" : ""}`)}
                        {tile(contenders.length - 1, "joueurs à moins de 100 pts du leader")}
                      </div>

                      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: 14 }}>
                        <div style={{ fontSize: 10, color: C.accent, fontWeight: 700, letterSpacing: 1.5 }}>🎯 COURSE AU TITRE</div>
                        <div style={{ fontSize: 10, color: C.muted, margin: "2px 0 12px" }}>Chances de finir 1er · simulation de la fin de saison</div>
                        {shown.map((s, k) => {
                          const p = probs[s.id] || 0;
                          const form = recentForm(matches, s.id);
                          const rk = players.find(pl => pl.id === s.id)?.tennisRank;
                          return (
                            <div key={s.id} style={{ marginBottom: 12 }}>
                              <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                                <span style={{ flex: 1, minWidth: 0, fontSize: 13, fontWeight: 700 }}>{k + 1}. {pName(s.id)}{rk && <span style={{ marginLeft: 5, fontSize: 9, fontWeight: 700, color: C.muted, border: `1px solid ${C.border}`, borderRadius: 4, padding: "0 3px" }}>{rk}</span>}</span>
                                <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 18, color: colors[k % colors.length], minWidth: 40, textAlign: "right" }}>{pctOf(p)}</span>
                              </div>
                              <div style={{ height: 5, borderRadius: 3, background: C.surface, margin: "4px 0", overflow: "hidden" }}>
                                <div style={{ width: `${Math.min(100, Math.round(p * 100))}%`, height: "100%", background: colors[k % colors.length], borderRadius: 3 }} />
                              </div>
                              <div style={{ display: "flex", alignItems: "center", fontSize: 10, color: C.muted, gap: 10 }}>
                                <span><b style={{ color: C.text }}>{s.elo}</b> pts</span>
                                <span>écart <b style={{ color: k === 0 ? C.text : C.red }}>{k === 0 ? "—" : `−${leader.elo - s.elo}`}</b></span>
                                <span>{s.played} match{s.played > 1 ? "s" : ""}</span>
                                {form.length >= 2 && (
                                  <span style={{ marginLeft: "auto", display: "flex", gap: 2 }}>
                                    {form.map((w, i) => <span key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: w ? C.green : C.red, display: "inline-block" }} />)}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                        {(hidden > 0 || others >= 0.01) && (
                          <div style={{ fontSize: 11, color: C.muted, borderTop: `1px solid ${C.border}`, paddingTop: 8 }}>
                            Autres joueurs{hidden > 0 ? ` (+${hidden} à moins de 100 pts)` : ""} : {pctOf(others)}
                          </div>
                        )}
                        <div style={{ fontSize: 10, color: C.muted, marginTop: 8, lineHeight: 1.5 }}>
                          Estimation : on joue la fin de saison 3 000 fois en tenant compte de l'ELO, du rythme de jeu de chacun et de l'incertitude sur les joueurs qui ont peu joué. Elle bouge après chaque match.
                        </div>
                      </div>

                      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: C.muted, marginTop: 4 }}>CHAMPIONS DES SAISONS PASSÉES</div>
                      {past.length === 0 ? (
                        <div style={{ fontSize: 12, color: C.muted, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "10px 12px" }}>Aucune saison terminée pour l'instant. Le premier champion sera couronné à la fin de la saison {seasonLabel(nowYear)}.</div>
                      ) : past.map(s => (
                        <div key={s} style={{ display: "flex", alignItems: "center", gap: 12, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "9px 12px" }}>
                          <span style={{ fontSize: 16 }}>👑</span>
                          <span style={{ fontSize: 11, color: C.muted, fontWeight: 700, width: 64, flexShrink: 0 }}>{seasonLabel(s)}</span>
                          <span style={{ flex: 1, fontSize: 13, fontWeight: 700, color: C.accent }}>{champBySeason[s].name}</span>
                          <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 15 }}>{champBySeason[s].elo}</span>
                        </div>
                      ))}
                    </>
                  );
                })()}

                {palmaresView === "regnes" && (<>


                {(() => {
                  const reigns = eloStats.reigns;
                  const current = reigns[reigns.length - 1];
                  // Aggregate per player
                  const agg = {};
                  reigns.forEach(r => {
                    if (!agg[r.id]) agg[r.id] = { total: 0, count: 0, longest: 0 };
                    agg[r.id].total += r.length;
                    agg[r.id].count++;
                    agg[r.id].longest = Math.max(agg[r.id].longest, r.length);
                  });
                  const aggList = Object.entries(agg)
                    .map(([id, a]) => ({ id, name: pName(id), ...a }))
                    .sort((a, b) => b.total - a.total);
                  const longestReign = reigns.reduce((best, r) => r.length > best.length ? r : best);

                  return (
                    <>

                      {/* Historique daté du n°1 */}
                      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 14 }}>
                        <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, letterSpacing: 1, marginBottom: 10 }}>HISTORIQUE DU N°1</div>
                        {(() => {
                          const fd = d => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
                          const list = reigns.map((r, i) => ({ ...r, end: reigns[i + 1]?.date, live: i === reigns.length - 1 })).reverse();
                          return list.map((r, i) => {
                            const rk = players.find(p => p.id === r.id)?.tennisRank;
                            const when = r.live ? `depuis le ${fd(r.date)}` : (fd(r.date) === fd(r.end) ? `le ${fd(r.date)}` : `du ${fd(r.date)} au ${fd(r.end)}`);
                            return (
                              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderTop: i === 0 ? "none" : `1px solid ${C.border}` }}>
                                <span style={{ fontSize: 15 }}>{r.live ? "👑" : "▫️"}</span>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                  <span style={{ fontSize: 13, fontWeight: 700, color: r.live ? C.accent : C.text }}>{pName(r.id)}</span>
                                  {rk && <span style={{ marginLeft: 6, fontSize: 9, fontWeight: 700, color: C.muted, border: `1px solid ${C.border}`, borderRadius: 3, padding: "0 3px" }}>{rk}</span>}
                                </div>
                                <span style={{ fontSize: 11, color: r.live ? C.green : C.muted, fontWeight: 600, textAlign: "right" }}>{when}</span>
                              </div>
                            );
                          });
                        })()}
                      </div>

                    </>
                  );
                })()}
                </>)}

                <RecordModal record={activeRecord} onClose={() => setActiveRecord(null)} />
              </div>
            );
          })()}

          {/* ── NOUVEAU MATCH ── */}
          {tab === "match" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 3 }}>
                {[["score", "Saisir un score"], ["defi", "⚔️ Défier"]].map(([k, l]) => (
                  <button key={k} onClick={() => setMatchMode(k)} style={{ flex: 1, padding: "9px", fontSize: 12, fontWeight: 700, borderRadius: 11,
                    background: (matchMode === k || (k === "defi" && matchMode === "tous")) ? C.accent : "transparent", color: (matchMode === k || (k === "defi" && matchMode === "tous")) ? "#09090B" : C.muted }}>{l}</button>
                ))}
              </div>
              {matchMode === "defi" && defiView}
              {matchMode === "tous" && tousView}
              {matchMode === "score" && (<>
              {players.length < 2 && (
                <div style={{ background: C.accent + "15", border: `1px solid ${C.accent}44`, borderRadius: 16, padding: 12, fontSize: 13, color: C.accent }}>
                  Il faut au moins 2 joueurs. Ajoute-les dans "Joueurs".
                </div>
              )}

              {matchForm.a1 && matchForm.b1 && (soloMode || (matchForm.a2 && matchForm.b2)) && (() => {
                const get = id => eloStats.find(p => p.id === id);
                const soloF = soloMode;
                const ta = tm(matchForm.a1, matchForm.a2).map(get), tb = tm(matchForm.b1, matchForm.b2).map(get);
                if (ta.some(x => !x) || tb.some(x => !x)) return null;
                const avgA = Math.round(ta.reduce((s, x) => s + x.elo, 0) / ta.length);
                const avgB = Math.round(tb.reduce((s, x) => s + x.elo, 0) / tb.length);
                const expA = eloExpected(avgA, avgB);
                const aSetsF = matchForm.sets.filter(s => parseInt(s.a) > parseInt(s.b)).length;
                const bSetsF = matchForm.sets.filter(s => parseInt(s.b) > parseInt(s.a)).length;
                const totalF = aSetsF + bSetsF;
                const kBase = kFor({ sport }, 0);
                const winA = Math.round(kBase * (1 - expA)), lossA = Math.round(kBase * 1.0 * expA);
                const winB = Math.round(kBase * expA), lossB = Math.round(kBase * 1.0 * (1 - expA));
                const lossA21 = Math.round(kBase * 0.85 * expA), lossB21 = Math.round(kBase * 0.85 * (1 - expA));
                const pA = Math.round(expA * 100);
                const rk = id => players.find(p => p.id === id)?.tennisRank;
                const Line = ({ ids, avg, win, loss, loss21, pct }) => (
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6, gap: 8 }}>
                    <span style={{ minWidth: 0 }}>
                      <b style={{ color: C.text }}>{ids.map(pName).join(" / ")}</b>{rk(ids[0]) && <span style={{ marginLeft: 6, fontSize: 9, fontWeight: 700, color: C.muted, border: `1px solid ${C.border}`, borderRadius: 3, padding: "0 3px" }}>{rk(ids[0])}</span>}
                      <span style={{ color: C.muted }}> · {avg}</span>
                    </span>
                    <span style={{ flexShrink: 0, textAlign: "right" }}>
                      <b style={{ color: C.accent, fontSize: 14 }}>{pct}%</b>
                      <span style={{ color: C.green }}> +{win}</span><span style={{ color: C.muted }}> / </span><span style={{ color: C.red }}>−{loss}</span><span style={{ color: C.muted, fontSize: 10 }}> (−{loss21} si 2-1)</span>
                    </span>
                  </div>
                );
                return (
                  <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 12, fontSize: 12 }}>
                    <div style={{ color: C.muted, fontWeight: 600, letterSpacing: 1, fontSize: 11 }}>PRÉVISION · chance de victoire et ELO en jeu</div>
                    <Line ids={tm(matchForm.a1, matchForm.a2)} avg={avgA} win={winA} loss={lossA} loss21={lossA21} pct={pA} />
                    <Line ids={tm(matchForm.b1, matchForm.b2)} avg={avgB} win={winB} loss={lossB} loss21={lossB21} pct={100 - pA} />
                  </div>
                );
              })()}

              {sport !== "tennis" && <div style={{ display: "flex", gap: 6 }}>
                {[["double", "👥 2 vs 2"], ["solo", "🧍 1 vs 1"]].map(([id, label]) => (
                  <button key={id} onClick={() => setMatchForm(f => ({ ...f, mode: id, ...(id === "solo" ? { a2: "", b2: "" } : {}) }))} style={{
                    flex: 1, padding: "9px 0", borderRadius: 16, fontSize: 12, fontWeight: 700,
                    border: `1px solid ${matchForm.mode === id ? C.accent : C.border}`,
                    background: matchForm.mode === id ? C.accent + "18" : "transparent",
                    color: matchForm.mode === id ? C.accent : C.muted,
                  }}>{label}</button>
                ))}
              </div>}
              {soloMode && sport !== "tennis" && (
                <div style={{ fontSize: 11, color: C.muted, textAlign: "center" }}>Un match en simple compte pour le classement avec un poids ×1,25.</div>
              )}

              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: C.accent, marginBottom: 10 }}>{soloMode ? "JOUEUR A" : "ÉQUIPE A"}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {(soloMode ? ["a1"] : ["a1", "a2"]).map(field => (
                    <select key={field} value={matchForm[field]} onChange={e => setMatchForm(f => ({ ...f, [field]: e.target.value }))}>
                      <option value="">— Joueur —</option>
                      {[...players].sort((a, b) => a.name.localeCompare(b.name)).map(p => (
                        <option key={p.id} value={p.id} disabled={tm(matchForm.a1, matchForm.a2, matchForm.b1, matchForm.b2).filter(x => x !== matchForm[field]).includes(p.id)}>
                          {p.name}{p.tennisRank ? ` · ${p.tennisRank}` : ""} ({eloStats.find(s => s.id === p.id)?.elo ?? ELO_START})
                        </option>
                      ))}
                    </select>
                  ))}
                </div>
              </div>

              <div style={{ textAlign: "center", fontFamily: "'Bebas Neue'", fontSize: 22, letterSpacing: 4, color: C.muted }}>VS</div>

              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: C.green, marginBottom: 10 }}>{soloMode ? "JOUEUR B" : "ÉQUIPE B"}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {(soloMode ? ["b1"] : ["b1", "b2"]).map(field => (
                    <select key={field} value={matchForm[field]} onChange={e => setMatchForm(f => ({ ...f, [field]: e.target.value }))}>
                      <option value="">— Joueur —</option>
                      {[...players].sort((a, b) => a.name.localeCompare(b.name)).map(p => (
                        <option key={p.id} value={p.id} disabled={tm(matchForm.a1, matchForm.a2, matchForm.b1, matchForm.b2).filter(x => x !== matchForm[field]).includes(p.id)}>
                          {p.name}{p.tennisRank ? ` · ${p.tennisRank}` : ""} ({eloStats.find(s => s.id === p.id)?.elo ?? ELO_START})
                        </option>
                      ))}
                    </select>
                  ))}
                </div>
              </div>

              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: C.muted }}>SETS</div>
                  {matchForm.sets.length === 1 && <span style={{ fontSize: 10, color: C.accent, background: C.accent + "18", border: `1px solid ${C.accent}44`, borderRadius: 4, padding: "2px 6px", fontWeight: 600 }}>FORMAT 1 SET · ×0.70</span>}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {matchForm.sets.map((s, i) => {
                    const isStb = matchForm.superTieBreak && i === 2;
                    return (
                      <div key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span style={{ fontSize: 11, color: isStb ? C.accent : C.muted, width: 40, fontWeight: isStb ? 700 : 400 }}>{isStb ? "Super TB" : `Set ${i + 1}`}</span>
                        <input type="number" min="0" max={isStb ? 30 : 7} placeholder={isStb ? "10" : "A"} value={s.a} onChange={e => setSet(i, "a", e.target.value)} style={{ width: 60, textAlign: "center" }} />
                        <span style={{ color: C.muted }}>–</span>
                        <input type="number" min="0" max={isStb ? 30 : 7} placeholder={isStb ? "7" : "B"} value={s.b} onChange={e => setSet(i, "b", e.target.value)} style={{ width: 60, textAlign: "center" }} />
                        {!matchForm.superTieBreak && matchForm.sets.length > 1 && (
                          <button onClick={() => removeSet(i)} style={{ background: C.red + "22", color: C.red, padding: "4px 8px", fontSize: 12 }}>✕</button>
                        )}
                      </div>
                    );
                  })}
                  {!matchForm.superTieBreak && matchForm.sets.length < 3 && (
                    <button onClick={addSet} style={{ background: "transparent", border: `1px dashed ${C.border}`, color: C.muted, padding: "6px", fontSize: 12 }}>+ Set</button>
                  )}
                  <div onClick={toggleStb} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", background: matchForm.superTieBreak ? C.accent + "18" : C.surface, border: `1px solid ${matchForm.superTieBreak ? C.accent : C.border}`, borderRadius: 12, padding: "10px 12px" }}>
                    <span style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${matchForm.superTieBreak ? C.accent : C.muted}`, background: matchForm.superTieBreak ? C.accent : "transparent", color: "#09090B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, flexShrink: 0 }}>{matchForm.superTieBreak ? "✓" : ""}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: matchForm.superTieBreak ? C.accent : C.text }}>Super tie-break (1 set partout, puis jeu décisif en 10 points)</span>
                  </div>
                  <div style={{ fontSize: 10, color: C.muted }}>Un 3e set classique se saisit comme un set normal. Le super tie-break donne une victoire normale (défaite comme un 2-1), mais il ne compte ni comme un set gagné, ni dans le % de jeux, ni dans les sets au 7e jeu.</div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 12, color: C.muted, flexShrink: 0 }}>📅 Date du match</span>
                <input type="date" value={matchForm.date} max={todayStr()} onChange={e => setMatchForm(f => ({ ...f, date: e.target.value }))} />
              </div>
              <input placeholder="Note (optionnel)" value={matchForm.note} onChange={e => setMatchForm(f => ({ ...f, note: e.target.value }))} />

              <button onClick={submitMatch}
                style={{ background: C.accent, color: "#080E0A", padding: "14px", fontSize: 15, fontWeight: 700, letterSpacing: 1, borderRadius: 16 }}>
                {isAdmin ? "ENREGISTRER LE MATCH" : "ENVOYER LE SCORE"}
              </button>
              </>)}
            </div>
          )}

          {/* ── HISTORIQUE ── */}
          {tab === "history" && (() => {
            // Gain / perte d'ELO par match
            const sortedAll = [...matches].map((m, i) => ({ id: m.id, i, date: m.date })).sort((a, b) => new Date(a.date) - new Date(b.date) || a.i - b.i);
            const snaps = eloStats.snapshots || [];
            const deltaOf = {};
            sortedAll.forEach((x, idx) => {
              const cur = snaps[idx], prev = idx > 0 ? snaps[idx - 1] : null;
              deltaOf[x.id] = id => {
                if (!cur) return null;
                const before = prev ? (prev[id] ?? startOf(players.find(p => p.id === id))) : startOf(players.find(p => p.id === id));
                return (cur[id] ?? before) - before;
              };
            });
            const rankOf = id => players.find(p => p.id === id)?.tennisRank;
            const Rk = ({ id }) => rankOf(id) ? <span style={{ marginLeft: 5, fontSize: 9, fontWeight: 700, color: C.muted, border: `1px solid ${C.border}`, borderRadius: 3, padding: "0 3px" }}>{rankOf(id)}</span> : null;
            const Dl = ({ mid, id }) => { const d = deltaOf[mid]?.(id); return d == null ? null : <div style={{ fontSize: 11, fontWeight: 700, color: d > 0 ? C.green : d < 0 ? C.red : C.muted, marginTop: 2 }}>{d > 0 ? "+" : ""}{d} ELO</div>; };
            const shown = [...matches].filter(m => !histFilter || tm(m.a1, m.a2, m.b1, m.b2).includes(histFilter))
              .sort((a, b) => new Date(b.date) - new Date(a.date));
            const dayKey = m => { const d = new Date(m.date); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
            const dayLabel = k => { const [y, mo, d] = k.split("-").map(Number); const t = new Date(y, mo - 1, d).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); return t.charAt(0).toUpperCase() + t.slice(1); };
            const groups = [];
            shown.forEach(m => { const k = dayKey(m); const g = groups[groups.length - 1]; if (g && g.k === k) g.items.push(m); else groups.push({ k, items: [m] }); });
            return (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <h2 style={{ fontFamily: "'Bebas Neue'", fontSize: 20, letterSpacing: 2, color: C.accent, marginBottom: 4 }}>
                HISTORIQUE · {shown.length}{histFilter ? ` / ${matches.length}` : ""} matchs
              </h2>
              {pending.length > 0 && (
                <div style={{ background: `${C.accent}0D`, border: `1px solid ${C.accent}55`, borderRadius: 20, padding: 12 }}>
                  <div style={{ fontSize: 10, color: C.accent, fontWeight: 700, letterSpacing: 1.5, marginBottom: 8 }}>⏳ EN ATTENTE DE VALIDATION · {pending.length}</div>
                  {pending.map(row => {
                    const m = row.payload || {};
                    const nm = id => players.find(p => p.id === id)?.name || "?";
                    const A = [m.a1, m.a2].filter(Boolean).map(nm).join(" & "), B = [m.b1, m.b2].filter(Boolean).map(nm).join(" & ");
                    const sc = (m.sets || []).map(s => `${s.a}-${s.b}`).join("  ");
                    return (
                      <div key={row.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: "10px 12px", marginBottom: 8 }}>
                        <div style={{ fontSize: 13, fontWeight: 700 }}>{A} <span style={{ color: C.muted, fontWeight: 400 }}>vs</span> {B}</div>
                        <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 18, color: C.accent }}>{sc}</div>
                        <div style={{ fontSize: 10, color: C.muted }}>Saisi le {new Date(row.created_at).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}{m.note ? ` · ${m.note}` : ""}</div>
                        {isAdmin ? (
                          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                            <button onClick={() => validatePending(row)} style={{ flex: 1, padding: "9px 0", borderRadius: 14, background: C.green, color: "#000", fontWeight: 800, fontSize: 12 }}>✅ Valider</button>
                            <button onClick={() => refusePending(row)} style={{ flex: 1, padding: "9px 0", borderRadius: 14, background: "transparent", border: `1px solid ${C.red}`, color: C.red, fontWeight: 800, fontSize: 12 }}>❌ Refuser</button>
                          </div>
                        ) : (
                          <div style={{ fontSize: 10, color: C.muted, marginTop: 4 }}>Pas encore compté dans le classement.</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
              <select value={histFilter} onChange={e => setHistFilter(e.target.value)}>
                <option value="">Tous les joueurs</option>
                {[...players].sort((a, b) => a.name.localeCompare(b.name)).map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              {shown.length === 0 && <p style={{ color: C.muted, fontSize: 13 }}>Aucun match enregistré.</p>}
              {groups.map(g => (
                <div key={g.k} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: C.muted, marginTop: 6 }}>{dayLabel(g.k).toUpperCase()} · {g.items.length} match{g.items.length > 1 ? "s" : ""}</div>
                  {g.items.map(m => {
                    const aSets = m.sets.filter(s => s.a > s.b).length;
                    const bSets = m.sets.filter(s => s.b > s.a).length;
                    const aWin = aSets > bSets;
                    const idA = tm(m.a1, m.a2)[0], idB = tm(m.b1, m.b2)[0];
                    const editing = editMatchId === m.id && editForm;
                    return (
                      <div key={m.id} style={{ background: C.card, border: `1px solid ${editing ? C.accent : C.border}`, borderRadius: 16, padding: 14 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                            <span style={{ fontSize: 11, color: C.muted }}>{new Date(m.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })}</span>
                            {m.superTieBreak && <span style={{ fontSize: 10, fontWeight: 700, color: C.accent, background: C.accent + "18", border: `1px solid ${C.accent}44`, borderRadius: 4, padding: "1px 6px" }}>STB</span>}
                          </div>
                          {isAdmin && !editing && (
                            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                              {editDateId === m.id ? (
                                <input type="date" defaultValue={dayKey(m)}
                                  onChange={e => { updateMatchDate(m.id, e.target.value); setEditDateId(null); }}
                                  onBlur={() => setEditDateId(null)} autoFocus
                                  style={{ fontSize: 11, padding: "2px 4px" }} />
                              ) : (
                                <>
                                  <button onClick={() => startEdit(m)} style={{ background: "transparent", color: C.muted, fontSize: 12, padding: "2px 6px" }}>✏️</button>
                                  <button onClick={() => setEditDateId(m.id)} style={{ background: "transparent", color: C.muted, fontSize: 13, padding: "2px 6px" }}>📅</button>
                                </>
                              )}
                              <button onClick={() => deleteMatch(m.id)} style={{ background: "transparent", color: C.muted, fontSize: 11, padding: "2px 6px" }}>✕</button>
                            </div>
                          )}
                        </div>
                        {editing ? (
                          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            {[["a1", "Joueur A"], ["b1", "Joueur B"]].map(([field, lbl]) => (
                              <select key={field} value={editForm[field]} onChange={e => setEditForm(f => ({ ...f, [field]: e.target.value }))}>
                                <option value="">{lbl}</option>
                                {players.map(p => <option key={p.id} value={p.id} disabled={p.id === editForm[field === "a1" ? "b1" : "a1"]}>{p.name}</option>)}
                              </select>
                            ))}
                            {editForm.sets.map((s, i) => (
                              <div key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                <span style={{ fontSize: 11, color: editForm.superTieBreak && i === 2 ? C.accent : C.muted, width: 46 }}>{editForm.superTieBreak && i === 2 ? "Super TB" : `Set ${i + 1}`}</span>
                                <input type="number" inputMode="numeric" value={s.a} onChange={e => setEditForm(f => ({ ...f, sets: f.sets.map((x, k) => k === i ? { ...x, a: e.target.value } : x) }))} />
                                <span style={{ color: C.muted }}>–</span>
                                <input type="number" inputMode="numeric" value={s.b} onChange={e => setEditForm(f => ({ ...f, sets: f.sets.map((x, k) => k === i ? { ...x, b: e.target.value } : x) }))} />
                              </div>
                            ))}
                            <div onClick={toggleStbEdit} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 12, color: editForm.superTieBreak ? C.accent : C.muted }}>
                              <span style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${editForm.superTieBreak ? C.accent : C.muted}`, background: editForm.superTieBreak ? C.accent : "transparent", color: "#09090B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800 }}>{editForm.superTieBreak ? "✓" : ""}</span>
                              Super tie-break (3e set en 10 points)
                            </div>
                            <input placeholder="Note (optionnel)" value={editForm.note} onChange={e => setEditForm(f => ({ ...f, note: e.target.value }))} />
                            <div style={{ display: "flex", gap: 8 }}>
                              <button onClick={saveEdit} style={{ flex: 1, background: C.accent, color: "#080E0A", fontWeight: 700, padding: "10px" }}>Enregistrer</button>
                              <button onClick={() => { setEditMatchId(null); setEditForm(null); }} style={{ flex: 1, background: C.border, color: C.muted, padding: "10px" }}>Annuler</button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              <div style={{ flex: 1, textAlign: "right" }}>
                                <div>
                                  <span style={{ fontSize: 13, fontWeight: 600, color: aWin ? C.green : C.text }}>{tm(m.a1, m.a2).map(pName).join(" / ")}</span>
                                  <Rk id={idA} />
                                </div>
                                <Dl mid={m.id} id={idA} />
                              </div>
                              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 80 }}>
                                <SetScore sets={m.sets} />
                                <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, color: C.accent, letterSpacing: 1 }}>{aSets} — {bSets}</span>
                              </div>
                              <div style={{ flex: 1 }}>
                                <div>
                                  <span style={{ fontSize: 13, fontWeight: 600, color: !aWin ? C.green : C.text }}>{tm(m.b1, m.b2).map(pName).join(" / ")}</span>
                                  <Rk id={idB} />
                                </div>
                                <Dl mid={m.id} id={idB} />
                              </div>
                            </div>
                            {m.note && <div style={{ marginTop: 8, fontSize: 12, color: C.muted, fontStyle: "italic" }}>{m.note}</div>}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            );
          })()}

          {/* ── JOUEURS ── */}
          {tab === "players" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <h2 style={{ fontFamily: "'Bebas Neue'", fontSize: 20, letterSpacing: 2, color: C.accent }}>GÉRER LES JOUEURS</h2>

              {isAdmin && sport === "tennis" && !allPlayers.some(p => p.tennisRank) && (
                <button onClick={importTennis} style={{ background: C.accent, color: "#080E0A", padding: "12px 16px", fontWeight: 700 }}>
                  📥 Importer les {TENNIS_IMPORT.length} joueurs de tennis
                </button>
              )}
              {isAdmin && (
                <div style={{ display: "flex", gap: 8 }}>
                  <input placeholder="Nom du joueur" value={newPlayer} onChange={e => setNewPlayer(e.target.value)} onKeyDown={e => e.key === "Enter" && addPlayer()} />
                  {sport === "tennis" && (
                    <select value={newRank} onChange={e => setNewRank(e.target.value)} style={{ background: C.surface, color: C.text, border: `1px solid ${C.border}`, borderRadius: 16, padding: "0 6px" }}>
                      {TENNIS_RANKS.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  )}
                  <button onClick={addPlayer} style={{ background: C.accent, color: "#080E0A", padding: "8px 16px", whiteSpace: "nowrap" }}>Ajouter</button>
                </div>
              )}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {players.length === 0 && <p style={{ color: C.muted, fontSize: 13 }}>Aucun joueur encore.</p>}
                {[...players].sort((a, b) => a.name.localeCompare(b.name)).map(p => {
                  const st = eloStats.find(s => s.id === p.id);
                  const editing = editNameId === p.id;
                  const ini = (() => { const w = p.name.trim().split(/\s+/); return ((w[0]?.[0] || "") + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase(); })();
                  return (
                    <div key={p.id} style={{ display: "flex", alignItems: "center", background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "10px 14px", gap: 10 }}>
                      {editing ? (
                        <>
                          <input value={editNameVal} onChange={e => setEditNameVal(e.target.value)}
                            onKeyDown={e => { if (e.key === "Enter") { renamePlayer(p.id, editNameVal); setEditNameId(null); } }}
                            autoFocus style={{ flex: 1, fontSize: 14 }} />
                          <button onClick={() => { renamePlayer(p.id, editNameVal); setEditNameId(null); }} style={{ background: C.green + "22", color: C.green, padding: "4px 10px", fontSize: 12 }}>✓</button>
                          <button onClick={() => setEditNameId(null)} style={{ background: C.border, color: C.muted, padding: "4px 10px", fontSize: 12 }}>✕</button>
                        </>
                      ) : (
                        <>
                          <span style={{ width: 32, height: 32, borderRadius: "50%", background: C.surface, border: `1px solid ${C.accent}66`, color: C.accent, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{ini}</span>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</div>
                            <div style={{ fontSize: 11, color: C.muted, marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                              {p.tennisRank && (isAdmin && (st?.played || 0) === 0 ? (
                                <select value={p.tennisRank} onChange={e => setPlayerRank(p.id, e.target.value)} style={{ background: C.surface, color: C.accent, border: `1px solid ${C.border}`, borderRadius: 6, padding: "1px 4px", fontSize: 11, width: "auto" }}>
                                  {TENNIS_RANKS.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                              ) : <span style={{ fontWeight: 700, color: C.accent }}>{p.tennisRank}{isAdmin ? " 🔒" : ""}</span>)}
                              <span>départ {p.tennisRank ? tennisStartElo(p.tennisRank) : "—"} · {st?.played || 0} match{st?.played !== 1 ? "s" : ""}</span>
                            </div>
                            {isAdmin && (phoneEditId === p.id ? (
                              <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                                <input type="tel" autoFocus placeholder="06 12 34 56 78" value={phoneEditVal} onChange={e => setPhoneEditVal(e.target.value)}
                                  onKeyDown={e => e.key === "Enter" && saveAdminPhone(p.id, phoneEditVal)} style={{ flex: 1, minWidth: 0, fontSize: 12 }} />
                                <button onClick={() => saveAdminPhone(p.id, phoneEditVal)} style={{ background: C.green + "22", color: C.green, padding: "4px 10px", fontSize: 12 }}>✓</button>
                                <button onClick={() => setPhoneEditId(null)} style={{ background: C.border, color: C.muted, padding: "4px 10px", fontSize: 12 }}>✕</button>
                              </div>
                            ) : (
                              <div onClick={() => { setPhoneEditId(p.id); setPhoneEditVal(adminPhones[p.id] || ""); }} style={{ fontSize: 11, color: adminPhones[p.id] ? C.text : C.muted, marginTop: 4, cursor: "pointer" }}>
                                📞 {adminPhones[p.id] || "ajouter un numéro"} <span style={{ color: C.muted }}>✎</span>
                              </div>
                            ))}
                          </div>
                          <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 18, color: C.accent }}>{st?.elo ?? ELO_START}</span>
                          {isAdmin && (
                            <>
                              <button onClick={() => { setEditNameId(p.id); setEditNameVal(p.name); }} style={{ background: "transparent", color: C.muted, fontSize: 14, padding: "4px 6px" }}>✎</button>
                              <button onClick={() => removePlayer(p.id)} style={{ background: C.red + "22", color: C.red, padding: "4px 10px", fontSize: 12 }}>Retirer</button>
                            </>
                          )}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* ── Carte admin ── */}
              <div style={{ background: C.card, border: `1px solid ${isAdmin ? C.green + "66" : C.border}`, borderRadius: 16, padding: 14 }}>
                {isAdmin ? (
                  <>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: C.green }}>🔓 Mode admin actif</div>
                      <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>Tes modifications sont publiées en ligne pour tout le monde.</div>
                    </div>
                    <button onClick={lockAdmin} style={{ background: C.border, color: C.muted, padding: "8px 12px", fontSize: 12, flexShrink: 0 }}>Verrouiller</button>
                  </div>
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>📅 Fin de saison</div>
                    <input type="date" value={seasonEnd} min={todayStr()} onChange={e => { if (e.target.value && e.target.value !== seasonEnd) persist({ ...data, seasonEnd: e.target.value }); }}
                      style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", display: "block", minWidth: 0, margin: 0 }} />
                    <div style={{ fontSize: 10, color: C.muted, marginTop: 6 }}>Sert au compte à rebours et aux chances de titre de l'onglet Champion.</div>
                  </div>
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>🔑 Code du club</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input type="text" placeholder="Nouveau code (6 caractères min.)" value={newClubCode} onChange={e => setNewClubCode(e.target.value)} onKeyDown={e => e.key === "Enter" && saveNewClubCode()} style={{ flex: 1, minWidth: 0 }} />
                      <button onClick={saveNewClubCode} style={{ background: C.accent, color: "#080E0A", padding: "8px 14px", fontWeight: 700 }}>OK</button>
                    </div>
                    <div style={{ fontSize: 10, color: C.muted, marginTop: 6 }}>Sert aux défis et aux numéros. Le code actuel ne peut pas être relu : si tu l'oublies, remets-en un nouveau ici et redonne-le aux joueurs.</div>
                  </div>
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>💾 Sauvegarde</div>
                    <button onClick={exportData} style={{ width: "100%", background: C.surface, border: `1px solid ${C.border}`, color: C.text, padding: "11px", fontSize: 13, fontWeight: 700, borderRadius: 14 }}>Exporter toutes les données</button>
                    <div style={{ fontSize: 10, color: C.muted, marginTop: 6 }}>Joueurs, matchs, défis et numéros dans un seul fichier. Garde-le dans Fichiers : le fichier contient les numéros de téléphone, ne le partage pas.</div>
                  </div>
                  </>
                ) : (
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.muted, marginBottom: 8 }}>🔒 Mode lecture</div>
                    <div style={{ fontSize: 11, color: C.muted, marginBottom: 10 }}>Tout le monde peut envoyer un score (onglet Match) : il sera compté après validation par l'admin. Le code admin sert à valider les scores et gérer les joueurs.</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input type="password" placeholder="Code admin" value={adminInput} onChange={e => setAdminInput(e.target.value)} onKeyDown={e => e.key === "Enter" && unlockAdmin()} />
                      <button onClick={unlockAdmin} style={{ background: C.accent, color: "#080E0A", padding: "8px 16px", whiteSpace: "nowrap" }}>Déverrouiller</button>
                    </div>
                  </div>
                )}
                {isAdmin && cloudEmpty && (
                  <button onClick={() => { if (window.confirm("Publier les données par défaut ÉCRASERA la base en ligne. Continuer ?")) persist({ ...data }, true); }}
                    style={{ marginTop: 10, width: "100%", background: C.accent, color: "#080E0A", padding: "10px", fontSize: 13, fontWeight: 700 }}>
                    📤 Publier les données initiales sur le cloud
                  </button>
                )}
                {syncing && <div style={{ fontSize: 11, color: C.accent, marginTop: 8 }}>⏳ Synchronisation…</div>}
                {cloudError && <div style={{ fontSize: 11, color: C.red, marginTop: 8 }}>⚠️ Connexion au cloud impossible — données par défaut affichées.</div>}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ── Barre d'onglets en bas (pilule flottante) ── */}
      <div style={{ position: "fixed", bottom: "calc(12px + env(safe-area-inset-bottom))", left: 0, right: 0, zIndex: 96, padding: "0 14px", pointerEvents: "none" }}>
        <div style={{
          pointerEvents: "auto", background: "#18181B", border: "1px solid #27272A", borderRadius: 32,
          display: "flex", padding: 5, gap: 2, maxWidth: 560, margin: "0 auto", boxShadow: "0 8px 30px #000a",
        }}>
          {[...mainTabs.map(t => ({ id: t.id, icon: t.icon, label: t.label, on: tab === t.id, go: () => { setTab(t.id); setMoreOpen(false); } })),
            { id: "more", icon: isMoreTab ? moreTabs.find(t => t.id === tab)?.icon : "⊞", label: "Plus", on: isMoreTab || moreOpen, go: () => setMoreOpen(v => !v) }
          ].map(t => (
            <button key={t.id} onClick={t.go} style={{
              flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2,
              padding: "7px 0", borderRadius: 26, minWidth: 0,
              background: t.on ? C.accent : "transparent", color: t.on ? "#000" : "#a1a1aa", transition: "background .15s",
            }}>
              <span style={{ fontSize: 18, filter: t.on ? "none" : "grayscale(60%) opacity(.8)" }}>{t.icon}</span>
              <span style={{ fontSize: 9, fontWeight: 800 }}>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Menu "Plus" ── */}
      {moreOpen && (
        <div style={{ position: "fixed", inset: 0, background: "#000a", zIndex: 95 }} onClick={() => setMoreOpen(false)}>
          <div className="sheet-up" style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            maxWidth: 640, margin: "0 auto",
            background: C.card, border: `1px solid ${C.border}`, borderRadius: "24px 24px 0 0",
            padding: "16px 16px calc(100px + env(safe-area-inset-bottom))",
          }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 11, color: C.muted, fontWeight: 700, letterSpacing: 2, marginBottom: 12 }}>PLUS D'ONGLETS</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {moreTabs.map(t => (
                <button key={t.id} onClick={() => { setTab(t.id); setMoreOpen(false); }} className="tile-press" style={{
                  background: tab === t.id ? C.accent + "18" : C.surface,
                  border: `1px solid ${tab === t.id ? C.accent : C.border}`,
                  borderRadius: 16, padding: "14px 10px",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                  color: tab === t.id ? C.accent : C.text,
                }}>
                  <span style={{ fontSize: 24 }}>{t.icon}</span>
                  <span style={{ fontSize: 12, fontWeight: 600 }}>{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Player modal */}
      <PlayerModal matches={matches} players={players} player={selectedPlayer} qualifiedOnly={showOnlyQualified} info={players.find(p => p.id === (selectedPlayer || {}).id)} extras={selectedPlayer ? tennisExtras(players, matches) : null}
        monthTitles={(() => {
          if (!selectedPlayer) return [];
          const { monthly, years } = computePeriods(players, matches);
          const noms = ["", "Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
          const now = new Date();
          const nowMonth = periodKeyOf(now);
          const nowYear = seasonOfDate(now);
          const titles = [];
          Object.keys(monthly).sort().filter(m => m < nowMonth && monthly[m][0].id === selectedPlayer.id)
            .forEach(m => titles.push(`Mois : ${periodRangeLabel(m)}`));
          Object.keys(years).sort().filter(y => y < nowYear && years[y][0].id === selectedPlayer.id)
            .forEach(y => titles.push(`Saison : ${seasonLabel(y)}`));
          return titles;
        })()}
        onClose={() => setSelectedPlayer(null)} />
    </>
  );
}
