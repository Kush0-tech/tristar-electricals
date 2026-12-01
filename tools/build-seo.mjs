// Generates the static SEO pages (services, guides, service areas), sitemap.xml and robots.txt into ../public.
// Run:  node tools/build-seo.mjs
// Content uses only facts already published on the Tri Star site (services, checklists, turnaround, packages, phone numbers).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const BASE = 'https://tristar-electricals.vercel.app';
const NAME = 'Tri Star Electricals';
const LEGAL = 'Tri Star Electricals (Pvt) Ltd';
const WA = '263780533569';
const PHONES = [['078 053 3569', '+263780533569'], ['071 139 0186', '+263711390186']];
const DATE = '2026-12-02';
const CITIES = ['Gweru', 'Kwekwe', 'Zvishavane', 'Bulawayo', 'Harare'];
const ALL_AREAS = [...CITIES, 'Lower Gwelo'];
const OG = BASE + '/og-image.png';
const pkgs = JSON.parse(fs.readFileSync(path.join(ROOT, 'content.default.json'), 'utf8')).packages;

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const kwp = n => { const v = n * 0.55; return (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0$/, '')); };

/* ------------------------------ content ------------------------------ */
const SERVICES = [
  {
    slug: 'electrical-fault-finding-repairs', short: 'Electrical Fault Finding & Repairs', h1: 'Electrical fault finding and repairs',
    title: 'Electrical Fault Finding & Repairs | Tri Star Electricals',
    desc: 'Tripping breakers, short circuits, earth faults or lost power? Tri Star Electricals traces and repairs electrical faults in Gweru, Kwekwe, Zvishavane, Bulawayo and Harare.',
    primary: 'electrical fault finding Zimbabwe', secondary: ['electrician Gweru', 'electrical repairs Bulawayo', 'breaker keeps tripping', 'short circuit repair', 'earth leakage fault'],
    lead: 'A breaker that keeps tripping, sockets that have stopped working, a burning smell at the distribution board or power lost in one part of the house are faults that should be traced properly, not guessed at. Tri Star Electricals traces and repairs electrical faults in homes and businesses in Gweru, Kwekwe, Zvishavane, Bulawayo and Harare.',
    list: ['Circuit and earth-leakage fault tracing', 'Breaker, RCD and isolator replacement', 'Burnt terminal and socket repair', 'Safety and voltage verification'],
    when: ['A breaker or earth-leakage (RCD) switch trips repeatedly or immediately after you reset it', 'Part of the house or one circuit has no power', 'Lights flicker, dim or buzz', 'A socket, switch or breaker feels warm, looks discoloured or smells burnt', 'You feel a tingle from an appliance or metal fitting. Switch off at the main and call us straight away'],
    time: 'Same-day dispatch for urgent diagnostics', timeNote: 'Subject to your location and our schedule.',
    faq: [
      ['Why does my breaker keep tripping?', 'The usual causes are an overloaded circuit, a short circuit, an earth leakage from a faulty appliance or damp wiring, or an ageing breaker. Our guide on <a href="/guides/why-does-my-circuit-breaker-keep-tripping">why a circuit breaker keeps tripping</a> explains how to tell them apart.'],
      ['Can I just keep resetting it?', 'Reset it once after unplugging appliances on that circuit. If it trips again straight away, leave it off and call an electrician. Repeatedly forcing a tripping breaker back on can overheat wiring.'],
      ['How is the repair priced?', 'Message or call us with what is happening and where you are. Prices are confirmed in a written quote after a site visit, and quotations are free.']
    ],
    related: ['house-wiring-rewiring', 'db-board-installations'], guides: ['why-does-my-circuit-breaker-keep-tripping', 'signs-your-house-needs-rewiring']
  },
  {
    slug: 'house-wiring-rewiring', short: 'House Wiring & Rewiring', h1: 'House wiring and rewiring',
    title: 'House Wiring & Rewiring in Zimbabwe | Tri Star Electricals',
    desc: 'New-build house wiring, full rewiring of older homes, neat conduit and tubing, labelled circuits. Residential and commercial in Gweru, Kwekwe, Zvishavane, Bulawayo and Harare.',
    primary: 'house wiring Zimbabwe', secondary: ['house rewiring Gweru', 'electrical tubing Zimbabwe', 'electrician Harare', 'commercial wiring Bulawayo', 'conduit wiring'],
    lead: 'Good wiring is invisible when it is done well: neat conduit, clearly labelled circuits and enough sockets where you actually need them. Tri Star Electricals wires new houses and extensions and rewires older homes and commercial premises across Gweru, Kwekwe, Zvishavane, Bulawayo and Harare.',
    list: ['New-build conduit and cable layout', 'Full rewiring and ageing cable replacement', 'Dedicated circuits for stove, geyser and sockets', 'Clear circuit identification and testing'],
    when: ['You are building a house, cottage, shop or extension', 'The wiring is old, brittle or has too few sockets', 'You are adding a stove, geyser, borehole pump or air-conditioner and need a dedicated circuit', 'Your breakers trip regularly and the cause is the installation itself', 'You are preparing a property for solar or inverter backup'],
    time: 'Programme tailored to the project', timeNote: 'Residential and commercial. Timing depends on the size of the building.',
    faq: [
      ['How do I know if my house needs rewiring?', 'Brittle or cracked insulation, burnt smells, warm sockets, no earth, and constant tripping are warning signs. See our guide on <a href="/guides/signs-your-house-needs-rewiring">signs your house needs rewiring</a>.'],
      ['Do you supply the materials or only the labour?', 'Both options are available: Fix &amp; Supply (with a discount) or labour only. You choose when you ask for a quote.'],
      ['Do you also do electrical tubing and conduit?', 'Yes. Neat, safe electrical tubing (conduit) is part of every wiring job, for new builds and rewires.']
    ],
    related: ['db-board-installations', 'electrical-fault-finding-repairs'], guides: ['signs-your-house-needs-rewiring', 'why-does-my-circuit-breaker-keep-tripping']
  },
  {
    slug: 'db-board-installations', short: 'DB Board Installations', h1: 'Distribution (DB) board installations and upgrades',
    title: 'DB Board Installation & Upgrades | Tri Star Electricals',
    desc: 'Neat, labelled distribution board installation and upgrades with breakers, surge protection and changeover switches. Serving Gweru, Kwekwe, Zvishavane, Bulawayo and Harare.',
    primary: 'DB board installation Zimbabwe', secondary: ['distribution board upgrade', 'surge protection', 'changeover switch installation', 'electrician Kwekwe', 'inverter changeover'],
    lead: 'The distribution board (DB board) is the heart of your electrical installation. Tri Star Electricals assembles, upgrades and tidies distribution boards so every circuit is protected, labelled and easy to understand, in homes and businesses in Gweru, Kwekwe, Zvishavane, Bulawayo and Harare.',
    list: ['Distribution board assembly and tidy dressing', 'Main switch, breakers and surge protection', 'Generator / inverter changeover readiness', 'Circuit labelling and load balance'],
    when: ['Your DB board is crowded, untidy or has unlabelled circuits', 'You want surge protection for appliances and electronics', 'You are adding circuits and the board is full', 'You run a generator or inverter and need a safe changeover', 'You are installing solar and need the board prepared for it'],
    time: 'Typically a one-day install', timeNote: 'Larger commercial boards can take longer.',
    faq: [
      ['What is a DB board?', 'It is the box that receives power from the supply and splits it into protected circuits for lights, sockets, the geyser and the stove. Breakers in it protect each circuit.'],
      ['Why do I need a changeover switch with a generator or inverter?', 'A changeover switch isolates your house from the grid while a generator or inverter is feeding it. Without proper isolation, power can flow back into the supply, which is dangerous.'],
      ['Can you tidy and label my existing board?', 'Yes. Clean dressing and clear circuit labelling are part of our DB board work.']
    ],
    related: ['house-wiring-rewiring', 'solar-installations-repairs'], guides: ['why-does-my-circuit-breaker-keep-tripping', 'what-size-solar-system-do-i-need']
  },
  {
    slug: 'led-lighting-installations', short: 'LED Lighting Installations', h1: 'LED lighting design and installation',
    title: 'LED Lighting & Light Design | Tri Star Electricals',
    desc: 'Recessed LED panels, ceiling coves, chandeliers and outdoor security lighting, designed and installed in Gweru, Kwekwe, Zvishavane, Bulawayo and Harare.',
    primary: 'LED lighting installation Zimbabwe', secondary: ['ceiling lights installation', 'recessed LED panel lights', 'chandelier installation', 'security floodlights', 'lighting design Harare'],
    lead: 'Lighting changes how a room looks and feels. Tri Star Electricals designs and installs recessed LED panels, strip-lit ceiling coves, chandeliers and feature lights inside, and motion and security floodlights outside, for homes and businesses in Gweru, Kwekwe, Zvishavane, Bulawayo and Harare.',
    list: ['Recessed LED panel and strip lighting', 'Chandelier, pendant and feature lights', 'Motion and security floodlights', 'Warm / cool lighting layout advice'],
    when: ['You are finishing a new ceiling or renovating a room', 'You want to replace old fittings with energy-saving LEDs', 'You want a chandelier or feature light fitted safely', 'You need outdoor lighting for security', 'You want advice on warm or cool light and where to place fittings'],
    time: 'Usually one to two days', timeNote: 'Depends on the number of fittings and ceiling type.',
    faq: [
      ['Warm or cool white light?', 'Warm light suits living rooms and bedrooms; cooler light suits kitchens, workspaces and outdoor security. We advise on the layout when we visit.'],
      ['Can LED panels go into an existing ceiling?', 'In most ceilings this is possible. We confirm the ceiling type and access during the site visit before quoting.'],
      ['Do you install security floodlights?', 'Yes, including motion-activated floodlights for yards, driveways and entrances.']
    ],
    related: ['house-wiring-rewiring', 'db-board-installations'], guides: ['signs-your-house-needs-rewiring']
  },
  {
    slug: 'solar-installations-repairs', short: 'Solar Installations & Repairs', h1: 'Solar system installation and repairs',
    title: 'Solar Installation & Repairs in Zimbabwe | Tri Star Electricals',
    desc: 'Solar panel mounting, inverter and battery wiring, servicing and faulty-system repairs. Fix & Supply options in Gweru, Kwekwe, Zvishavane, Bulawayo and Harare.',
    primary: 'solar installation Zimbabwe', secondary: ['solar installers Gweru', 'solar system repairs', 'inverter and battery installation', 'solar panels Harare', 'solar installation Bulawayo'],
    lead: 'Tri Star Electricals installs complete solar systems and repairs faulty ones: panels mounted on the roof, DC and AC cabling, the inverter and the lithium battery bank wired and protected, so your home or business keeps power when the grid does not. We work in Gweru, Kwekwe, Zvishavane, Bulawayo and Harare.',
    list: ['Solar PV array mounting and DC/AC cabling', 'Inverter and battery bank integration', 'Faulty solar system diagnostics and repairs', 'Fix & Supply discount options'],
    when: ['You want backup power for lights, TV, fridge and internet during power cuts', 'You want to cut your electricity bill', 'Your existing solar system has stopped charging, is not powering your load or keeps tripping', 'You need to add panels or batteries to an existing system', 'You want a system that is mounted and wired neatly and safely'],
    time: 'Typically one to three days', timeNote: 'Depends on system size and roof access.',
    faq: [
      ['How much does a solar system cost?', 'Our complete packages are listed on the <a href="/services/solar-packages">solar packages page</a>, from 3.6kVA to 16kVA, with indicative prices in US dollars. Our <a href="/guides/how-much-does-a-solar-system-cost-in-zimbabwe">solar cost guide</a> explains what drives the price.'],
      ['What size system do I need?', 'It depends on what you want to run and for how long. See <a href="/guides/what-size-solar-system-do-i-need">what size solar system do I need</a>, or message us and we will size it after a site visit.'],
      ['Can you repair a system someone else installed?', 'Yes. We diagnose and repair faulty solar systems, including inverter, battery and wiring problems.']
    ],
    related: ['solar-packages', 'solar-geyser-installations'], guides: ['how-much-does-a-solar-system-cost-in-zimbabwe', 'what-size-solar-system-do-i-need']
  },
  {
    slug: 'solar-geyser-installations', short: 'Solar Geyser Installations & Repairs', h1: 'Solar geyser installation and repairs',
    title: 'Solar Geyser Installation & Repairs | Tri Star Electricals',
    desc: 'Roof-mounted solar geyser installation, element, thermostat and valve repairs and leak checks in Gweru, Kwekwe, Zvishavane, Bulawayo and Harare. Fix & Supply options.',
    primary: 'solar geyser installation Zimbabwe', secondary: ['solar geyser repairs', 'solar geyser Bulawayo', 'solar geyser Harare', 'geyser element replacement', 'solar water heater installation'],
    lead: 'Heating water is one of the biggest electricity uses in many homes. Tri Star Electricals installs roof-mounted solar geysers and repairs existing ones, including elements, thermostats, valves and leaks, for homes and businesses in Gweru, Kwekwe, Zvishavane, Bulawayo and Harare.',
    list: ['Roof-mounted solar geyser installation', 'Hot/cold plumbing and thermal insulation', 'Controller, valve and element repairs', 'Fix & Supply discount packages'],
    when: ['You want to move hot water off the grid or off your inverter', 'Your geyser takes long to heat, does not heat, or the element has failed', 'A thermostat, valve or controller needs replacing', 'You can see a leak or dripping from the geyser or pipes', 'You want existing hot and cold pipework insulated properly'],
    time: 'Same-day or next-day for most jobs', timeNote: 'Subject to parts and access.',
    faq: [
      ['Solar geyser or electric geyser?', 'See our comparison: <a href="/guides/solar-geyser-vs-electric-geyser">solar geyser vs electric geyser</a>.'],
      ['Do you repair geyser elements and thermostats?', 'Yes. Element, thermostat, valve and controller repairs and leak checks are part of this service.'],
      ['Can you supply the geyser as well?', 'Yes, through our Fix &amp; Supply packages, or we can fit one you already have (labour only).']
    ],
    related: ['solar-installations-repairs', 'solar-packages'], guides: ['solar-geyser-vs-electric-geyser']
  }
];

