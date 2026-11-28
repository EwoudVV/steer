// The hour at the top of the home page and the two days on the review page excerpt,
// drawn from duck's own events from nov 20 and 21 (the review page at /r/a5t3Rd_gdBPo).
// Blue ink is her time, pencil is claude code working by itself, red is what steer cut.
// Each prompt is [seconds into the window, counted, agent after, counted before the cut, cut].

const DATA = {"hour":{"from":"2026-11-20T19:15:00Z","to":"2026-11-20T20:15:00Z","p":[[281.6,240,240],[933.6,180,31],[1128.3,120,480],[1645.3,180,50],[1702.2,56,300],[2036.6,300,120],[2165.7,120,60],[2241.3,30,180,60,1],[2437.1,30,240,120,1],[2750.9,30,120,120,1],[2945.3,30,10,120,1],[2988.9,30,60,43,1],[3119.9,30,360,120,1]],"tools":[329.2,329.8,337.7,342.4,366.9,371.1,371.3,439.7,441.7,464.9,474.2,484.1,491.2,498.3,506.3,517.2,526.1,536.1,553.6,555.8,555.8,1166.6,1185.5,1190.4,1192.3,1194.7,1195.9,1238.1,1245.4,1249.8,1256.1,1261,1362.1,1372.2,1372.3,1376.8,1383.2,1394.1,1404.7,1406.7,1435,1440.1,1475.2,1480.6,1498.5,1534.3,1563.5,1565.5,1581.2,1595.6,1601.7,1609.7,1636.8,1649,1650.9,1652.2,1654.3,1654.8,1663.7,1663.7,1663.8,1663.8,1663.8,1663.8,1663.9,1664.1,1664.1,1681.2,1685.9,1687.5,1689.2,1697,1702.2,1709.9,1709.9,1725.7,1728.4,1728.4,1735.2,1764.7,1820.8,1926,1928.3,1946.7,1962.2,1967.1,2036.6,2049.4,2054.8,2115.8,2131.2,2165.6,2189.2,2189.3,2197.5,2197.6,2221.4,2229.4,2233.7,2236.5,2241.2,2267,2268.5,2270.1,2313.5,2317.1,2318.9,2361.4,2367.2,2370.2,2401.8,2408.5,2413.4,2437.1,2439.8,2462.2,2467.8,2490.5,2504,2520,2542.6,2545.4,2563.3,2572.9,2587.9,2608.7,2610.8,2615.1,2624.7,2629.4,2657,2673.1,2702.1,2712,2716.1,2725,2754,2761,2776,2780.1,2948.9,2953.4,2991.5,2995.2,2998.8,3002.4,3122.8,3129.7,3137.8,3146.9,3156.5,3167.3,3171.5,3175.4,3183.8,3187.4,3188.3]},"days":{"2026-11-20":{"from":"2026-11-20T00:00:00Z","to":"2026-11-20T23:59:59Z","p":[[2609.8,13,60],[2807.3,180,14],[2838.8,5,120],[46031.5,120,26],[49487.6,120,31],[50426.5,240,48],[50683.3,120,180],[50962.3,120,24],[50995.8,33,0],[50995.9,0,360],[51433.9,300,30],[51467.3,33,13],[51766.9,120,240],[52418.3,240,16],[53308.9,120,240],[53738.6,120,16],[53795.1,39,25],[53938.5,60,180],[54250.8,180,180],[54454.4,120,240],[55177.1,240,120],[55375.7,60,28],[55449.2,60,48],[55503,50,12],[55654,120,53],[55712,58,32],[55798.6,51,60],[55918.7,51,24],[66127.5,360,180],[66507.3,120,11],[66783.9,180,120],[66929.6,120,28],[67243.7,120,120],[67384.6,120,0],[67384.6,0,900],[68338.7,300,8],[68573.6,120,50],[69581.6,240,240],[70233.6,180,31],[70428.3,120,480],[70945.3,180,50],[71002.2,56,300],[71336.6,300,120],[71465.7,120,60],[71541.3,30,180,60,1],[71737.1,30,240,120,1],[72050.9,30,120,120,1],[72245.3,30,10,120,1],[72288.9,30,60,43,1],[72419.9,30,360,120,1],[80808.5,120,60],[80876.4,60,120],[81005.4,120,27],[81036.2,30,120],[81240.6,120,5],[81344.2,60,60],[81508.2,120,18],[81641.3,120,22],[81664.1,22,23],[81706.5,40,18],[81745,38,13],[81762.3,17,27],[81792.7,30,3],[81800.1,7,19],[81839.6,17,60],[82009.4,120,60],[82243.7,120,180],[82495.8,16,180],[82726.8,120,16],[82849.5,60,8],[82948,60,15],[83236.1,180,21],[84122.3,60,2040,240]]},"2026-11-21":{"from":"2026-11-21T00:00:00Z","to":"2026-11-21T23:59:59Z","p":[[46.5,5,120],[190.5,120,840],[1273.3,120,480],[1828,120,120],[2178.9,120,20],[2377.2,120,18],[2445.6,60,120],[2578.6,120,14],[2627.6,34,19],[2966.8,120,120],[3369.5,180,33],[3469.3,60,120],[3651,120,300],[55567.9,120,0],[55579.7,11,37,58],[55622.1,30,32],[55655.7,33,59],[55673.1,30,180,60],[55867.6,120,18],[55873.8,6,420,10],[56343,120,15],[56359.7,15,180],[56977,240,300],[77007.3,120,120],[77152.1,120,300],[78760.8,240,60],[78942.2,60,300],[80987.9,120,0],[81169.4,30,60]]}}};

