# SIMPUL Context and Feedback Register

Team: iSeeDesignITB (Institut Teknologi Bandung). Competition: AIERA SI Bridges Indonesia 2026.
Live site: https://simpul-interactive.vercel.app/
Created: 2026-12-15. Maintained by the whole team. Language: English, with the original Indonesian wording quoted where the exact words matter.

This file is the team's memory. Every piece of feedback from mentors, Dishub, judges or advisers goes in Section 3, so that we never design, build or pitch something that ignores what we were told. Read Sections 2 to 6 before changing the design, the cost model or the pitch.

---

## 0. How to use this file

1. **Before you change anything** (model inputs, sign design, cost slide, pitch script), read Sections 2, 3, 4 and 6.
2. **After every conversation** with a mentor, Dishub contact, judge or forum session, add entries to Section 3 within 24 hours, using the template at the end of that section. Write the feedback first, then what it means for SIMPUL.
3. **Never delete an entry.** If a decision changes, set the old entry to `Superseded` and point to the new one.
4. **Status values:** `Open` (not yet decided), `Proposed` (suggested, not yet agreed), `Accepted` (we will do it), `In progress`, `Done`, `Declined` (give the reason), `Superseded`.
5. **If feedback contradicts a number or claim in Section 6**, fix Section 6 first, then the deck, brochure and website.
6. If you are an AI assistant working in this repo: treat Sections 2, 3 and 6 as hard constraints, and ask the team before overriding any of them.

---

## 1. The project in one paragraph

SIMPUL is electronic road signage that adds a citywide layer on top of Jakarta's ITCS (the adaptive traffic-signal system run by Dishub DKI, covering 65 of Jakarta's 321 signalised intersections). A graph neural network, built on the MeshGraphNet idea and trained with multi-agent reinforcement learning (MAPPO), reads the whole road network and picks a signal phase and a network mode for every intersection every 15 seconds. A rule-based safety supervisor checks every action and can always overrule it. Simple LED signs on road segments upstream of trouble spots tell drivers where to turn. The model is meant to run on one AMD Kria KR260 FPGA board for the whole city.

**Where we are on 2026-12-15:** results come from simulation. FPGA figures are Vivado estimates, not measurements from a running board. We have no real Dishub data yet. The mentoring programme runs December 2026 to April 2027 and the showcase is on 24 April 2027.

**Roadmap:** December: fine-tune with real Transjakarta data. January: model running on the Kria board. February: design sign messages with Dishub. March: replay real ITCS detector data through the hardware. 24 April: showcase.

---

## 2. Contest and stakeholder constraints (non-negotiable)

| Constraint | What it means for us |
|---|---|
| **The solution must use an SI model developed by a US technology company.** Official note: "Solusi wajib menggunakan model SI yang dikembangkan perusahaan teknologi Amerika Serikat, misalnya OpenAI, Anthropic, atau Google. Tidak harus LLM: SI generatif atau foundation model lainnya juga boleh." | Our US-technology chain: Anthropic Claude (scenario videos), Google Antigravity (reward drafting), NVIDIA (MeshGraphNet idea, PhysicsNeMo), AMD (Kria and Vivado). Say "SI", never "AI", in all slides, brochure, website and scripts. |
| **Judging weights feasibility and responsible use heavily.** | Every claim needs a source or an "assumption" label. Keep the human in the loop and the safety supervisor visible. Do not overclaim. |
| **Pitch is 5 to 7 minutes**, then mentoring (Dec 2026 to Apr 2027) and a showcase on 24 Apr 2027. | Keep the talk short. Audience is not technical (see Section 7). |
| **Alignment with Jakarta's own plans** (Dishub ITCS next steps, Bappeda missions). | Keep the alignment slide accurate and cite sources. |

---

## 3. Feedback register