const GUIDES = [
  {
    slug: 'how-much-does-a-solar-system-cost-in-zimbabwe', title: 'Solar System Cost in Zimbabwe: Price Guide | Tri Star Electricals',
    h1: 'How much does a solar system cost in Zimbabwe?',
    desc: 'What a complete home solar system costs in Zimbabwe, what drives the price, and what to check before you buy. With indicative Tri Star package prices from 3.6kVA to 16kVA.',
    service: 'solar-installations-repairs', serviceName: 'solar installation', primary: 'how much does a solar system cost in Zimbabwe',
    body: () => `
<p>The honest answer is that it depends on what you want to run, for how long, and what is in the quote. A small system for lights, TV, fridge and internet costs far less than one that also carries a borehole pump or air-conditioning. This guide explains what drives the price so you can compare quotes properly.</p>
<h2>What Tri Star's complete packages cost</h2>
<p>These are our indicative installed prices in US dollars as at ${DATE.split('-').reverse().join('/')}. They are confirmed in a written quote after a site visit, and they change, so check the <a href="/services/solar-packages">solar packages page</a> for the current list.</p>
${pkgTable()}
<p>Every system includes mounting, cables, a protection kit and installation.</p>
<h2>What drives the price</h2>
<ul>
<li><strong>Inverter size (kVA).</strong> This sets how much you can run at the same time.</li>
<li><strong>Battery capacity and type.</strong> Lithium batteries cost more than lead-acid but are lighter and last longer. Battery voltage and capacity decide how long you can run after sunset.</li>
<li><strong>Number and wattage of panels.</strong> Our packages use 550W panels; the panel count decides how quickly the batteries recharge and how much you can run in the day.</li>
<li><strong>Installation.</strong> Roof type, cable length, distance between the roof, inverter and DB board, and the protection fitted all affect labour and materials.</li>
</ul>
<h2>What to check before you accept any quote</h2>
<ul>
<li>Is mounting, cabling, protection (breakers, surge, isolators) and installation included, or priced separately?</li>
<li>What are the exact inverter model, battery capacity and panel wattage and count?</li>
<li>What warranty applies to each part, and is it in writing?</li>
<li>Who will do the installation, and will they fix faults after the job?</li>
</ul>
<h2>Where to start</h2>
<p>Work out what you want to run first. Our guide on <a href="/guides/what-size-solar-system-do-i-need">what size solar system you need</a> shows how. Then send us the list and your location and we will recommend a package.</p>`
  },
  {
    slug: 'what-size-solar-system-do-i-need', title: 'What Size Solar System Do I Need? Sizing Guide | Tri Star',
    h1: 'What size solar system do I need for my house?',
    desc: 'A simple way to size a home solar system: list your appliances, find your peak load and daily energy use, then choose inverter, battery and panels to match.',
    service: 'solar-installations-repairs', serviceName: 'solar installation', primary: 'what size solar system do I need',
    body: () => `
<p>Solar systems are sized around three things: how much you run at the same time (inverter size), how much energy you use per day (battery and panels), and how long you need power after sunset. Here is a simple way to estimate them. We always confirm the final size after a site visit.</p>
<h2>Step 1: list what you want to run</h2>
<p>Write down each appliance and its power in watts (it is on the label). Typical values are only a guide:</p>
<div class="tbl"><table><thead><tr><th>Appliance</th><th>Typical power</th></tr></thead><tbody>
<tr><td>LED light bulb</td><td>5 to 12 W</td></tr>
<tr><td>TV</td><td>60 to 150 W</td></tr>
<tr><td>Wi-Fi router</td><td>10 to 20 W</td></tr>
<tr><td>Fridge / freezer (running)</td><td>100 to 200 W</td></tr>
<tr><td>Laptop</td><td>50 to 65 W</td></tr>
<tr><td>Microwave</td><td>1,000 to 1,500 W</td></tr>
<tr><td>Kettle</td><td>1,800 to 2,200 W</td></tr>
<tr><td>Borehole pump</td><td>750 to 1,500 W</td></tr>
<tr><td>Electric geyser</td><td>3,000 W</td></tr>
</tbody></table></div>
<h2>Step 2: find your peak load</h2>
<p>Add up the appliances you might run at the same moment. This tells you the inverter size you need. Heavy heating appliances such as geysers, stoves and kettles use a lot of power, so they have the biggest effect on the size and cost of the system.</p>
<h2>Step 3: estimate daily energy</h2>
<p>Multiply each appliance's watts by the hours it runs per day, and add them up. Divide by 1,000 to get kilowatt-hours (kWh). This decides how much battery you need to run through the evening and night, and how many panels you need to recharge it. Our panels are 550W, so each panel adds 0.55kWp of generating capacity.</p>
<h2>Step 4: match a package</h2>
<p>As a rough starting point, smaller systems such as the 3.6kVA and 4kVA packages suit lights, TV, internet and a fridge. Larger systems suit more appliances running together. See all sizes, panels, batteries and indicative prices on the <a href="/services/solar-packages">solar packages page</a>.</p>
<h2>Keep hot water off the inverter</h2>
<p>If you can, heat water with a solar geyser instead of the inverter. It leaves the batteries for lights and electronics. Read <a href="/guides/solar-geyser-vs-electric-geyser">solar geyser vs electric geyser</a>.</p>`
  },
  {
    slug: 'why-does-my-circuit-breaker-keep-tripping', title: 'Why Does My Circuit Breaker Keep Tripping? | Tri Star Electricals',
    h1: 'Why does my circuit breaker keep tripping?',
    desc: 'The common reasons a breaker or earth-leakage switch keeps tripping, what you can safely check yourself, and when to stop and call an electrician.',
    service: 'electrical-fault-finding-repairs', serviceName: 'electrical fault finding', primary: 'breaker keeps tripping',
    body: () => `
<p>A breaker trips to protect the wiring. When it keeps tripping, something is wrong, and the answer is to find the cause, not to keep resetting it.</p>
<h2>The usual causes</h2>
<ul>
<li><strong>Overload.</strong> Too many or too heavy appliances on one circuit, such as a kettle, heater and microwave together. The breaker usually trips after a while.</li>
<li><strong>Short circuit.</strong> Live and neutral touch, often in a damaged cable, socket or appliance. The breaker trips immediately.</li>
<li><strong>Earth leakage.</strong> Current leaks to earth through a faulty appliance, damp wiring or damaged insulation. This usually trips the earth-leakage (RCD) switch.</li>
<li><strong>Loose or burnt connections.</strong> They heat up and can cause tripping, buzzing or a burning smell.</li>
<li><strong>An ageing breaker.</strong> Old breakers can trip below their rating.</li>
</ul>
<h2>What you can safely check</h2>
<ol>
<li>Switch off and unplug everything on the circuit that tripped.</li>
<li>Reset the breaker once. If it stays on, plug appliances back in one at a time. The one that trips it is the likely culprit, or the circuit is overloaded.</li>
<li>If it trips straight away with nothing plugged in, the problem is in the wiring. Leave it off.</li>
</ol>
<h2>What not to do</h2>
<ul>
<li>Do not hold the breaker on, tape it, or replace it with a bigger one. The breaker is sized to protect the cable.</li>
<li>Do not open the DB board or sockets unless you are qualified.</li>
<li>Do not ignore a burning smell, a hot socket or a tingle from a metal fitting. Switch off at the main and get an electrician.</li>
</ul>
<h2>When to call us</h2>
<p>If it trips again immediately, you cannot find the appliance, or you see burn marks or smell burning, a proper fault trace is needed. Our team traces and repairs these faults; see <a href="/services/electrical-fault-finding-repairs">electrical fault finding and repairs</a>. If breakers trip across the whole house because the installation is old, <a href="/services/db-board-installations">a DB board upgrade</a> or <a href="/services/house-wiring-rewiring">rewiring</a> may be the lasting fix.</p>`
  },
  {
    slug: 'signs-your-house-needs-rewiring', title: 'Signs Your House Needs Rewiring | Tri Star Electricals',
    h1: 'Signs your house needs rewiring',
    desc: 'Warning signs that wiring is ageing or unsafe: tripping, warm sockets, burnt smells, brittle insulation and too few sockets. What rewiring involves and when to act.',
    service: 'house-wiring-rewiring', serviceName: 'house wiring and rewiring', primary: 'does my house need rewiring',
    body: () => `
<p>Wiring does not last forever. Insulation hardens and cracks with age and heat, connections loosen, and the house is asked to power far more than it was built for. These are the signs it is time to have the installation checked.</p>
<h2>Warning signs</h2>
<ul>
<li><strong>Frequent tripping</strong> of breakers or the earth-leakage switch.</li>
<li><strong>Warm, discoloured or crackling sockets and switches.</strong></li>
<li><strong>A burning or hot-plastic smell</strong> near sockets or the DB board.</li>
<li><strong>Flickering or dimming lights</strong> when appliances start.</li>
<li><strong>Brittle, cracked or exposed cable insulation</strong> where you can see it, for example in the roof space.</li>
<li><strong>Too few sockets</strong>, so the house relies on multi-plug extensions.</li>
<li><strong>No earth connection</strong> or old-style fittings and fuse boxes.</li>
<li><strong>Tingles or small shocks</strong> from appliances or taps. Switch off and call an electrician at once.</li>
</ul>
<h2>What rewiring involves</h2>
<p>An electrician assesses the installation, plans the circuits (lights, sockets, and dedicated circuits for the stove and geyser), runs new cable in conduit, fits a new or upgraded DB board with proper protection, and labels and tests every circuit. Conduit can be chased into walls or run on the surface; the right choice depends on the building.</p>
<h2>Next step</h2>
<p>You do not have to rewire the whole house at once. A site visit tells you what is urgent and what can wait. See <a href="/services/house-wiring-rewiring">house wiring and rewiring</a> or <a href="/services/electrical-fault-finding-repairs">electrical fault finding</a> if you are not sure where the problem is.</p>`
  },
  {
    slug: 'solar-geyser-vs-electric-geyser', title: 'Solar Geyser vs Electric Geyser: Which to Choose? | Tri Star',
    h1: 'Solar geyser vs electric geyser: which should you choose?',
    desc: 'How solar and electric geysers differ, what each costs to run, and which suits your home. A plain comparison from an installer.',
    service: 'solar-geyser-installations', serviceName: 'solar geyser installation', primary: 'solar geyser vs electric geyser',
    body: () => `
<p>Heating water is one of the biggest electricity uses in many homes, so the geyser you choose matters.</p>
<h2>How they work</h2>
<p><strong>Electric geyser.</strong> An element inside the tank heats the water using electricity, controlled by a thermostat. It works day and night but draws a lot of power while heating.</p>
<p><strong>Solar geyser.</strong> A roof-mounted collector heats the water using the sun, so little or no electricity is needed on a sunny day. Many installations keep an electric element as backup for cloudy days.</p>
<h2>Comparing them</h2>
<div class="tbl"><table><thead><tr><th></th><th>Solar geyser</th><th>Electric geyser</th></tr></thead><tbody>
<tr><td>Running cost</td><td>Low, the sun does most of the heating</td><td>Higher, heating uses a lot of electricity</td></tr>
<tr><td>Upfront cost</td><td>Higher</td><td>Lower</td></tr>
<tr><td>During power cuts</td><td>Keeps heating water in sunshine</td><td>Needs power to heat</td></tr>
<tr><td>Installation</td><td>Roof mounting, plumbing and insulation</td><td>Simpler, inside the roof space</td></tr>
<tr><td>Load on a solar inverter</td><td>Takes hot water off the inverter</td><td>Heavy load for batteries and inverter</td></tr>
</tbody></table></div>
<h2>Which one should you choose?</h2>
<p>If you are putting in solar power, moving hot water to a solar geyser usually frees the batteries and inverter for lights, fridge and electronics. If budget is tight or the roof is unsuitable, a well-installed and well-insulated electric geyser can still work; insulating the geyser and the hot-water pipes cuts heat loss in either case.</p>
<p>We install roof-mounted solar geysers and repair elements, thermostats, valves and leaks. See <a href="/services/solar-geyser-installations">solar geyser installation and repairs</a>.</p>`
  }
];

