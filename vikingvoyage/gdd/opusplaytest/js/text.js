/* Card wording, built from the effect words in data.js so that what a card
 * says and what it does can never drift apart. */
import { AREA_NAME, NUM } from "./data.js";

const b = (n) => `<b>${n}</b>`, A = (a) => b(AREA_NAME[a]);

/* The certain half. o comes from fight.read(ref), so the numbers are live. */
export function sure(o, fight, long) {
  const c = o.card, r = fight.range, out = [], other = r === "close" ? "far" : "close";
  if (c.text) return c.text;
  const cap = other === "close" ? "Close" : "Far";
  if (c.rams && r !== "close") out.push(`Close in. Then deal ${b(o.dmg)} to ${A(c.area)}.`);
  else if (c.dmg) {
    if (o.dmg == null) out.push(`Deal ${b(o.scale(c.dmg[other]))} to ${A(c.area)}.`);
    else {
      const free = c.aim === "any" || (c.aim === "close" && r === "close");
      out.push(`Deal ${b(o.dmg)} to ${free ? "<b>an area you choose</b>" : A(c.area)}.`);
      if (c.aim === "close" && !free) out.push("<i>At Close, you choose the area.</i>");
    }
  }
  if (c.id === "iron") out.push(r === "far" ? "Haul them to <b>Close</b>." : "");
  else if (c.move && !c.rams && r !== c.move) out.push(fight.canMove("you") ? `Move to <b>${c.move === "far" ? "Far" : "Close"}</b>.` : "<i>Your Sail is wrecked: no move.</i>");
  else if (c.move && !c.rams) out.push(`<i>Already at ${c.move === "far" ? "Far" : "Close"}.</i>`);
  if (o.guard) out.push(`Guard ${b(o.guard)}.`);
  if (c.hold) out.push("They cannot change range next turn.");
  if (c.mend) out.push(`Mend ${b(o.mend.area)} on an area, or ${b(o.mend.hull)} Hull. Uses ${o.mendCost} ${o.mendCost === 1 ? "supply" : "supplies"}.`);
  if (c.draw) out.push(`Draw ${b(c.draw)}.`);
  if (c.demand) out.push(fight.demandable() ? "<b class='go'>Demand surrender.</b>" : "Demands surrender once they are beaten down.");
  return out.filter(Boolean).join(" ");
}

export function lucky(o, fight, which) {
  const c = o.card, e = c[which], out = [];
  if (c.demand && fight.demandable()) return "<b>They surrender.</b>";
  if (e.more) out.push(`${b("+" + o.scale(e.more))} damage.`);
  if (e.second) out.push(`Also ${b(o.scale(e.second))} to a second area.`);
  if (e.burn) out.push(`It burns: ${b(e.burn)} on each of their next ${NUM.burnTurns} turns.`);
  if (e.guard) out.push(`Guard ${b("+" + o.scaleCrew(e.guard))}.`);
  if (e.weaken) out.push(`Their next attack does ${b(e.weaken)} less.`);
  if (e.delay) out.push("Their next turn comes later.");
  if (e.hold) out.push(c.move === "far" ? "They cannot follow next turn." : "They cannot change range next turn.");
  if (e.mendMore) out.push(`Mend ${b("+" + o.scaleCrew(e.mendMore))}.`);
  if (e.freeMend) out.push("No supplies used.");
  if (e.draw) out.push(`Draw ${b(e.draw)}.`);
  return out.join(" ");
}

export const pct = (x) => Math.round(x * 100) + "%";

export function planText(p) {
  if (!p) return "";
  const out = [];
  if (p.moves) out.push(p.moves === "close" ? "Moves to Close." : "Moves to Far.");
  if (p.hits) out.push(p.hits.map((h) => `<b>${h.n}</b> to your <b>${AREA_NAME[h.area]}</b>`).join(", then ") + ".");
  if (p.mend) out.push(`Mends ${p.mend.n} ${AREA_NAME[p.mend.area]}.`);
  if (p.guard) out.push(`Guards ${p.guard}.`);
  if (p.note) out.push(p.note + ".");
  if (p.id === "leave") out.push(p.left > 1 ? `Gone in ${p.left} turns, with its cargo.` : "Gone this turn, with its cargo.");
  if (p.id === "stuck") out.push("No weapons, and no way out this turn.");
  return out.join(" ");
}