### FB-001: Signs go on road segments upstream, not at intersections
- **Date and source:** 2026-12-15, team chat (Bennaya), replying to the question "variable based sign? message sign".
- **Feedback (original):** "letaknya ga di simpang, di ruas2 jalan yang bisa si pengendara berpikir ... misal di ruas jalan rasuna banjir, oh yaudah saya ga usah ke rasuna dong, itu dipasangnya di mampang atau dimana yang belum nyampe ke rasuna. pola pergerakannya ga tiba2/langsung di titik tersebut"
- **Meaning:** The sign must stand where the driver can still think and choose. Example: if Jalan Rasuna is flooded, the sign is placed at Mampang or anywhere before reaching Rasuna, so drivers decide to avoid it. Traffic shifts gradually, not suddenly at the problem point.
- **Implications:**
  - Siting rule: each sign must be far enough upstream that a legal, safe diversion still exists between the sign and the flooded point.
  - Messages are tied to a road segment and a lead distance, not to the intersection that is failing.
  - Each corridor needs a siting check (where can drivers still turn?) before we count signs or costs.
  - Slide 4 and the scripts already say "upstream". Keep it that way.
- **Status:** Accepted.

### FB-002: Integrate Google Maps instead of installing our own sensors
- **Date and source:** 2026-12-15, advice relayed by William Anthony ("Saran dia"). The adviser is not named in the notes. **Fill in who this was.**
- **Feedback (original):** "Integrasikan google map saja daripada pasang sensor sendiri."
- **Meaning:** Use existing traffic information from Google Maps instead of deploying our own detectors.
- **Implications:**
  - Our model currently reads detector-style data per road (flows and queues). A Google-derived feed (speeds and delays) needs an adapter and re-validation before we trust the results.
  - Check terms, cost and licensing of Google Maps traffic data for operational use, and check whether Dishub already uses it.
  - Compare it with ITCS detectors for accuracy, coverage and delay before choosing.
- **Status:** Open (see D2 in Section 4).

### FB-003: Consider existing message signs (PMS) instead of installing our own
- **Date and source:** 2026-12-15, relayed by William Anthony, same advice as FB-002.
- **Feedback (original):** "Pertimbangkan juga memanfaatkan (daripada pasang rambu sendiri) bisa informasi informasi itu diambil PMS."
- **Meaning:** Instead of building our own signs, feed our messages to signs that already exist. "PMS" is written as given. **Confirm what it stands for and whose signs these are.**
- **Implications:**
  - Our cost slide has 70 new signs at Rp1,050 million, which is about 57% of the year-one cost. Using existing signs would remove most of that.
  - Existing signs may not be in the right places (see FB-001). We need an inventory of where they are and whether we can push messages to them.
  - SIMPUL could become the part that decides what message to show, with Dishub operating the signs.
- **Status:** Open (see D1 in Section 4).

### FB-004: The Dishub unit to talk to: "UP SPLL"
- **Date and source:** 2026-12-15, William Anthony, right after FB-003.
- **Feedback (original):** "UP SPLL"
- **Meaning:** Given as the name of the unit to contact. The expansion is not in our notes. **Confirm the full name and what the unit controls.**
- **Implication:** Likely the right counterpart for the existing-signs question and for message operations. Ask for one named contact.
- **Status:** Open.

### FB-005: Messages on existing signs are still typed by hand
- **Date and source:** 2026-12-15, William Anthony.
- **Feedback (original):** "Saat ini masih diketik manual oleh operator" and, as wishes: "Andai ada cara biar terdeskripsikan", "Andai ada kesimpulan langsung otomatis".
- **Meaning:** Operators currently type sign messages manually. It would be valuable if the system described the situation and produced the conclusion or message automatically.
- **Implications:**
  - SIMPUL can add value by turning its decision into sign text automatically (for example "Banjir 300 m, belok kiri") with a template library.
  - Keep an operator confirmation step during the pilot. This also supports the responsible-use criterion.
  - This fits the February milestone (design the sign messages with Dishub).
- **Status:** Proposed.

### FB-006: Guidance on asking for data
- **Date and source:** 2026-12-15, notes the team wrote down from a mentoring or forum session. The speaker is not named. **Fill in who this was.** The notes add that the speaker "icpc kayanya dulu" (probably had an ICPC background), which is only a guess.
- **Feedback (original, four points):**
  1. "jangan takut bertanya soal data, krn itu jembatan antara ide dan kebijakan. ngumpulin data terus tanpa diambil keputusan jadi kebijakan ga akan jadi2"
  2. "realistis data yang diminta dalam Waktu 5 bulan"
  3. "siapa owner dari data tersebut"
  4. "di forum" (unclear fragment; probably "raise it in the forum". **Confirm.**)