/* ------------------------------ templates ------------------------------ */
function pkgTable() {
  const rows = pkgs.map(p => `<tr data-kva="${esc(p.kva)}"><td><strong>${esc(p.kva)}kVA</strong></td><td>${p.panels} × 550W (${kwp(p.panels)}kWp)</td><td>${esc(p.inverter)}</td><td>${esc(p.battery)}</td><td class="num">$${p.price.toLocaleString('en-US')}</td></tr>`).join('');
  return `<div class="tbl"><table id="pkgTable"><thead><tr><th>System</th><th>Solar panels</th><th>Inverter</th><th>Battery</th><th>Installed price (USD)</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

const FAV = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M16 2 28 9v14l-12 7L4 23V9z' fill='%231747c9'/%3E%3Cpath d='M16 8v8m0 0-6 5m6-5 6 5' stroke='%23fff' stroke-width='2.2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E";
const MARK = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M16 2.5 28 9.3v13.4L16 29.5 4 22.7V9.3z"/><path d="M16 8.5v7.5M16 16l-6 5.2M16 16l6 5.2"/><circle cx="16" cy="8.5" r="1.6" fill="currentColor"/><circle cx="10" cy="21.2" r="1.6" fill="currentColor"/><circle cx="22" cy="21.2" r="1.6" fill="currentColor"/></svg>';

const svcBySlug = Object.fromEntries(SERVICES.map(s => [s.slug, s]));
const guideBySlug = Object.fromEntries(GUIDES.map(g => [g.slug, g]));
const bizId = BASE + '/#business';

function crumbsLd(items) {
  return { '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it[0], item: BASE + it[1] })) };
}
function shell({ path: p, title, desc, h1, crumbs, bodyHtml, ld, type = 'website' }) {
  const url = BASE + p;
  const graph = { '@context': 'https://schema.org', '@graph': [crumbsLd(crumbs), ...ld] };
  const crumbHtml = crumbs.map((c, i) => i === crumbs.length - 1 ? `<span aria-current="page">${esc(c[0])}</span>` : `<a href="${c[1]}">${esc(c[0])}</a>`).join(' <span aria-hidden="true">/</span> ');
  return `<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="${type}"><meta property="og:site_name" content="${NAME}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${OG}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${OG}"><meta name="theme-color" content="#f3f6fc"><link rel="icon" href="${FAV}"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/luxe.css"><link rel="stylesheet" href="/seo.css"><script>try{var t=localStorage.getItem('ts-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){}</script><script type="application/ld+json">${JSON.stringify(graph)}</script></head><body><header class="nav"><a class="brand" href="/" aria-label="${NAME} home"><span class="mark">${MARK}</span><span class="brand-name"><b>Tri Star</b><i>Electricals</i></span></a><nav class="links" aria-label="Primary"><a href="/#services">Services</a><a href="/services/solar-packages">Solar packages</a><a href="/guides">Guides</a><a href="/service-areas">Areas</a></nav><div class="nav-actions"><a class="btn btn-sm btn-primary" href="${wa('Hello Tri Star Electricals, I would like a free quote.')}">Get a quote</a></div></header><main class="page"><div class="wrap prose"><nav class="crumbs" aria-label="Breadcrumb">${crumbHtml}</nav><h1>${esc(h1)}</h1>${bodyHtml}</div></main>${footer()}</body></html>
`;
}
function ctaCard(topic) {
  return `<section class="cta glass"><h2>Request a free quote</h2><p>Tell us what you need and where you are. Quotations are free and prices are confirmed in writing after a site visit.</p><div class="cta-row"><a class="btn btn-primary" href="${wa('Hello Tri Star Electricals, I would like a free quote for: ' + topic + '.')}">Quote on WhatsApp</a>${PHONES.map(p => `<a class="btn btn-glass" href="tel:${p[1]}">Call ${p[0]}</a>`).join('')}</div></section>`;
}
function footer() {
  const sv = SERVICES.map(s => `<li><a href="/services/${s.slug}">${esc(s.short)}</a></li>`).join('');
  const gd = GUIDES.map(g => `<li><a href="/guides/${g.slug}">${esc(g.h1.replace(/\?$/, ''))}</a></li>`).join('');
  return `<footer class="foot"><div class="wrap seo-foot"><div><h3>Services</h3><ul>${sv}<li><a href="/services/solar-packages">Solar system packages</a></li></ul></div><div><h3>Guides</h3><ul>${gd}</ul></div><div><h3>${NAME}</h3><ul><li><a href="/">Home</a></li><li><a href="/service-areas">Areas we serve</a></li><li><a href="${wa('Hello Tri Star Electricals, I would like a free quote.')}">WhatsApp ${PHONES[0][0]}</a></li>${PHONES.map(p => `<li><a href="tel:${p[1]}">Call ${p[0]}</a></li>`).join('')}</ul></div><p class="legal">© 2026 ${LEGAL}. Prices are indicative, in US dollars, and confirmed in a written quote after a site visit.</p></div></footer>`;
}
const areaLd = ALL_AREAS.map(a => ({ '@type': 'City', name: a, containedInPlace: { '@type': 'Country', name: 'Zimbabwe' } }));
const relLinks = (s) => `<section><h2>Related services</h2><ul class="links-list">${s.related.map(r => `<li><a href="/services/${r}">${esc(r === 'solar-packages' ? 'Solar system packages' : svcBySlug[r].short)}</a></li>`).join('')}</ul>${s.guides.length ? `<h2>Helpful guides</h2><ul class="links-list">${s.guides.map(g => `<li><a href="/guides/${g}">${esc(guideBySlug[g].h1)}</a></li>`).join('')}</ul>` : ''}</section>`;

/* ------------------------------ page builders ------------------------------ */
const pages = []; // [path, lastmod, priority, changefreq]
function write(rel, html) { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); }

for (const s of SERVICES) {
  const p = `/services/${s.slug}`;
  const body = `<p class="lead">${s.lead}</p>
<section><h2>What we do</h2><ul class="tick">${s.list.map(i => `<li>${esc(i)}</li>`).join('')}</ul><p class="meta"><strong>${esc(s.time)}.</strong> ${esc(s.timeNote)}</p></section>
<section><h2>When you need this</h2><ul>${s.when.map(i => `<li>${esc(i)}</li>`).join('')}</ul></section>
<section><h2>How it works</h2><ol><li>Message or call us with your location and a short description (photos help).</li><li>We arrange a site visit where needed.</li><li>You receive a written quote. Quotations are free.</li><li>We do the work, tidy up and explain what was done.</li></ol></section>
<section><h2>Where we work</h2><p>We serve ${CITIES.slice(0, -1).join(', ')} and ${CITIES.at(-1)}, plus Lower Gwelo and surrounding areas. See <a href="/service-areas">all areas we serve</a>.</p></section>
<section><h2>Common questions</h2>${s.faq.map(q => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</section>
${ctaCard(s.short)}${relLinks(s)}`;
  write(p.slice(1) + '.html', shell({
    path: p, title: s.title, desc: s.desc, h1: s.h1,
    crumbs: [['Home', '/'], ['Services', '/#services'], [s.short, p]], bodyHtml: body,
    ld: [{ '@type': 'Service', '@id': BASE + p + '#service', name: s.short, serviceType: s.short, description: s.desc, url: BASE + p, provider: { '@id': bizId }, areaServed: areaLd }]
  }));
  pages.push([p, DATE, '0.9', 'monthly']);
}

// solar packages
{
  const p = '/services/solar-packages';
  const title = 'Solar System Packages & Prices Zimbabwe | Tri Star Electricals';
  const desc = 'Complete solar systems from 3.6kVA to 16kVA: panels, inverter, lithium battery and installation. Indicative USD prices. Gweru, Kwekwe, Zvishavane, Bulawayo, Harare.';
  const body = `<p class="lead">Complete solar systems installed by Tri Star Electricals: inverter, lithium battery, 550W solar panels, mounting, cables, protection kit and installation. Choose a size below, or message us and we will recommend one.</p>
<section><h2>Packages and indicative prices</h2>${pkgTable()}<p class="meta">Prices are indicative, in US dollars, and confirmed in a written quote after a site visit. Panel output is shown as panels × 550W. Included in every system: mounting, cables, protection kit and installation.</p></section>
<section><h2>Choosing a size</h2><p>Smaller packages suit lights, TV, internet and a fridge; larger ones carry more appliances at once. The right size depends on what you run and when. Read <a href="/guides/what-size-solar-system-do-i-need">what size solar system do I need</a> and <a href="/guides/how-much-does-a-solar-system-cost-in-zimbabwe">how much a solar system costs in Zimbabwe</a>.</p></section>
<section><h2>Fix &amp; Supply or labour only</h2><p>We offer Fix &amp; Supply (with a discount) as well as labour-only work. We also repair faulty solar systems; see <a href="/services/solar-installations-repairs">solar installation and repairs</a>.</p></section>
<section><h2>Where we install</h2><p>Gweru, Kwekwe, Zvishavane, Bulawayo, Harare, Lower Gwelo and surrounding areas. See <a href="/service-areas">areas we serve</a>.</p></section>
${ctaCard('a solar system package')}
<section><h2>Related</h2><ul class="links-list"><li><a href="/services/solar-installations-repairs">Solar installation and repairs</a></li><li><a href="/services/solar-geyser-installations">Solar geyser installation and repairs</a></li><li><a href="/guides/solar-geyser-vs-electric-geyser">Solar geyser vs electric geyser</a></li></ul></section>
<script>fetch('/api/content').then(function(r){return r.ok?r.json():null}).then(function(c){if(!c||!Array.isArray(c.packages)||!c.packages.length)return;var f=function(n){var v=n*.55;return Number.isInteger(v)?String(v):v.toFixed(2).replace(/0$/,'')};var e=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(x){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]})};var b=document.querySelector('#pkgTable tbody');if(!b)return;b.innerHTML=c.packages.map(function(p){return '<tr><td><strong>'+e(p.kva)+'kVA</strong></td><td>'+p.panels+' × 550W ('+f(p.panels)+'kWp)</td><td>'+e(p.inverter)+'</td><td>'+e(p.battery)+'</td><td class="num">$'+Number(p.price).toLocaleString('en-US')+'</td></tr>'}).join('')}).catch(function(){});</script>`;
  write(p.slice(1) + '.html', shell({
    path: p, title, desc, h1: 'Solar system packages and prices', crumbs: [['Home', '/'], ['Services', '/#services'], ['Solar system packages', p]], bodyHtml: body,
    ld: [{ '@type': 'Service', '@id': BASE + p + '#service', name: 'Complete solar system packages', serviceType: 'Solar system installation', description: desc, url: BASE + p, provider: { '@id': bizId }, areaServed: areaLd }]
  }));
  pages.push([p, DATE, '0.9', 'weekly']);
}

// guides
for (const g of GUIDES) {
  const p = `/guides/${g.slug}`;
  const sv = svcBySlug[g.service];
  const body = `<p class="meta">By ${NAME} · Updated ${DATE.split('-').reverse().join('/')}</p>${g.body()}