const NS = "http://www.w3.org/2000/svg";
const INK = "#1a3fa8";
const PENCIL = "#8c8c8c";
const PENCIL_FILL = "#f1f1f1";
const RED = "#cc2a1e";

function el(name, attrs, parent) {
  const n = document.createElementNS(NS, name);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}
const span = (w) => (Date.parse(w.to) - Date.parse(w.from)) / 1000;
const two = (n) => String(n).padStart(2, "0");
function clock(w, plus) {
  const d = new Date(Date.parse(w.from) + plus * 1000);
  return two(d.getUTCHours()) + ":" + two(d.getUTCMinutes());
}

// Two lanes: her time in ink on top, the agent in pencil under it, with a tick for every
// command it ran when there's room for them.
function lanes(svg, w, g) {
  const S = span(w);
  const x = (s) => g.left + (Math.max(0, Math.min(S, s)) / S) * g.w;
  const meY = g.top;
  const agY = g.top + g.lane + g.gap;
  el("line", { x1: g.left, x2: g.left + g.w, y1: agY - g.gap / 2, y2: agY - g.gap / 2, stroke: "#dadada", "stroke-width": 1 }, svg);
  for (const [at, , agent] of w.p) {
    if (agent > 0 && at + agent > 0 && at < S) {
      const x1 = x(at), x2 = x(at + agent);
      el("rect", { x: x1 + 0.5, y: agY + 0.5, width: Math.max(1, x2 - x1 - 1), height: g.lane - 1, fill: g.ticks ? PENCIL_FILL : "#c2c2c2", stroke: g.ticks ? PENCIL : "none", "stroke-width": 1 }, svg);
    }
  }
  if (g.ticks && w.tools) {
    for (const t of w.tools) {
      const tx = x(t);
      el("line", { x1: tx, x2: tx, y1: agY + g.lane * 0.3, y2: agY + g.lane * 0.7, stroke: PENCIL, "stroke-width": 1 }, svg);
    }
  }
  for (const [at, you, , was, cut] of w.p) {
    if (cut && was > you) {
      const x1 = x(at - was), x2 = x(at - you);
      if (x2 - x1 >= 1) {
        el("rect", { x: x1 + 0.5, y: meY + 0.5, width: Math.max(1, x2 - x1 - 1), height: g.lane - 1, fill: "none", stroke: RED, "stroke-width": 1 }, svg);
        el("line", { x1, x2, y1: meY + g.lane - 2, y2: meY + 2, stroke: RED, "stroke-width": 1 }, svg);
      }
    }
    if (you > 0 && at > 0) {
      const x1 = x(at - you), x2 = x(at);
      el("rect", { x: x1, y: meY, width: Math.max(1.5, x2 - x1), height: g.lane, fill: cut && !g.ticks ? RED : INK }, svg);
    }
  }
  return { meY, agY, x };
}

function axis(svg, w, g, y, everyMin, labelEveryMin, label) {
  const S = span(w);
  const from = Date.parse(w.from) / 1000;
  const first = Math.ceil(from / (everyMin * 60)) * everyMin * 60;
  for (let t = first; t <= from + S + 0.5; t += everyMin * 60) {
    const tx = g.left + ((t - from) / S) * g.w;
    const big = Math.round(t / 60) % labelEveryMin === 0;
    el("line", { x1: tx, x2: tx, y1: y, y2: y + (big ? 6 : 3), stroke: "#000", "stroke-width": 1 }, svg);
    if (big) {
      const anchor = tx < g.left + 20 ? "start" : tx > g.left + g.w - 20 ? "end" : "middle";
      const n = el("text", { x: tx, y: y + 20, "font-size": 13, fill: "#555", stroke: "#fff", "stroke-width": 5, "paint-order": "stroke", "text-anchor": anchor }, svg);
      n.textContent = label(t);
    }
  }
}

