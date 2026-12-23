// Herkese acik GitHub verisini alir -> data.json. Gizli repo adlari hicbir zaman yazilmaz.
import fs from "node:fs";
const at = f => new URL(f, import.meta.url), login = JSON.parse(fs.readFileSync(at("config.json"))).username, token = process.env.GITHUB_TOKEN;
if (!token) { console.log("GITHUB_TOKEN yok, veri alinmadi"); process.exit(0); }
const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{contributionCount}}}}repositories(first:12,privacy:PUBLIC,isFork:false,ownerAffiliations:OWNER,orderBy:{field:PUSHED_AT,direction:DESC}){nodes{name url description isPrivate primaryLanguage{name}}}}}`;
const res = await fetch("https://api.github.com/graphql", { method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": "application/json", "user-agent": login }, body: JSON.stringify({ query, variables: { login } }) });
const j = await res.json(); if (!res.ok || j.errors) { console.error(res.status, JSON.stringify(j.errors ?? j)); process.exit(1); }
const u = j.data.user, cal = u.contributionsCollection.contributionCalendar;
fs.writeFileSync(at("data.json"), JSON.stringify({ at: new Date().toISOString(), total: cal.totalContributions, weeks: cal.weeks.map(w => w.contributionDays.map(d => d.contributionCount)),
  repos: u.repositories.nodes.filter(r => !r.isPrivate && r.name !== login).slice(0, 5).map(r => ({ name: r.name, url: r.url, description: r.description, language: r.primaryLanguage?.name ?? null })) }));
console.log("katki:", cal.totalContributions, "repo:", u.repositories.nodes.length);