${ctaCard(g.serviceName)}<section><h2>Related</h2><ul class="links-list"><li><a href="/services/${g.service}">${esc(sv.short)}</a></li><li><a href="/guides">All guides</a></li></ul></section>`;
  write(p.slice(1) + '.html', shell({
    path: p, title: g.title, desc: g.desc, h1: g.h1, type: 'article',
    crumbs: [['Home', '/'], ['Guides', '/guides'], [g.h1.replace(/\?$/, ''), p]], bodyHtml: body,
    ld: [{ '@type': 'Article', headline: g.h1, description: g.desc, datePublished: DATE, dateModified: DATE, image: OG, mainEntityOfPage: BASE + p, author: { '@type': 'Organization', name: LEGAL, '@id': bizId }, publisher: { '@id': bizId } }]
  }));
  pages.push([p, DATE, '0.7', 'monthly']);
}

// guides index
{
  const p = '/guides';
  const title = 'Electrical & Solar Guides for Zimbabwe | Tri Star Electricals';
  const desc = 'Plain answers to common questions: solar system cost and sizing, tripping breakers, rewiring and solar geysers. From Tri Star Electricals.';
  const body = `<p class="lead">Practical answers to questions we hear before a quote, written by the team that does the work.</p><div class="card-list">${GUIDES.map(g => `<article class="glass"><h2><a href="/guides/${g.slug}">${esc(g.h1)}</a></h2><p>${esc(g.desc)}</p><a href="/guides/${g.slug}">Read the guide</a></article>`).join('')}</div>${ctaCard('an electrical or solar job')}`;
  write('guides.html', shell({ path: p, title, desc, h1: 'Electrical and solar guides', crumbs: [['Home', '/'], ['Guides', p]], bodyHtml: body, ld: [{ '@type': 'CollectionPage', name: 'Electrical and solar guides', url: BASE + p, description: desc, isPartOf: { '@id': BASE + '/#website' } }] }));
  pages.push([p, DATE, '0.6', 'monthly']);
}

// service areas
{
  const p = '/service-areas';
  const title = 'Electrician & Solar Installer: Areas We Serve | Tri Star';
  const desc = 'Tri Star Electricals serves Gweru, Kwekwe, Zvishavane, Bulawayo, Harare and Lower Gwelo with wiring, fault finding, DB boards, LED lighting, solar systems and solar geysers.';
  const per = {
    Gweru: 'Electrical wiring, repairs and solar installations for homes and businesses in Gweru.',
    Kwekwe: 'Electricians for house wiring, fault finding, DB boards and solar in Kwekwe.',
    Zvishavane: 'Electrical and solar services in Zvishavane, from fault repairs to full solar systems.',
    Bulawayo: 'Wiring, LED lighting, solar systems and solar geysers for Bulawayo homes and businesses.',
    Harare: 'Electrical installations, repairs and solar systems for homes and businesses in Harare.'
  };
  const body = `<p class="lead">We serve homes and businesses in Gweru, Kwekwe, Zvishavane, Bulawayo and Harare, plus Lower Gwelo and surrounding areas. Message or call us with your location and we will confirm availability and arrange a site visit.</p>