// The hour, with a few notes pointing at real moments in it.
const NOTES = [
  { i: 0, text: "back 15m after claude code stopped. counts 4m" },
  { i: 2, agent: true, below: true, text: "claude code ran 8m on its own. none of it counts" },
  { i: 5, text: "1485 words. typing it took longer than the wait, so it counts 5m" },
  { i: 9, below: true, red: true, text: "the same prompt 6 times in a row, so only the typing counts, 30s each" },
];

function drawHour(box) {
  const w = DATA.hour;
  box.textContent = "";
  const W = box.clientWidth;
  const narrow = W < 720;
  const g = { left: narrow ? 0 : 112, top: narrow ? 24 : 92, lane: narrow ? 24 : 34, gap: 10, ticks: true };
  g.w = W - g.left;
  const H = g.top + g.lane * 2 + g.gap + 28 + (narrow ? 0 : 92);
  const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, "aria-hidden": "true" });
  box.appendChild(svg);
  const L = lanes(svg, w, g);
  const axisY = L.agY + g.lane + 6;
  const lab = (text, y) => (el("text", { x: 0, y, "font-size": 14, fill: "#000" }, svg).textContent = text);
  if (narrow) lab("me, then claude code under it", 15);
  else {
    lab("me", L.meY + g.lane / 2 + 5);
    lab("claude code", L.agY + g.lane / 2 + 5);
  }
  const list = document.createElement("ul");
  list.className = "hour-notes";
  const noteW = 220;
  for (const n of NOTES) {
    const [at, you, agent] = w.p[n.i];
    const nx = L.x(n.agent ? at + agent / 2 : at - you / 2);
    if (narrow) {
      const li = document.createElement("li");
      if (n.red) li.className = "red";
      li.textContent = `${clock(w, at)} ${n.text}`;
      list.appendChild(li);
      continue;
    }
    const div = document.createElement("div");
    div.className = "hour-note" + (n.red ? " red" : "");
    div.textContent = n.text;
    div.style.left = Math.min(Math.max(nx - 10, 0), W - noteW) + "px";
    div.style.width = noteW + "px";
    if (n.below) div.style.top = axisY + 34 + "px";
    else div.style.bottom = H - g.top + 14 + "px";
    box.appendChild(div);
    const laneY = n.agent ? L.agY : L.meY;
    const line = { stroke: n.red ? RED : "#000", "stroke-width": 1 };
    if (n.below) {
      el("line", { x1: nx, x2: nx, y1: laneY + g.lane + 2, y2: axisY + 7, ...line }, svg);
      el("line", { x1: nx, x2: nx, y1: axisY + 25, y2: axisY + 30, ...line }, svg);
      el("circle", { cx: nx, cy: laneY + g.lane + 3, r: 2, fill: line.stroke }, svg);
    } else {
      el("line", { x1: nx, x2: nx, y1: g.top - 12, y2: laneY - 2, ...line }, svg);
      el("circle", { cx: nx, cy: laneY - 3, r: 2, fill: line.stroke }, svg);
    }
  }
  axis(svg, w, g, axisY, 5, 15, (s) => {
    const d = new Date(s * 1000);
    return two(d.getUTCHours()) + ":" + two(d.getUTCMinutes());
  });
  if (narrow) box.appendChild(list);
}

// A whole day, thin, for the review page excerpt.
function drawDay(box, w) {
  box.textContent = "";
  const W = box.clientWidth;
  const g = { left: 0, top: 2, lane: 10, gap: 4, ticks: false, w: W };
  const H = g.top + g.lane * 2 + g.gap + 24;
  const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, "aria-hidden": "true" });
  box.appendChild(svg);
  const L = lanes(svg, w, g);
  axis(svg, w, g, L.agY + g.lane + 4, 60, W < 520 ? 360 : 180, (s) => {
    const h = new Date(s * 1000).getUTCHours();
    return h === 0 ? "midnight" : h === 12 ? "noon" : String(h);
  });
}

function draw() {
  const hour = document.querySelector("#hour .chart");
  if (hour) drawHour(hour);
  for (const d of document.querySelectorAll("[data-day]")) drawDay(d, DATA.days[d.dataset.day]);
}
draw();
let wait;
addEventListener("resize", () => {
  clearTimeout(wait);
  wait = setTimeout(draw, 120);
});