- **Meaning:** Do not be afraid to ask for data: it is the bridge between an idea and a policy. But endlessly collecting data without turning it into a decision means no policy ever forms. Ask only for what is realistic in five months, and know who owns each dataset.
- **Implications:**
  - The slide 10 "What we ask" list must stay short, realistic and tied to named owners (see Section 5).
  - Every data request needs a fallback if the data is not granted in time.
  - Each request should be linked to a decision it supports (for example "replay in March to test the sign messages").
- **Status:** In progress.

### FB-007: Keep this memory file
- **Date and source:** 2026-12-15, team chat (Bennaya).
- **Feedback (original):** "kita harus bikin .md di repo kita yang isinya feedback2 kayak gini ... biar next time semua development kita ada semacem kitab sucinya berdasarkan konteks terbaru"
- **Implication:** This file exists because of this message. Keep it current.
- **Status:** Done (created 2026-12-15), then maintained.

### Template for new entries
```
### FB-0XX: Short title
- **Date and source:** YYYY-MM-DD, who said it (name and role), how we heard it (meeting, chat, email)
- **Feedback (original):** the exact words, in the original language
- **Meaning:** one or two sentences in plain English
- **Implications:** what changes in the model, hardware, cost, slides or data requests
- **Status:** Open / Proposed / Accepted / In progress / Done / Declined / Superseded
```

---

## 4. Open decisions

| ID | Decision | Options | What we need to decide it |
|---|---|---|---|
| **D1** | Where do the messages show? | (A) Our own P10 LED signs. (B) Existing message signs (PMS). (C) Hybrid: existing signs where they are well placed, our own elsewhere. | Inventory of existing signs and their locations (FB-003); whether messages can be pushed to them; cost comparison; siting check (FB-001). Decide before the January milestone. |
| **D2** | Where does the input data come from, including flood detection? | (A) ITCS detectors. (B) Google Maps traffic data (FB-002). (C) Both. For floods: water-level sensors, CCTV with SI detection, operator reports, citizen reports. | Licensing and terms, data latency, coverage, accuracy on a pilot corridor, and a named data owner (FB-006). |
| **D3** | Who writes the message? | Auto-generated from the model's decision, with operator confirmation (FB-005). | Dishub's approval process and the message templates (February milestone). |
| **D4** | Does the city fit in 3 graphs? | The model is capped at 128 intersections per graph. 3 graphs give 384 slots for 321 intersections, leaving 63 for the halo (about 21 per partition). A 2-hop halo around a cut may need more. | Count the real halo nodes on the partition. If it overflows, use 4 graphs (about 0.68 ms instead of 0.5 ms per citywide decision). |
| **D5** | Who is our Dishub counterpart? | One named person or unit (FB-004). | Confirm the "UP SPLL" unit and request a contact. |

### Proposed concept for flood information (not yet built or validated)
1. **Detect:** a source flags each road segment as flooded or not, with an estimated depth and a confidence.
2. **Mark:** the segment is marked "not passable" or "reduced capacity" in SIMPUL's road network.
3. **Decide:** the model removes that segment from the graph and chooses new signal phases and diversion routes. This matches the flood scenario we have already simulated.
4. **Show:** signs upstream (FB-001) show the diversion, and signal decisions go through the safety supervisor and ITCS.

Safeguards: act only when the confidence is high or two sources agree; fall back to normal ITCS if data is stale or missing; clear the flag only after several minutes of safe readings so the signs do not flicker; during the pilot, a Dishub operator confirms before a sign changes.
Status: what we have proven is that the model handles a road declared flooded. The detection source is not chosen yet.

---

## 5. Data request register

Rule from FB-006: ask only for what is realistic in five months, know the owner, and always have a fallback. The owners below are **candidates, not confirmed**. Update this table after each conversation.

| Dataset | Why we need it | Candidate owner (to confirm) | Realistic in 5 months? | Fallback if not granted |
|---|---|---|---|---|
| ITCS detector data for one pilot corridor (read-only) | March replay through the hardware | Dishub DKI (ITCS operator; unit to confirm, see FB-004) | To be asked | Keep using the simulator and OpenStreetMap road data |
| Transjakarta data | December fine-tuning | Transjakarta or Dishub | To be asked | Public timetable and route data |
| Flood, closure and water-level reports | Flood detection input (D2) | Candidate: BPBD DKI, Dishub, Jakarta Smart City | To be asked | Manual operator flag during the pilot |
| Inventory of existing message signs and their message format | Decide D1 | Dishub (unit to confirm) | To be asked | Our own sign mock-up |
| One named Dishub counterpart | Sign messages, approvals, feedback | Dishub | To be asked | Mentor as intermediary |