${CITIES.map(c => `<section id="${c.toLowerCase()}"><h2>${c}</h2><p>${per[c]} Ask for a free quote on <a href="/services/electrical-fault-finding-repairs">fault finding</a>, <a href="/services/house-wiring-rewiring">wiring</a>, <a href="/services/solar-installations-repairs">solar installation</a> or any of our <a href="/#services">other services</a>.</p></section>`).join('')}
<section id="lower-gwelo"><h2>Lower Gwelo and surrounding areas</h2><p>We also work in Lower Gwelo and nearby areas. Tell us where you are when you contact us.</p></section>
${ctaCard('an electrical or solar job (please include your area)')}
<section><h2>Our services</h2><ul class="links-list">${SERVICES.map(s => `<li><a href="/services/${s.slug}">${esc(s.short)}</a></li>`).join('')}<li><a href="/services/solar-packages">Solar system packages</a></li></ul></section>`;
  write('service-areas.html', shell({ path: p, title, desc, h1: 'Areas we serve', crumbs: [['Home', '/'], ['Areas we serve', p]], bodyHtml: body, ld: [{ '@type': 'WebPage', name: 'Areas we serve', url: BASE + p, description: desc, about: { '@id': bizId } }] }));
  pages.push([p, DATE, '0.8', 'monthly']);
}

/* ------------------------------ sitemap, robots ------------------------------ */
const urls = [['/', DATE, '1.0', 'weekly'], ...pages];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${BASE}${u[0]}</loc><lastmod>${u[1]}</lastmod><changefreq>${u[3]}</changefreq><priority>${u[2]}</priority></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n# Googlebot needs this to render the home page content; it is marked noindex via X-Robots-Tag.\nAllow: /api/content\nDisallow: /admin\nDisallow: /api/\nDisallow: /reset\n\nSitemap: ${BASE}/sitemap.xml\n`);

/* ------------------------------ checks ------------------------------ */
const titles = new Map(); let bad = 0;
for (const f of fs.readdirSync(ROOT, { recursive: true }).filter(f => f.endsWith('.html') && !f.startsWith('admin') && !f.startsWith('google') && f !== 'index.html')) {
  const h = fs.readFileSync(path.join(ROOT, f), 'utf8');
  const t = h.match(/<title>(.*?)<\/title>/)[1].replace(/&amp;/g, '&'), d = h.match(/name="description" content="(.*?)"/)[1].replace(/&amp;/g, '&');
  if (t.length > 65) { console.log('TITLE too long', t.length, f); bad++; }
  if (d.length > 175) { console.log('DESC too long', d.length, f); bad++; }
  if (titles.has(t)) { console.log('DUP title', f); bad++; } titles.set(t, f);
  if ((h.match(/<h1[ >]/g) || []).length !== 1) { console.log('H1 count', f); bad++; }
}
console.log(`built ${urls.length} URLs; issues: ${bad}`);
