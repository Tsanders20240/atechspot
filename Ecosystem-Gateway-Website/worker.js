const YEAR='2026';
const MAIN='https://www.atechspot.com';
const START='https://office.builderall.com/us/franchise/share/1053992';
const SECURITY={
  'x-content-type-options':'nosniff',
  'x-frame-options':'DENY',
  'referrer-policy':'strict-origin-when-cross-origin',
  'permissions-policy':'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'strict-transport-security':'max-age=31536000',
  'content-security-policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'"
};
const css=`:root{--bg:#06111c;--panel:#0d1c2a;--line:#1b3650;--text:#eef8ff;--muted:#9eb3c4;--accent:#74d3ff;--green:#70e1b5}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:radial-gradient(circle at 80% 0,#123a5b 0,transparent 34%),var(--bg);color:var(--text);font-family:Inter,Arial,sans-serif}.wrap{width:min(1120px,calc(100% - 32px));margin:auto}.top{padding:9px;text-align:center;background:#0a2135;font-size:10px;font-weight:900;letter-spacing:.13em}.nav{border-bottom:1px solid var(--line);background:#06111cee;position:sticky;top:0;z-index:10}.nav .wrap{height:72px;display:flex;align-items:center;gap:20px}.brand{margin-right:auto;font-size:21px;font-weight:900;color:var(--text);text-decoration:none}.brand b{color:var(--accent)}.nav a{color:#c8d8e5;text-decoration:none;font-size:13px}.btn{display:inline-block;padding:13px 18px;border-radius:999px;background:var(--accent);color:#03111b!important;font-weight:900;text-decoration:none}.hero{padding:100px 0 74px}.eyebrow{color:var(--green);font-size:11px;font-weight:900;letter-spacing:.17em;text-transform:uppercase}.hero h1,.section h2{font-size:clamp(42px,6vw,78px);line-height:.97;letter-spacing:-.055em;margin:14px 0 22px}.hero p,.lead{max-width:800px;color:var(--muted);font-size:18px;line-height:1.75}.section{padding:74px 0;border-top:1px solid var(--line)}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.card{padding:24px;border:1px solid var(--line);border-radius:18px;background:linear-gradient(145deg,#10263a,#0a1723)}.card h3{margin:6px 0 9px}.card p{color:var(--muted);line-height:1.65}.card a{color:var(--accent);font-weight:800;text-decoration:none}.foot{padding:44px 0;border-top:1px solid var(--line);color:var(--muted);font-size:12px}.foot a{color:#d8ecfa;margin-right:14px}.status{display:flex;align-items:center;gap:9px}.dot{width:10px;height:10px;border-radius:50%;background:var(--green)}.dot.bad{background:#ff9b9b}@media(max-width:800px){.grid{grid-template-columns:1fr 1fr}.nav a:not(.brand){display:none}}@media(max-width:560px){.grid{grid-template-columns:1fr}.hero{padding-top:70px}}`;
function head(title,desc,canonical,robots='index,follow',theme){return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><meta name="robots" content="${robots}">${canonical?`<link rel="canonical" href="${canonical}">`:''}<meta name="theme-color" content="${theme?.color || "#06111c"}"><style>${css}${theme?.css || ""}</style></head><body${theme ? ` class="${theme.bodyClass}"` : ""}>`}
const nav=`<div class="top">A+ TECHUCATION • ATECHSPOT OPERATING ECOSYSTEM</div><nav class="nav"><div class="wrap"><a class="brand" href="${MAIN}/">A+ <b>ATechSpot</b></a><a href="${MAIN}/ecosystem/">Ecosystem</a><a href="https://support.atechspot.com/">Support</a><a href="${MAIN}/contact/">Contact</a></div></nav>`;
const foot=`<footer class="foot"><div class="wrap"><strong>ATechSpot Operating Ecosystem</strong><p><a href="${MAIN}/ecosystem/">22 Public Brands</a><a href="${MAIN}/privacy/">Privacy</a><a href="${MAIN}/terms/">Terms</a><a href="${MAIN}/contact/">Contact</a></p><p>© ${YEAR} A+ Techucation.</p></div></footer>`;
function shell(title,desc,kicker,headline,body){return head(title,desc)+nav+`<main><section class="hero"><div class="wrap"><div class="eyebrow">${kicker}</div><h1>${headline}</h1>${body}</div></section></main>`+foot+`</body></html>`}
function startPage(){
 return head('Start with ATechSpot | Choose Your Next Step','Start with the right ATechSpot path for assessment, project intake, consultation, technical support or active-client access.','https://start.atechspot.com/','noindex,follow')+nav+`<main><section class="hero"><div class="wrap"><div class="eyebrow">Start Here</div><h1>Choose the right next step.</h1><p>Use the path that best matches what you need. You do not need to know which ATechSpot service or ecosystem property is right before you begin.</p></div></section><section class="section"><div class="wrap"><div class="grid"><article class="card"><h3>Free Growth Assessment</h3><p>Start with a guided assessment when you want help identifying the highest-priority opportunity.</p><a href="${MAIN}/assessment/">Take the assessment →</a></article><article class="card"><h3>Project Intake</h3><p>Tell us what you want to build, fix, launch or improve and route it to the appropriate service.</p><a href="https://intake.atechspot.com/">Start intake →</a></article><article class="card"><h3>Book a Conversation</h3><p>Choose an available consultation time after you have shared enough context for a useful meeting.</p><a href="https://book.atechspot.com/">View booking →</a></article><article class="card"><h3>Technical Support</h3><p>Use the support system for device, software, connectivity and other eligible technology issues.</p><a href="https://support.atechspot.com/">Open support →</a></article><article class="card"><h3>Active Client Access</h3><p>Open the secure client portal for an existing authorized ATechSpot client account.</p><a href="https://clients.atechspot.com/">Client portal →</a></article><article class="card"><h3>Explore the Ecosystem</h3><p>Browse the specialist brands, services and connected systems inside ATechSpot.</p><a href="${MAIN}/ecosystem/">Explore ecosystem →</a></article></div></div></section></main>`+foot+`</body></html>`;
}
const supportTheme = { color: "#ffffff", bodyClass: "support-light", css: `
body.support-light {
  color-scheme: light;
  --bg: #fff;
  --panel: #fff;
  --line: #d7dfe7;
  --text: #122641;
  --muted: #485669;
  --accent: #28516e;
  --green: #a72b36;
  background: var(--bg);
  font-family: "Segoe UI", system-ui, sans-serif;
}
.support-light .top { background: #edf4f9; }
.support-light .nav { background: #fff; }
.support-light .nav a,
.support-light .foot a { color: var(--text); }
.support-light .nav a:hover,
.support-light .foot a:hover { text-decoration: underline; }
.support-light .hero { padding: clamp(3rem, 7vw, 5rem) 0; }
.support-light .hero h1 {
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 500;
  font-size: clamp(2.8rem, 6vw, 5rem);
  line-height: 1.03;
}
.support-light .section { padding: clamp(2rem, 5vw, 3.5rem) 0; background: #f7f9fb; }
.support-light .card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: var(--panel);
  border-radius: .65rem;
}
.support-light .card p { margin: 0 0 1rem; }
.support-light .card a {
  margin-top: auto;
  text-decoration: underline;
  text-underline-offset: .2em;
}
.support-light :focus-visible { outline: 3px solid #a72b36; outline-offset: 3px; }
.support-light .skip { position: absolute; top: -5rem; left: 1rem; z-index: 20; background: #fff; padding: .65rem; }
.support-light .skip:focus { top: 1rem; }
@media (max-width: 800px) {
  .support-light .nav .wrap { height: auto; min-height: 64px; flex-wrap: wrap; gap: .7rem 1rem; padding-block: .7rem; }
  .support-light .nav a:not(.brand) { display: inline; }
}
@media (prefers-reduced-motion: reduce) {
  html:has(.support-light) { scroll-behavior: auto; }
}
` };

function supportPage(){
 return head('ATechSpot Support Center | Help for Customers','ATechSpot support center for service help, remote support, account access and general assistance.','https://support.atechspot.com/','index,follow',supportTheme)+'<a class="skip" href="#main">Skip to main content</a>'+nav+`<main id="main" tabindex="-1"><section class="hero"><div class="wrap"><div class="eyebrow">Customer Support</div><h1>Get to the right help quickly.</h1><p>Choose the path that matches what you need. Support is connected to the same ATechSpot customer system used for intake, booking, payments and account access.</p></div></section><section class="section"><div class="wrap"><div class="grid"><article class="card"><h2>Remote technology help</h2><p>Get guided remote support for eligible technology issues.</p><a href="${MAIN}/remote-support/">Open Remote Support →</a></article><article class="card"><h2>Client account</h2><p>Access active client resources and project information.</p><a href="https://account.atechspot.com/clients/">Open Client Access →</a></article><article class="card"><h2>General support</h2><p>Questions about services, billing, projects or next steps.</p><a href="${MAIN}/contact/">Contact ATechSpot →</a></article></div></div></section></main>`+foot+`</body></html>`;
}
function helpPage(){
 return head('ATechSpot Help Center | Resources & Answers','ATechSpot help center for resources, common questions, service guidance and support.','https://help.atechspot.com/')+nav+`<main><section class="hero"><div class="wrap"><div class="eyebrow">Help Center</div><h1>Answers before you need a ticket.</h1><p>Use self-service resources first, then move directly into support, intake or booking when you need a person.</p></div></section><section class="section"><div class="wrap"><div class="grid"><article class="card"><h3>Resources</h3><p>Guides and practical technology information from ATechSpot.</p><a href="${MAIN}/resources/">Browse resources →</a></article><article class="card"><h3>Start a project</h3><p>Tell us what you need and route the request into the right workflow.</p><a href="https://intake.atechspot.com/">Start intake →</a></article><article class="card"><h3>Need support?</h3><p>Move from self-service into customer support.</p><a href="https://support.atechspot.com/">Open Support Center →</a></article></div></div></section></main>`+foot+`</body></html>`;
}
function partnersPage(){
 return head('ATechSpot Partners | Partnerships Across the Ecosystem','Partnership opportunities across the ATechSpot ecosystem for vendors, creators, media, technology and business relationships.','https://partners.atechspot.com/')+nav+`<main><section class="hero"><div class="wrap"><div class="eyebrow">Partnerships</div><h1>Build useful things with the ATechSpot ecosystem.</h1><p>Partnerships are routed by relationship type so vendors, media collaborators, creators and strategic partners enter the right process.</p></div></section><section class="section"><div class="wrap"><div class="grid"><article class="card"><h3>Vendors & suppliers</h3><p>Apply to support approved ecosystem delivery needs.</p><a href="https://vendors.atechspot.com/">Vendor Network →</a></article><article class="card"><h3>Media & sponsorship</h3><p>Explore brand and content relationships through ATech Network.</p><a href="https://atechnetwork.atechspot.com/">ATech Network →</a></article><article class="card"><h3>Strategic partnership</h3><p>Discuss technology, education, distribution or business collaboration.</p><a href="${MAIN}/contact/">Start a conversation →</a></article></div></div></section></main>`+foot+`</body></html>`;
}
async function statusPage(){
 const checks=[
  ['Booking',MAIN+'/booking/'],
  ['Pay',MAIN+'/payments/'],
  ['Intake',MAIN+'/intake/'],
  ['Client Portal','https://account.atechspot.com/clients/'],
  ['Account','https://account.atechspot.com/clients/']
 ];
 const checked=await Promise.all(checks.map(async ([name,url])=>{try{const r=await fetch(url,{redirect:'follow'});return [name,r.ok]}catch{return [name,false]}}));
 const rows=[...checked,['Support Center',true],['Help Center',true],['Status',true]];
 const cards=rows.map(([name,ok])=>`<article class="card"><div class="status"><span class="dot ${ok?'':'bad'}"></span><strong>${name}</strong></div><p>${ok?'Responding normally':'Needs review'}</p></article>`).join('');
 return head('ATechSpot Status | Service Availability','Live service availability checks for ATechSpot customer operations.','https://status.atechspot.com/','noindex,follow')+nav+`<main><section class="hero"><div class="wrap"><div class="eyebrow">Live Status</div><h1>Customer operations availability.</h1><p>Status covers the eight shared systems used for booking, payments, intake, client access, account access, support, help and service status. A successful response does not certify every downstream payment, email or third-party dependency.</p></div></section><section class="section"><div class="wrap"><div class="grid">${cards}</div></div></section></main>`+foot+`</body></html>`;
}
function response(body,status=200,type='text/html; charset=utf-8'){return new Response(body,{status,headers:{'content-type':type,'cache-control':status===200?'public, max-age=60':'no-store',...SECURITY}})}
export default{async fetch(request){const u=new URL(request.url),h=u.hostname,p=u.pathname;
 if(p==='/api/health')return response(JSON.stringify({ok:true,property:h,canonical:'https://'+h}),200,'application/json; charset=utf-8');
 if(h==='start.atechspot.com')return response(startPage());
 if(h==='intake.atechspot.com')return Response.redirect(MAIN+'/intake/',308);
 if(h==='book.atechspot.com')return Response.redirect(MAIN+'/booking/',308);
 if(h==='clients.atechspot.com')return Response.redirect('https://account.atechspot.com/clients/',308);
 if(h==='pay.atechspot.com')return Response.redirect(MAIN+'/payments/',308);
 if(h==='shop.atechspot.com')return Response.redirect(MAIN+'/shop/',302);
 if(h==='support.atechspot.com')return response(supportPage());
 if(h==='help.atechspot.com')return response(helpPage());
 if(h==='partners.atechspot.com')return response(partnersPage());
 if(h==='status.atechspot.com')return response(await statusPage());
 return response(shell('ATechSpot Operations','ATechSpot operating gateway.','ATechSpot','Connected operating infrastructure.',`<p class="lead">Use the main ATechSpot website to continue.</p><p><a class="btn" href="${MAIN}/">Go to ATechSpot →</a></p>`),404);
}};