---

## 6. Claims register: what we may say, and how

**Rule:** if a number is not in this table, check its source before using it. Label every assumption as an assumption.

### Model results (all from simulation)
| Claim | Value | How to say it |
|---|---|---|
| vs fixed-time lights | delay -6.95%, P95 delay -5.82%, throughput +1.69%, spillback -9.75%, CO2 -5.24% | "In simulation." |
| vs max-pressure (strong adaptive baseline) | delay 0.00% (even), P95 delay +3.50% (worse), throughput +0.66%, spillback -7.14%, safety clamps -38.9% | **Do not claim SIMPUL beats max-pressure on delay.** Say it matches on average delay and reduces spillback. Show the P95 weakness openly (it is a December target). |
| Surge 1.28x with disruption vs max-pressure | delay -2.16%, throughput +2.53%, spillback -6.46% | "Under a surge with a disruption, it wins on all three." |
| Ablation | full 7.722 s; no forecast 8.008 s; fixed topology 8.702 s (+12.7%); no safety supervisor 8.729 s | "Without the network modes, delay is about 13% worse." |
| Flood scenario at one Tanah Abang junction | 14 cars per minute (fixed lights), 21 (ITCS), 36 (SIMPUL), which is 71% more than ITCS | One junction, simulation. On a normal day ITCS already works and SIMPUL adds little. Say so. |

### Model description
- 148,490 parameters, 2 message-passing layers, 8 actions (2 phases x 4 modes). Safety supervisor limits: green 12 to 75 s, 4 s clearance, 45 s minimum hold.
- Graph cap: 128 intersections, 448 roads, 448 movements.
- Training: MAPPO, 36 conditions (3 regions x 3 periods x 4 stresses).
- Say "built on the MeshGraphNet idea". What we took from X-MeshGraphNet (Nabian et al., NVIDIA, arXiv 2411.17164) is the partition-with-halo idea and building the graph from geometry (OpenStreetMap) without a simulation mesh. We did **not** use its physics, gradient aggregation or multi-scale levels.

### Hardware (Vivado estimates, not measured on the board)
| Figure | Value | Note |
|---|---|---|
| Inference time | 169.44 microseconds (16,944 cycles at 100 MHz) | Per graph |
| Power | 404 mW total (static 289, dynamic 116) | **FPGA logic only**, not the whole KR260 board. Use the report's 116 mW, not 118. |
| Model size | 278 KB (INT8) | Same top action as full precision |
| Timing | WNS +4.612 ns, WHS +0.015 ns, 0 failing endpoints | Say "timing met at 100 MHz". Avoid the jargon on stage. |
| Junction temperature | 25.9 C | Vivado estimate under its default ambient assumption |
| Citywide | 321 intersections in 3 graphs, about 0.5 ms per decision, every 15 s | **Projection** (3 x 169 microseconds). The halo may force 4 graphs (D4). |

On-board measurement is the January milestone.

### Problem and cost figures
| Figure | Value | Status and source |
|---|---|---|
| Congestion loss | about Rp100 trillion a year, **Jabodetabek** | Reported estimate from Bappenas and JUTPI II (2019), cited by DKI officials. A Dishub official described it as about Rp40T vehicle operating cost plus about Rp60T travel time and air-pollution cost. Other estimates: Rp65T (Bappenas, quoted 2019) and Rp71.4T (an analyst). Our break-even holds across the range. |
| ITCS coverage | 65 of 321 signalised intersections | Reported by DKI officials and the press (2025). |
| Jakarta population | 10.72 million | BPS Supas 2025. The civil registry (Dukcapil) gives 11.01 million. The UN's 42 million is the metropolitan area. |
| Exchange rate | Rp18,276.20 per US$ | As of 2026-11-19. Update when the rate moves. |
| KR260 board | US$349 MSRP (AMD) = Rp6.38 million; 2 boards (1 spare) = Rp12.8 million | Sourced. |
| LED sign | about Rp15 million installed each, 70 signs = Rp1,050 million | **Allowance.** Only the P10 module price (Rp120,000 to Rp140,000, Indotrading, Mar 2023) is sourced. Pole, cabinet, controller, power supply, 4G modem and installation are not. |
| Integration, field test, training | Rp500 million | **Allowance.** |
| Running costs | Rp294 million a year (= 70 x Rp350,000 x 12) | **Allowance.** Bottom-up check: power about Rp2.9M per sign (230 W, 24/7, Rp1,444.70 per kWh), data about Rp0.6M, maintenance 5% of sign cost (**our assumption, no source**) gives about Rp298M. |
| Year one | about Rp1.86 billion | Sum of the above. |
| Busy roads | 105 | **Extrapolation:** South Jakarta's Dishub watches 21 congestion points, times 5 cities. |
| 70 signs | 2 for every 3 busy roads | Our rule. May change with D1 and FB-001. |
| Per resident | about Rp170 in year one, then about Rp27 a year | 1.86 billion divided by 10.72 million. |

### Break-even (illustrative, not measured)
- **Assumptions:** busy roads carry 10% of the loss; the loss scales with time spent in jams; a benefit of 1% of the busy-road loss is Rp100 billion a year (about Rp274 million a day).
- **Result:** setup cost of about Rp1,563 million pays back in about 6 days. Even if SIMPUL saves only 0.002% of the total loss, it pays back in under a year (about 11 months).
- **Plain-language version:** "In a one-hour flooded jam, saving 36 seconds (1%) is less than one red light."
- Always label it "illustrative, not measured". Measuring the real saving is what the next five months are for.

---

## 7. Language and presentation rules

- Say **"SI"**, never "AI", for the model.
- **Audience:** mostly non-technical people seeing SIMPUL for the first time. Pitch in a conversational tone, with few numbers and no jargon (no WNS or WHS on stage; explain "halo" and "graph" in plain words). The team found a very simple script "too dumbed down" and a technical one "too long", so aim in the middle, and keep each speaker's part short.
- **Speaker split (pitch):** slides 1 to 3 Brian, slides 4 and 5 Yoga, slide 6 Karol, slides 7 to 12 Bennaya.
- **Honesty rules:** label every figure as simulation, Vivado estimate or assumption; never claim a delay win over max-pressure; say "built on the MeshGraphNet idea"; keep the P95 weakness visible.
- **Sign hardware baseline:** simple, cheapest option: P10 outdoor single-colour LED on a black background, 5 x 3 modules (160 x 48 cm), 4G controller, new message every 15 s. Not a realistic-looking billboard.
- **Design style:** McKinsey-led, with Bain supplements. Banned in slides and brochure copy: middle-dot separators, em dashes, arrow characters in text, badges above headlines, grids of rounded cards, three identical boxes in a row, purple gradients or glow, buzzword copy. Always re-render and check every slide and page for text that is too close to other text.
- **Fonts:** brochure uses Plus Jakarta Sans only. Deck uses EtruscoNowCondensed (headers) and bp Sans TF (body).

---

## 8. Glossary

| Term | Meaning |
|---|---|
| **ITCS** | Jakarta's adaptive traffic-signal system run by Dishub DKI. Covers 65 of 321 signalised intersections. |
| **Signalised intersection** (simpang bersinyal) | A junction controlled by traffic lights (APILL) that give each direction a green in turn. |
| **Phase** | A group of turns that get green together. |
| **Dishub / Bappeda / Bappenas** | Transport agency of DKI Jakarta / Jakarta's planning agency / national planning agency. |
| **JUTPI II** | Jabodetabek Urban Transportation Policy Integration, phase II. Source of the Rp100T estimate. |
| **PMS** | As written in feedback FB-003. Expansion to confirm. |
| **UP SPLL** | As written in feedback FB-004. Expansion to confirm. |
| **MAPPO** | Multi-agent PPO, the reinforcement-learning method we train with. |
| **Halo region** | A strip of neighbouring intersections and roads copied into each graph partition as read-only context, so border intersections still see their neighbours. |
| **Static / dynamic power** | Power the chip draws just by being on (leakage) / extra power from computing. |
| **Slack (WNS, WHS)** | Spare timing margin on the tightest path. Positive means timing is met. |
| **Vivado estimate** | A figure from the FPGA design tool's report after implementation, not a measurement on running hardware. |

---

## 9. Change log

- 2026-12-15: file created from the team chat and the session decisions.
