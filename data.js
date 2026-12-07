/* G2 Prep content: units with lessons, question bank, flashcards.
   Facts follow CSA B149.1 / B149.2 and Ontario TSSA practice. Always confirm against the code edition your exam uses. */
window.G2 = (function () {
const UNITS = [
{ id:"u1", n:1, t:"Codes, regulations & safety", s:"TSSA, B149.1, your certificate, hazards", c:"#E5372A",
  vids:["TSSA G2 gas technician codes and regulations Ontario","carbon monoxide safety gas technician"],
  pages:[
  { h:"Who makes the rules", fig:"rules",
    p:`<p>In Ontario, gas work falls under the <b>Technical Standards and Safety Act, 2000</b>. The Technical Standards and Safety Authority (<b>TSSA</b>) enforces it through regulations. Two of them matter most to you:</p>
       <p><b>O. Reg. 212/01, Gaseous Fuels</b> covers how gas installations are done. <b>O. Reg. 215/01, Fuel Industry Certificates</b> covers who is allowed to do the work: your G3, G2 or G1 certificate.</p>
       <p>The regulation adopts the codes you install to. <b>CSA B149.1</b> is the Natural Gas and Propane Installation Code. <b>CSA B149.2</b> is the Propane Storage and Handling Code. Manufacturer's certified instructions also count: where they're stricter than the code, follow them.</p>`,
    k:["Act: Technical Standards and Safety Act, 2000","O. Reg. 212/01 = Gaseous Fuels","O. Reg. 215/01 = Fuel Industry Certificates","CSA B149.1 = installation code; B149.2 = propane storage and handling","Install to manufacturer's certified instructions too"] },
  { h:"What a G2 can do", fig:"ladder",
    p:`<p>Certificates step up in scope. A <b>G3</b> is the entry level. A <b>G2</b> can install, service and repair appliances with inputs <b>up to and including 400,000 Btu/h</b> (about 117 kW). Bigger appliances need a <b>G1</b>.</p>
       <p>Carry your certificate whenever you do gas work and show it when an inspector asks. You can only do work inside your certificate's scope, even if you know how to do more.</p>`,
    k:["G2 limit: appliances up to 400,000 Btu/h","Above 400,000 Btu/h: G1","Carry your certificate and produce it on request","Work only within the scope of your certificate"] },
  { h:"Hazards and what to do about them", fig:"hazard",
    p:`<p>Ontario practice sorts unsafe installations into two classes. An <b>immediate hazard</b> can cause injury or damage right now, such as a leak, spillage or a cracked heat exchanger. Shut off the gas to the appliance or system, tag it, and tell the owner. An <b>unacceptable condition</b> breaks the code but isn't immediately dangerous. Tag it, give the owner written notice, and it must be corrected.</p>
       <p><b>Carbon monoxide (CO)</b> comes from incomplete combustion. It's colourless, odourless and tasteless, and the early symptoms (headache, dizziness, nausea, tiredness) feel like flu. If you smell gas indoors, get everyone out, don't touch switches or phones inside, and call from outside. Never look for a leak with a flame.</p>`,
    k:["Immediate hazard: shut off, tag, notify","Unacceptable condition: tag, written notice, must be corrected","CO is colourless, odourless and toxic, with flu-like symptoms","Gas smell: evacuate, no switches, call from outside","Never leak test with a flame","Lock out electrical power before working on circuits"] }
  ]},
{ id:"u2", n:2, t:"Gas properties & combustion", s:"Natural gas vs propane, air, flames", c:"#1F5EFF",
  vids:["combustion triangle natural gas primary secondary air","yellow tipping lifting flames gas burner"],
  pages:[
  { h:"Natural gas and propane, side by side", fig:"gascompare",
    p:`<p>Natural gas is mostly <b>methane</b>. Its specific gravity is about <b>0.6</b>, so it's lighter than air and rises. It carries about <b>1,000 Btu per cubic foot</b> (about 37.3 MJ/m³).</p>
       <p>Propane is about <b>1.52</b> times as heavy as air, so leaks sink and pool in low spots. It carries about <b>2,500 Btu/ft³</b> (about 93 MJ/m³), boils at <b>−42 °C</b>, and one volume of liquid expands into about 270 volumes of vapour.</p>
       <p>Both gases are odourless naturally, so a mercaptan-based odorant is added so people can smell a leak.</p>`,
    k:["Natural gas SG ≈ 0.6 (rises)","Propane SG ≈ 1.52 (sinks)","Natural gas ≈ 1,000 Btu/ft³; propane ≈ 2,500 Btu/ft³","Propane boils at −42 °C","Propane liquid → vapour ≈ 1 : 270"] },
  { h:"The combustion triangle", fig:"triangle",
    p:`<p>Fire needs three things: <b>fuel</b>, <b>oxygen</b> (from air) and <b>heat</b> to reach ignition temperature. Take away one and the flame goes out.</p>
       <p>It also needs the right mix. Gas only burns between its <b>limits of flammability</b>: about <b>4–16 %</b> gas in air for natural gas and <b>2.4–9.5 %</b> for propane. Too lean or too rich and it won't burn.</p>
       <p>Complete combustion of 1 ft³ of natural gas takes about <b>10 ft³ of air</b>, and propane takes about <b>24 ft³</b>. The products are <b>carbon dioxide, water vapour</b> and the nitrogen that came in with the air. Without enough air you get <b>carbon monoxide</b>, soot and aldehydes.</p>`,
    k:["Fuel + oxygen + heat","Natural gas burns at about 4–16 % in air; propane at 2.4–9.5 %","Air needed: natural gas ≈ 10 : 1, propane ≈ 24 : 1","Complete combustion → CO₂ + H₂O (+ N₂)","Not enough air → CO, soot, aldehydes"] },
  { h:"Reading the flame", fig:"flames",
    p:`<p>In an atmospheric burner, <b>primary air</b> is pulled in through the air shutter and mixes with the gas <i>before</i> the burner ports. <b>Secondary air</b> reaches the flame from around it. A good natural gas flame is soft blue with a sharp inner cone.</p>
       <p><b>Yellow tipping</b> means too little primary air. <b>Lifting</b> flames leave the ports because there's too much primary air or the burner is over-fired. <b>Floating</b>, lazy flames that wander around the combustion chamber mean too little secondary air or a blocked vent. That's a hazard: shut the appliance down. <b>Flashback</b> happens when the mix leaves the ports slower than the flame burns.</p>
       <p>Burners run with some <b>excess air</b> to make sure combustion is complete, but too much excess air carries heat up the vent and lowers efficiency.</p>`,
    k:["Primary air mixes before the ports","Yellow tips: not enough primary air","Lifting: too much primary air or over-firing","Floating: no secondary air or vent blocked, so shut down","Natural gas flue gases condense below about 55 °C (130 °F)"] }
  ]},
{ id:"u3", n:3, t:"Pressure & measurement", s:"Inches of water, manometers, clocking a meter", c:"#0C8F8F",
  vids:["how to use a manometer gas pressure inches water column","clocking a gas meter input btu"],
  pages:[
  { h:"Inches of water column", fig:"mano",
    p:`<p>Low gas pressures are measured in <b>inches of water column</b> (in. w.c.) or kilopascals. Learn these conversions by heart:</p>
       <p><b>1 psi ≈ 27.7 in. w.c.</b> &nbsp;·&nbsp; <b>1 kPa ≈ 4 in. w.c.</b> &nbsp;·&nbsp; <b>0.5 psi = 14 in. w.c. ≈ 3.5 kPa</b></p>
       <p>A U-tube manometer reads the <b>difference between the two columns</b>. Gas pressure pushes one side down and the other side up, so you add both movements together. Try the slider. Typical numbers: natural gas supply to the house is about <b>7 in. w.c.</b>, natural gas manifold pressure is about <b>3.5 in. w.c.</b>, and propane manifold pressure is about <b>10–11 in. w.c.</b></p>`,
    k:["1 psi ≈ 27.7 in. w.c.","1 kPa ≈ 4 in. w.c.","Natural gas supply ≈ 7 in. w.c.; natural gas manifold ≈ 3.5 in. w.c.","Propane manifold ≈ 10–11 in. w.c.","U-tube: read the total difference between the columns"] },
  { h:"Absolute, gauge and the gas laws", fig:null,
    p:`<p>A gauge reads <b>zero at atmospheric pressure</b>. Absolute pressure adds the atmosphere back in: <b>psia = psig + 14.7</b> (or kPa(a) = kPa(g) + 101.3).</p>
       <p><b>Boyle's law:</b> at a constant temperature, P₁V₁ = P₂V₂ using <i>absolute</i> pressure. Double the absolute pressure and the volume halves.</p>
       <p><b>Charles' law:</b> at a constant pressure, volume rises with absolute temperature. That's why vapour pressure in a propane tank climbs on a hot day.</p>
       <p>Gas flow through an orifice goes up with the <b>square root of the pressure</b>. Doubling manifold pressure raises input by about 41 % (√2 ≈ 1.41), not 100 %.</p>`,
    k:["psia = psig + 14.7","Boyle: P₁V₁ = P₂V₂ (absolute pressures)","Input ∝ √(manifold pressure)","Doubling pressure → about 1.41 × the input"] },
  { h:"Clocking the meter", fig:"meter",
    p:`<p>To check an appliance's actual input, turn every <b>other</b> gas appliance off, run the one you're checking, and time one full turn of the meter's <b>test dial</b>.</p>
       <p><b>ft³/h = 3600 × dial size (ft³) ÷ seconds per revolution</b><br><b>Btu/h = ft³/h × heating value</b> (about 1,000 for natural gas)</p>
       <p>Example: on a ½ ft³ dial, one turn in 30 s gives 3600 × 0.5 ÷ 30 = 60 ft³/h, so about 60,000 Btu/h. Compare that with the rating plate. If input is too high, look at manifold pressure and orifice size. Other handy factors: <b>1 kW = 3,412 Btu/h</b> and <b>1 therm = 100,000 Btu</b>.</p>`,
    k:["Only the appliance being tested runs","ft³/h = 3600 × dial ÷ seconds","Btu/h = ft³/h × 1,000 (natural gas)","1 kW = 3,412 Btu/h; 1 therm = 100,000 Btu"] }
  ]},
{ id:"u4", n:4, t:"Piping, tubing & testing", s:"Materials, sizing, traps, pressure tests", c:"#C77700",
  vids:["gas pipe sediment trap drip leg install","gas line pressure test procedure"],
  pages:[
  { h:"Materials and joints", fig:null,
    p:`<p>Common approved materials are Schedule 40 <b>steel pipe</b>, <b>copper tubing</b> and <b>CSST</b> (corrugated stainless steel tubing), each used only as the code and its certification allow.</p>
       <p>Put thread compound on the <b>male threads only</b>, so it can't be pushed into the pipe. Copper tubing joins with <b>flare fittings</b> or by <b>brazing</b>. Soft solder is not allowed. CSST must be <b>bonded</b> as the manufacturer's instructions and the code require, to protect it from lightning damage.</p>
       <p>Don't hide unions or fittings that need to stay reachable. Gas piping must never run inside an air duct, plenum, chimney or elevator shaft.</p>`,
    k:["Compound on male threads only","Copper: flare or braze, no soft solder","CSST must be bonded","Never in ducts, plenums, chimneys or elevator shafts","No concealed unions"] },
  { h:"Sizing and supports", fig:"trap",
    p:`<p>Pipe is sized from the <b>total connected load</b> and the <b>length of the longest run</b>, from the meter to the farthest appliance. The capacity tables for a 7 in. w.c. system allow a <b>pressure drop of 0.5 in. w.c.</b></p>
       <p>Support steel pipe at regular spacing: about every <b>6 ft (1.8 m) for ½ in.</b>, every <b>8 ft for ¾–1 in.</b> and every <b>10 ft for 1¼ in. and larger</b>, horizontally.</p>
       <p>Each appliance gets an accessible <b>manual shut-off valve</b> upstream of its union and controls, plus a <b>sediment trap</b>: a tee with a capped nipple at least <b>3 in. (75 mm)</b> long, installed as close to the appliance inlet as practical, so debris drops out before it reaches the controls.</p>`,
    k:["Size by total load and longest run","Allowable drop ≈ 0.5 in. w.c. (7 in. system)","Steel supports: ½ in. every 6 ft, ¾–1 in. every 8 ft","Sediment trap nipple ≥ 3 in. (75 mm)","Manual shut-off upstream of union and controls"] },
  { h:"Testing and purging", fig:"testgauge",
    p:`<p>Pressure test new piping <b>before</b> it's covered up or put into service. Use <b>air or an inert gas</b> such as nitrogen or CO₂. Never use oxygen. For systems running at 0.5 psig or less, the test pressure is at least <b>15 psig (100 kPa)</b>, held for the time the code table sets for the pipe size and length. Isolate appliance controls so they don't see the test pressure.</p>
       <p>Check joints for leaks with an approved <b>leak-detection solution</b> or an electronic detector. After testing, <b>purge</b> the air out to a safe place, outdoors or through a burner with a steady ignition source. Never purge into a confined space or a cold combustion chamber.</p>`,
    k:["Test before concealing","Air or inert gas, never oxygen","Low-pressure piping: test at 15 psig or more","Isolate appliance controls during the test","Purge to a safe location, never a confined space"] }
  ]},
{ id:"u5", n:5, t:"Regulators & propane systems", s:"Spring, diaphragm, valve; two-stage propane", c:"#7A3FF2",
  vids:["how a gas pressure regulator works diaphragm spring","propane two stage regulator system explained"],
  pages:[
  { h:"Inside a regulator", fig:"regulator",
    p:`<p>Every regulator has three working parts. The <b>spring</b> is the loading element. The <b>diaphragm</b> senses outlet pressure. The <b>valve</b> is the restricting element.</p>
       <p>When outlet pressure drops, the spring pushes the diaphragm down and the valve opens. When outlet pressure rises, the diaphragm lifts and the valve closes. <b>Turning the spring tighter raises the outlet pressure.</b></p>
       <p><b>Lock-up</b> is the pressure at which the regulator shuts tight with no flow. It's a little above the set point. <b>Droop</b> (offset) is the drop in outlet pressure as flow goes up.</p>`,
    k:["Spring = load, diaphragm = sensing, valve = restricting","More spring tension → higher outlet pressure","Lock-up: shuts tight at no flow, slightly above set point","Droop: outlet falls as flow rises"] },
  { h:"Regulator vents", fig:null,
    p:`<p>The space above the diaphragm breathes through a <b>vent</b>. If the diaphragm ruptures, gas comes out of that vent. So vents from regulators indoors must be <b>piped to the outdoors</b>, unless the regulator has an approved <b>vent-limiting device</b>.</p>
       <p>Outdoor vent outlets must point down or be protected from rain, snow, ice and insects, and must be kept clear of building openings. A blocked vent stops the regulator from responding properly.</p>`,
    k:["Diaphragm rupture → gas out of the vent","Indoor regulator vents go outdoors unless vent-limited","Protect vent outlets from weather and insects"] },
  { h:"Propane two-stage systems", fig:"propane",
    p:`<p>Tank pressure rises and falls with temperature. Around 125 psig is common on a warm day. A <b>first-stage</b> regulator at the tank cuts it to about <b>10 psig</b>. A <b>second-stage</b> regulator at the building cuts it to about <b>11 in. w.c.</b> for the appliances.</p>
       <p>Cylinders and tanks are filled to no more than <b>80 % liquid</b>, which leaves vapour space for expansion. Small cylinders have an <b>overfill prevention device (OPD)</b>. The relief valve must sit in the <b>vapour space</b>, so cylinders stand upright. Keep propane cylinders <b>outdoors</b>, never inside a building, and remember the vapour is heavier than air.</p>
       <p>To convert an appliance from natural gas to propane, use the manufacturer's kit: <b>smaller orifices</b>, the regulator converted to the propane setting, and a new pilot orifice.</p>`,
    k:["First stage ≈ 10 psig; second stage ≈ 11 in. w.c.","Fill to 80 % maximum","OPD prevents overfilling","Relief valve in the vapour space, so cylinders stand upright","Propane orifices are smaller than natural gas orifices"] }
  ]},
{ id:"u6", n:6, t:"Burners, pilots & ignition", s:"Orifices, thermocouples, HSI, flame rods", c:"#E86A12",
  vids:["thermocouple thermopile explained gas valve millivolt","flame rectification flame sensor microamps furnace"],
  pages:[
  { h:"Orifices and burners", fig:"bunsen",
    p:`<p>The <b>orifice (spud)</b> meters gas into the burner. Its size, with manifold pressure, sets the input. Gas leaving the orifice at speed draws <b>primary air</b> into the mixing tube, the venturi.</p>
       <p>Propane carries far more heat per cubic foot, so propane orifices are <b>smaller</b> than natural gas orifices for the same input. Never drill or swap orifices except to the manufacturer's specification.</p>`,
    k:["Orifice + manifold pressure set the input","Gas speed draws in primary air","Propane orifices are smaller","Size orifices only to the manufacturer's specification"] },
  { h:"Standing pilots: thermocouples and thermopiles", fig:"thermocouple",
    p:`<p>A <b>thermocouple</b> is two different metals joined at a hot junction. When heated it produces a small DC voltage, about <b>25–30 mV</b> open circuit. That holds open the safety magnet in the gas valve. If the pilot goes out, the magnet lets go and gas shuts off.</p>
       <p>With <b>100 % shut-off</b>, losing the pilot shuts off both the pilot and the main gas. A <b>thermopile</b> is many thermocouples in series and makes up to about <b>750 mV</b>, enough to run a millivolt gas valve with no outside power.</p>
       <p>The pilot flame should surround the top 10–13 mm (⅜–½ in.) of the thermocouple tip.</p>`,
    k:["Thermocouple ≈ 25–30 mV DC","Thermopile up to ≈ 750 mV","Pilot out → safety magnet drops → gas off","100 % shut-off closes pilot and main gas"] },
  { h:"Electronic ignition and flame proving", fig:"flamerect",
    p:`<p><b>Intermittent pilot (IPI):</b> a spark lights the pilot on every call for heat, and the pilot is proven before the main valve opens. <b>Direct spark (DSI):</b> the spark lights the main burner directly. <b>Hot surface (HSI):</b> a silicon carbide or silicon nitride element glows hot enough to light the gas. Don't touch it with bare fingers.</p>
       <p>Most modern controls prove the flame by <b>flame rectification</b>. The control puts AC on the flame rod, and because the burner's ground area is much bigger (at least <b>4 times</b> the rod area), the flame conducts mostly one way. The control reads that as a <b>DC microamp</b> signal.</p>
       <p>A dirty or badly placed sensor gives the classic symptom: <b>the burners light, then shut off after a few seconds</b>, the control retries, then locks out. Clean the rod lightly with fine steel wool or emery cloth.</p>`,
    k:["IPI: pilot lit by spark on each call","DSI: spark lights the main burner","HSI: glowing element, no bare fingers","Flame signal = DC microamps","Ground area ≥ 4 × rod area","Lights, then drops out: check the flame sensor"] }
  ]},
{ id:"u7", n:7, t:"Controls & electricity", s:"Ohm's law, 24 V circuits, thermostats, safeties", c:"#2C7A3F",
  vids:["furnace thermostat wiring R W G Y C explained","ohms law hvac basics multimeter"],
  pages:[
  { h:"Ohm's law and circuits", fig:null,
    p:`<p><b>E = I × R</b>: voltage equals current times resistance. <b>P = E × I</b>: power in watts (or VA) equals voltage times current.</p>
       <p>In a <b>series</b> circuit the same current flows through every load and the resistances add. Safety switches are wired in series, so any one of them opening kills the circuit. In a <b>parallel</b> circuit every branch gets the same voltage.</p>
       <p>Measure voltage with the meter <b>in parallel</b> (across the load). Measure current <b>in series</b> or with a clamp meter. Check continuity and resistance only with the <b>power off</b>.</p>`,
    k:["E = I × R","P = E × I","Series: one current, resistances add","Parallel: same voltage on each branch","Volts across, amps in series, ohms with power off"] },
  { h:"The 24-volt control circuit", fig:"tstat",
    p:`<p>A <b>class 2 transformer</b> steps 120 V down to <b>24 V AC</b> for the controls. Standard thermostat terminals: <b>R</b> is 24 V hot, <b>W</b> calls for heat, <b>G</b> runs the fan, <b>Y</b> calls for cooling and <b>C</b> is common. Two-stage heat adds <b>W2</b>.</p>
       <p>On older thermostats with a <b>heat anticipator</b>, set it to the <b>current drawn by the heating control circuit</b> (the gas valve). Too low gives short cycles; too high lets the room overshoot.</p>`,
    k:["120 V → 24 V AC transformer","R hot · W heat · G fan · Y cool · C common","Anticipator = current of the gas valve circuit"] },
  { h:"Safety controls", fig:null,
    p:`<p><b>High limit:</b> normally closed. It opens when the heat exchanger or supply air gets too hot, often because of a dirty filter or closed registers, and shuts off the gas.</p>
       <p><b>Pressure switch:</b> proves the inducer is moving combustion products before ignition is allowed.</p>
       <p><b>Flame rollout switch:</b> usually manual reset. It trips when flame rolls out of the burner area, which points to a blocked heat exchanger or vent. Find the cause before you reset it.</p>
       <p><b>Normally closed</b> means closed (passing current) in its resting state. Safety limits are NC so that a failure fails safe.</p>`,
    k:["High limit: NC, opens on high temperature","Pressure switch proves draft before ignition","Rollout: manual reset, so find the blockage","Safeties are wired in series and fail safe"] }
  ]},
{ id:"u8", n:8, t:"Forced-air furnaces", s:"Sequence of operation, temperature rise, efficiency", c:"#B5179E",
  vids:["furnace sequence of operation inducer pressure switch igniter","high efficiency condensing furnace how it works"],
  pages:[
  { h:"Sequence of operation", fig:"furnace",
    p:`<p>Watch the animation step through a typical induced-draft furnace with HSI. The order is the exam favourite:</p>
       <p><b>Thermostat closes R–W → inducer starts → pressure switch proves draft → igniter heats → gas valve opens → flame proven (µA) → blower starts after its on-delay.</b> When the call ends, the gas closes, the inducer post-purges, and the blower runs its off-delay to pull out the leftover heat.</p>
       <p>The blower on-delay lets the heat exchanger warm up so the house doesn't get a blast of cold air.</p>`,
    k:["Inducer → pressure switch → ignition → gas → flame proof → blower","On-delay prevents cold air","Post-purge clears flue products"] },
  { h:"Temperature rise and airflow", fig:null,
    p:`<p>The <b>temperature rise</b> is supply air temperature minus return air temperature. It must fall within the range on the <b>rating plate</b>. A rise <b>above</b> the range means too little airflow, from a dirty filter, closed registers or undersized ducts, and the high limit will trip. A rise <b>below</b> the range means too much airflow, which can make flue products condense in a non-condensing heat exchanger.</p>
       <p><b>Sensible heat: Btu/h = 1.08 × CFM × ΔT (°F)</b>. Rearrange it to find airflow or rise. The filter sits on the <b>return</b> side, before the blower. Return air must never be drawn from a garage.</p>`,
    k:["ΔT must match the rating plate","High rise = low airflow","Btu/h = 1.08 × CFM × ΔT","Filter on the return side","No return air from a garage"] },
  { h:"Efficiency classes", fig:null,
    p:`<p><b>Mid-efficiency</b> (about 80 % AFUE): an induced-draft fan, a <b>Category I</b> vent, and no condensing.</p>
       <p><b>High-efficiency</b> (90 %+ AFUE): a secondary heat exchanger pulls out so much heat that flue gas condenses. These are <b>Category IV</b>, vented in plastic certified to <b>ULC-S636</b>. The condensate is <b>acidic</b>, so drain it properly, often through a neutralizer.</p>
       <p>A <b>cracked heat exchanger</b> can let flue products, including CO, into the supply air. Treat it as an immediate hazard. A downflow furnace sitting on a combustible floor needs its certified subbase.</p>`,
    k:["Mid-efficiency ≈ 80 %, Category I","High-efficiency ≥ 90 %, Category IV, ULC-S636 vent","Condensate is acidic","Cracked heat exchanger = immediate hazard"] }
  ]},
{ id:"u9", n:9, t:"Venting & air supply", s:"Categories, draft hoods, clearances, spillage", c:"#334155",
  vids:["gas appliance vent categories I II III IV explained","draft hood spillage test water heater"],
  pages:[
  { h:"The four vent categories", fig:"cats",
    p:`<p>Appliances are grouped by two questions. Is the vent under <b>negative or positive</b> pressure? Does the appliance <b>condense</b> in the vent?</p>
       <p><b>Category I:</b> negative, non-condensing. Natural-draft and mid-efficiency appliances, vented with <b>Type B</b>. <b>Category II:</b> negative, condensing (rare). <b>Category III:</b> positive, non-condensing. <b>Category IV:</b> positive, condensing, which covers high-efficiency appliances. In Canada, Category II, III and IV venting must be <b>certified to ULC-S636</b> (BH vent).</p>
       <p>Never connect a positive-pressure vent into a shared natural-draft vent.</p>`,
    k:["Category I: negative, non-condensing, Type B","Category IV: positive, condensing","Category II–IV: ULC-S636 (BH) venting","Never common-vent positive with natural draft"] },
  { h:"Draft hoods and gravity vents", fig:"draft",
    p:`<p>A <b>draft hood</b> lets flue gas escape if the vent is blocked or backdrafting, stops downdrafts from reaching the burner, and pulls in dilution air to steady the draft.</p>
       <p>Vent connectors must <b>rise at least ¼ in. per foot</b> (20 mm/m) toward the vent. <b>Type B vent</b> needs <b>1 in.</b> clearance to combustibles. A single-wall connector on a draft-hood appliance typically needs <b>6 in.</b> A gravity gas vent should end at least <b>5 ft (1.5 m)</b> above the highest draft hood it serves.</p>
       <p><b>Spillage test:</b> set up the worst case (exhaust fans on, doors closed), run the appliance a few minutes, and check the draft hood relief opening for spillage. When a furnace is taken off a shared vent, the water heater left alone (orphaned) may now be on an oversized vent. Resize or reline it.</p>`,
    k:["Connector rise ≥ ¼ in./ft","Type B clearance: 1 in.","Single-wall connector: 6 in. (draft hood)","Vent ≥ 5 ft above highest draft hood","Spillage test under worst case","Orphaned water heater: check the vent size"] },
  { h:"Terminals and air supply", fig:"terminal",
    p:`<p>Common B149.1 vent terminal clearances, as listed in Canadian install manuals:</p>
       <p><b>12 in. (300 mm)</b> above grade or expected snow. <b>12 in.</b> from a window or door that opens, for appliances up to 100,000 Btu/h, and <b>3 ft (900 mm)</b> above that. <b>6 ft (1.8 m)</b> from a mechanical air supply inlet. <b>3 ft</b> horizontally from a meter/regulator assembly, within 15 ft above it. <b>7 ft (2.1 m)</b> above a paved sidewalk or driveway on public property.</p>
       <p>Appliances that use indoor air need it for <b>combustion</b>, <b>dilution</b> (at the draft hood) and <b>ventilation</b> of the room. Exhaust fans and tight houses cause <b>depressurization</b>, which pulls flue gas back into the house.</p>`,
    k:["≥ 12 in. above grade or snow","12 in. from openings (≤ 100k Btu/h), 3 ft above that","6 ft from a mechanical air intake","3 ft from meter/regulator","Air for combustion, dilution and ventilation"] }
  ]},
{ id:"u10", n:10, t:"Water heaters & hydronics", s:"T&P valves, FVIR, boilers, expansion tanks", c:"#0B6FB8",
  vids:["water heater parts dip tube anode T&P valve explained","hydronic boiler pumping away expansion tank primary secondary"],
  pages:[
  { h:"Storage water heaters", fig:"wh",
    p:`<p>Cold water enters through the <b>dip tube</b> down to the bottom of the tank. Hot water leaves from the top. The <b>anode rod</b> corrodes first so the tank doesn't. A baffle in the flue tube slows the hot gases to pull more heat into the water.</p>
       <p>The <b>temperature and pressure (T&P) relief valve</b> opens at <b>150 psi or 99 °C (210 °F)</b>. Its discharge pipe is full size, has no valve, has no threads at the end, and runs down toward the floor.</p>
       <p><b>FVIR</b> (flammable vapour ignition resistant) heaters have a sealed combustion chamber and flame arrestor, so spilled gasoline vapour outside can't be ignited. Store water at <b>60 °C</b> or hotter to control Legionella, and use a mixing valve to deliver no more than <b>49 °C</b> at fixtures to prevent scalds.</p>`,
    k:["Dip tube: cold to the bottom","Anode: sacrificial","T&P: 150 psi / 99 °C (210 °F)","T&P discharge: full size, no valve, toward the floor","Store ≥ 60 °C, deliver ≤ 49 °C"] },
  { h:"Hot-water boilers", fig:"hydro",
    p:`<p>A residential boiler has a <b>30 psi relief valve</b>. A <b>pressure-reducing fill valve</b> keeps the system at about <b>12 psi</b> cold, behind a <b>backflow preventer</b> that protects the drinking water. The <b>expansion tank</b> takes up the water's expansion as it heats.</p>
       <p>Put the circulator <b>pumping away</b> from the point of no pressure change, where the expansion tank connects. In primary/secondary piping, the closely spaced tees are no more than <b>4 pipe diameters</b> apart.</p>
       <p>Non-condensing boilers need protection from cool return water, below about 54 °C (130 °F), or flue gas will condense and corrode them. Condensing boilers want <i>cool</i> return water so they can condense. Water heat formula: <b>Btu/h = 500 × GPM × ΔT</b>.</p>`,
    k:["Boiler relief 30 psi","Fill ≈ 12 psi with backflow preventer","Pump away from the expansion tank","Closely spaced tees ≤ 4 pipe diameters","Btu/h = 500 × GPM × ΔT"] },
  { h:"Tankless and combination systems", fig:null,
    p:`<p><b>Tankless</b> (on-demand) heaters fire when the flow sensor sees the <b>minimum activation flow</b>. They modulate the gas to hold the outlet temperature and are usually Category III or IV vented. Hard water scales the heat exchanger, so descale on schedule.</p>
       <p><b>Low water cut-offs</b> shut the burner off if the water level drops. They're required on steam boilers and on some hot-water boilers. Combination (combi) systems use one appliance for both space heating and domestic hot water. Keep potable water separate and protected.</p>`,
    k:["Tankless fires at minimum flow","Descale in hard water","LWCO stops the burner on low water"] }
  ]},
{ id:"u11", n:11, t:"Appliances & servicing", s:"Ranges, dryers, fireplaces, commissioning", c:"#5B6472",
  vids:["gas furnace commissioning startup combustion analysis","gas fireplace direct vent how it works"],
  pages:[
  { h:"Installing appliances", fig:null,
    p:`<p>Only install <b>certified</b> appliances (CSA or another accredited mark), following the <b>certified installation instructions</b>. The rating plate tells you the gas type, input, manifold pressure, clearances and temperature rise.</p>
       <p><b>Ranges</b> need no vent connection, but they need their clearances and an anti-tip bracket. <b>Dryers</b> exhaust to the outdoors, never into a chimney or gas vent, through metal duct with no screws poking into the airstream. <b>Direct-vent</b> appliances take all combustion air from outside and put all flue products outside.</p>
       <p>In a <b>bedroom or bathroom</b>, fuel-burning appliances must be direct vent. In a <b>garage</b>, burners and ignition sources sit at least <b>450 mm (18 in.)</b> off the floor unless the appliance is FVIR. Gas logs in a wood fireplace need the damper fixed open.</p>`,
    k:["Certified appliances, certified instructions","Dryer exhausts outdoors","Bedroom or bathroom: direct vent only","Garage: ignition ≥ 18 in. up unless FVIR","Gas logs: damper fixed open"] },
  { h:"Commissioning a new install", fig:null,
    p:`<p>Commissioning checklist: <b>leak test</b> every joint → check <b>inlet</b> pressure under load → set <b>manifold</b> pressure → <b>clock the input</b> → check flame and <b>combustion</b> (CO, O₂/CO₂) → check <b>venting</b> (draft, spillage) → run every <b>safety control</b> → check temperature rise → <b>teach the customer</b> how to operate it and what to do in an emergency.</p>
       <p>Sample flue gas at the flue or test port, <i>before</i> any draft hood dilution. Appliance certification standards allow up to <b>400 ppm air-free CO</b>, but a clean-burning appliance usually reads far lower. High CO means find the cause.</p>`,
    k:["Leak test → pressures → input → combustion → vent → safeties","Sample before the draft hood","400 ppm air-free CO = certification maximum","Always instruct the owner"] },
  { h:"Service and the customer", fig:null,
    p:`<p>Annual maintenance: inspect the heat exchanger, burners and flame, filters, venting and condensate system, and test every safety. Write down what you found and what you did.</p>
       <p>When you find a hazard, explain it in plain words, <b>leave written notice</b> (tag) and follow the shut-off rules. Good customer relations means being on time, keeping the place clean, and being honest about what's urgent and what can wait.</p>`,
    k:["Inspect, clean, test safeties, record","Explain hazards and leave written notice"] }
  ]}
];

/* question bank: a[0] is always the correct answer (shuffled at display) */
const Q = [
// u1
["u1",1,"Which Ontario act governs gas installations and gas technician certification?",["Technical Standards and Safety Act, 2000","Ontario Building Code Act","Ontario Energy Board Act","Environmental Protection Act"],"The TSSA Act, 2000 and its regulations (such as O. Reg. 212/01 and 215/01) govern fuels and certification."],
["u1",3,"Which regulation sets out fuel industry certificates such as the G2?",["O. Reg. 215/01","O. Reg. 212/01","O. Reg. 213/01","O. Reg. 217/01"],"215/01 is Fuel Industry Certificates. 212/01 is Gaseous Fuels; 213/01 is Fuel Oil; 217/01 is Liquid Fuels."],
["u1",2,"O. Reg. 212/01 deals with:",["Gaseous fuels","Fuel oil","Propane storage only","Elevating devices"],"212/01, Gaseous Fuels, covers gas installations and adopts CSA B149.1."],
["u1",1,"What is the main installation code for natural gas and propane appliances?",["CSA B149.1","CSA B149.2","CSA B52","CSA C22.1"],"B149.1 is the Natural Gas and Propane Installation Code. C22.1 is the electrical code; B52 is mechanical refrigeration."],
["u1",1,"CSA B149.2 covers:",["Propane storage and handling","Natural gas pipelines","Electrical wiring","Boiler pressure vessels"],"B149.2 is the Propane Storage and Handling Code."],
["u1",1,"What is the largest appliance input a G2 technician may work on?",["400,000 Btu/h","100,000 Btu/h","250,000 Btu/h","Unlimited"],"G2 scope is appliances up to and including 400,000 Btu/h. A G1 covers larger appliances."],
["u1",1,"A customer has a 600,000 Btu/h boiler. Which certificate is needed?",["G1","G2","G3","Any gas certificate"],"Inputs above 400,000 Btu/h are G1 work."],
["u1",2,"You find an immediate hazard. What should you do?",["Shut off the gas to the appliance or system, tag it and notify the owner","Note it on the invoice and leave","Tell the owner to call someone later","Fix it without telling anyone"],"An immediate hazard must be made safe right away: shut off, tag and notify."],
["u1",2,"A condition breaks the code but is not immediately dangerous. It is an:",["Unacceptable condition","Immediate hazard","Approved deviation","Minor variance"],"An unacceptable condition is tagged and the owner gets written notice that it must be corrected."],
["u1",1,"You smell gas when you walk into a house. What is the first thing to do?",["Get everyone out without operating switches, then call from outside","Turn on lights to find the leak","Open the furnace door to check the pilot","Use a lighter to test joints"],"Any spark could ignite gas. Evacuate first and call from a safe place."],
["u1",1,"Carbon monoxide is:",["Colourless, odourless and toxic","Blue and smells like rotten eggs","Heavier than propane","Harmless in small amounts indoors"],"CO can't be seen or smelled, which is why detectors and good combustion matter."],
["u1",1,"Early CO poisoning symptoms are often mistaken for:",["The flu","Sunburn","Allergies to dust","A sprained ankle"],"Headache, dizziness, nausea and fatigue feel like flu, especially if the whole household has them."],
["u1",1,"Why is odorant added to natural gas?",["So leaks can be detected by smell","To raise its heating value","To make it burn blue","To stop corrosion in pipes"],"Natural gas and propane have no smell of their own. Mercaptan odorant lets people notice leaks."],
["u1",1,"Which method must never be used to look for a gas leak?",["An open flame","Leak-detection solution","An electronic gas detector","Watching the meter test dial"],"Never use a flame. Use a solution, an electronic detector, or a pressure/meter test."],
["u1",1,"Before working on a furnace's electrical components you should:",["Disconnect and lock out power, then verify it is off","Only turn the thermostat down","Wear rubber gloves and work live","Remove the fuse from the thermostat"],"Isolate, lock out and test before you touch anything."],
["u1",2,"When doing gas work you must:",["Carry your certificate and produce it on request","Leave your certificate at the office","Show it only to the homeowner","Show it only if you are a G1"],"Certificate holders must have the certificate with them and show it when an inspector asks."],
// u2
["u2",1,"The specific gravity of natural gas is about:",["0.6","1.0","1.52","2.0"],"About 0.6, so it is lighter than air and rises."],
["u2",1,"The specific gravity of propane is about:",["1.52","0.6","1.0","0.3"],"Propane is about 1.5 times as heavy as air, so leaks collect in low areas."],
["u2",1,"Natural gas has a heating value of about:",["1,000 Btu/ft³","2,500 Btu/ft³","500 Btu/ft³","91,500 Btu/ft³"],"About 1,000 Btu/ft³ (≈ 37.3 MJ/m³). 91,500 is Btu per US gallon of liquid propane."],
["u2",2,"Propane vapour has a heating value of about:",["2,500 Btu/ft³","1,000 Btu/ft³","3,200 Btu/ft³","600 Btu/ft³"],"About 2,500 Btu/ft³ (≈ 93 MJ/m³)."],
["u2",2,"What are the limits of flammability for propane in air?",["2.4 % to 9.5 %","4 % to 16 %","0.5 % to 2 %","20 % to 40 %"],"Propane burns only between about 2.4 % and 9.5 % gas in air."],
["u2",2,"The lower limit of flammability for natural gas is about:",["4–5 % gas in air","0.5 % gas in air","15 % gas in air","25 % gas in air"],"Natural gas burns from about 4–5 % up to about 15–16 % gas in air."],
["u2",1,"The main component of natural gas is:",["Methane","Propane","Butane","Hydrogen"],"Natural gas is mostly methane (CH₄)."],
["u2",1,"Complete combustion of natural gas produces:",["Carbon dioxide and water vapour","Carbon monoxide and soot","Hydrogen and oxygen","Methane and nitrogen dioxide"],"CO₂ + H₂O, along with the nitrogen that came in with the air."],
["u2",2,"How much air does 1 ft³ of natural gas need for complete combustion?",["About 10 ft³","About 2 ft³","About 24 ft³","About 50 ft³"],"Theoretically about 9.5 ft³, rounded to 10 : 1."],
["u2",2,"How much air does 1 ft³ of propane need for complete combustion?",["About 24 ft³","About 10 ft³","About 5 ft³","About 40 ft³"],"About 23.8 ft³, rounded to 24 : 1."],
["u2",1,"Primary air in an atmospheric burner is:",["Air mixed with the gas before the burner ports","Air that reaches the flame from around it","Air used only to cool the cabinet","Air drawn in at the draft hood"],"Primary air is pulled in at the shutter and mixed in the venturi before the ports."],
["u2",2,"Yellow tipping on a natural gas flame usually means:",["Not enough primary air","Too much primary air","The gas pressure is too low","The vent is too large"],"Too little primary air gives a lazy, yellow-tipped flame that can soot."],
["u2",2,"Flames lifting off the burner ports suggest:",["Too much primary air or over-firing","Not enough primary air","A dirty flame sensor","A cracked thermocouple"],"Too much primary air, or a mix leaving the ports too fast (high pressure), lifts the flame."],
["u2",3,"Large, lazy flames floating around the combustion chamber indicate:",["Lack of secondary air or a blocked vent, so shut it down","Normal operation on propane","A thermostat set too high","Correct primary air"],"Floating flames are starved of oxygen, often from a blocked vent or heat exchanger. Treat it as a hazard."],
["u2",3,"Flashback happens when:",["The mix leaves the ports slower than the flame burns","The orifice is too small","There is too much secondary air","Manifold pressure is too high"],"If port speed drops below flame speed (low pressure, enlarged ports), the flame burns back into the burner."],
["u2",3,"The maximum theoretical (ultimate) CO₂ for natural gas combustion is about:",["11.7 %","3 %","20.9 %","50 %"],"About 11.7 % for natural gas (13.7 % for propane). Excess air lowers the measured CO₂."],
["u2",2,"Propane boils at about:",["−42 °C","0 °C","−162 °C","100 °C"],"−42 °C (−44 °F), which is why it vaporizes in tanks at most outdoor temperatures."],
["u2",3,"One volume of liquid propane expands to about how many volumes of vapour?",["270","27","1,000","10"],"About 1 : 270. A small liquid leak makes a lot of vapour."],
["u2",2,"Why do burners run with some excess air?",["To ensure complete combustion","To raise flue temperature","To make the flame yellow","To reduce the draft"],"A margin of extra air makes sure all the fuel burns. Too much excess air wastes heat up the vent."],
["u2",3,"Natural gas flue products start to condense below about:",["55 °C (130 °F)","100 °C (212 °F)","200 °C (390 °F)","0 °C (32 °F)"],"The water vapour dew point is about 55–57 °C. Condensing appliances are designed to go below it."],
// u3
["u3",1,"1 psi equals about how many inches of water column?",["27.7","14.7","2.31","12"],"1 psi ≈ 27.7 in. w.c. (2.31 is feet of water per psi.)"],
["u3",1,"Typical natural gas supply pressure to a house after the service regulator is about:",["7 in. w.c.","3.5 in. w.c.","11 in. w.c.","2 psi"],"About 7 in. w.c. (≈ 1.75 kPa) is standard low-pressure delivery."],
["u3",1,"Typical manifold pressure for a natural gas appliance is about:",["3.5 in. w.c.","7 in. w.c.","11 in. w.c.","14 in. w.c."],"About 3.5 in. w.c., but always check the rating plate."],
["u3",1,"Typical manifold pressure for a propane appliance is about:",["10–11 in. w.c.","3.5 in. w.c.","7 in. w.c.","2 psi"],"Propane manifolds usually run 10–11 in. w.c."],
["u3",2,"How do you read a U-tube manometer?",["Add how far one column fell to how far the other rose","Read only the column connected to gas","Read only the open column","Halve the reading of one column"],"The pressure is the total height difference between the two columns."],
["u3",2,"1 kPa equals about:",["4 in. w.c.","27.7 in. w.c.","1 in. w.c.","14.7 in. w.c."],"1 kPa ≈ 4.02 in. w.c."],
["u3",2,"Absolute pressure equals:",["Gauge pressure + atmospheric pressure","Gauge pressure − atmospheric pressure","Gauge pressure × 2","Atmospheric pressure only"],"psia = psig + 14.7 (kPa(a) = kPa(g) + 101.3)."],
["u3",2,"When clocking a gas meter you must:",["Turn off every other gas appliance and time the test dial","Run every appliance at once","Use the largest dial only","Take the reading from the bill"],"Only the appliance being tested may be running, or the reading is wrong."],
["u3",2,"Which formula gives gas flow from clocking the meter?",["ft³/h = 3600 × dial size ÷ seconds per revolution","ft³/h = seconds × dial size","ft³/h = 60 × seconds ÷ dial size","ft³/h = dial size ÷ 3600"],"There are 3600 seconds in an hour; multiply by the dial size and divide by the time for one turn."],
["u3",2,"One therm equals:",["100,000 Btu","1,000 Btu","3,412 Btu","1,000,000 Btu"],"1 therm = 100,000 Btu."],
["u3",2,"1 kilowatt equals about:",["3,412 Btu/h","1,000 Btu/h","100,000 Btu/h","27.7 Btu/h"],"1 kW ≈ 3,412 Btu/h."],
["u3",3,"Under Boyle's law, if the absolute pressure of a gas doubles at constant temperature, its volume:",["Halves","Doubles","Stays the same","Quadruples"],"P₁V₁ = P₂V₂. Double the pressure and the volume halves."],
["u3",3,"Gas flow through a fixed orifice changes with:",["The square root of the pressure","The pressure squared","The pressure directly","The temperature only"],"Q ∝ √P, so doubling pressure raises flow by about 41 %."],
["u3",3,"Pressure measured at a regulator outlet with all appliances off is called:",["Lock-up pressure","Operating pressure","Manifold pressure","Atmospheric pressure"],"With no flow the regulator closes tight at lock-up, which is slightly above its set point."],
["u3",2,"Manifold pressure should be checked:",["With the burner operating","With the gas valve off","Only on propane","With the meter removed"],"Manifold pressure is a flowing (dynamic) reading, taken while the burner fires."],
// u4
["u4",1,"Thread compound on gas pipe joints goes on:",["The male threads only","The female threads only","Both threads","No threads; use tape inside the fitting"],"On the male threads only, so it can't be pushed into the pipe."],
["u4",1,"What is a sediment trap for?",["To catch dirt and scale before it reaches the appliance controls","To store extra gas","To reduce pressure","To vent the regulator"],"A tee with a capped nipple lets debris drop out at the appliance inlet."],
["u4",2,"The capped nipple of a sediment trap should be at least:",["3 in. (75 mm)","1 in. (25 mm)","12 in. (300 mm)","½ in. (13 mm)"],"At least 3 in. (75 mm)."],
["u4",2,"Low-pressure (7 in. w.c.) pipe sizing tables are usually based on a pressure drop of:",["0.5 in. w.c.","3.5 in. w.c.","2 psi","0.05 in. w.c."],"A 0.5 in. w.c. drop leaves enough pressure for the appliance regulators."],
["u4",2,"A branch gas system is sized using:",["The total load and the length of the longest run","The shortest run only","The number of fittings only","The meter size only"],"The longest-length method: total connected load and the longest run from the meter."],
["u4",3,"What is the minimum test pressure for new piping that will run at 0.5 psig or less?",["15 psig (100 kPa)","7 in. w.c.","3 psig","100 psig"],"At least 15 psig (100 kPa), held for the time the code table sets."],
["u4",2,"Which medium is not permitted for pressure testing gas piping?",["Oxygen","Air","Nitrogen","Carbon dioxide"],"Never oxygen: it's a fire and explosion hazard. Use air or an inert gas."],
["u4",1,"Which is an approved way to find a leak at a joint?",["Leak-detection solution","A lit match","Your sense of touch","Shaking the pipe"],"Use a bubble solution or an electronic detector."],
["u4",3,"Horizontal ½ in. steel gas pipe should be supported about every:",["6 ft (1.8 m)","12 ft (3.6 m)","2 ft (0.6 m)","20 ft (6 m)"],"About 6 ft for ½ in., 8 ft for ¾–1 in., 10 ft for 1¼ in. and larger."],
["u4",2,"Unions in gas piping must:",["Not be concealed inside walls or ceilings","Be installed in every 10 ft of pipe","Be painted red","Be soldered"],"Unions must stay accessible, not hidden."],
["u4",2,"CSST gas piping must be:",["Bonded as required by the manufacturer and the code","Painted yellow only","Installed outdoors only","Joined with soft solder"],"Bonding protects CSST from damage by lightning-induced currents."],
["u4",2,"Copper gas tubing may be joined with:",["Flare fittings or brazing","Soft solder","Duct tape and clamps","Compression rubber"],"Flare fittings or brazed joints. Soft solder isn't allowed."],
["u4",2,"After testing, new piping should be purged:",["To a safe location, such as outdoors or through a burner with steady ignition","Into the basement","Into a closed combustion chamber with no ignition","Into the return-air duct"],"Never purge into a confined space where a mix could build up."],
["u4",2,"Gas piping must not be installed:",["Inside an air duct or plenum","Through a basement","Along a joist","Outdoors"],"Never in ducts, plenums, chimneys or elevator shafts."],
["u4",1,"Each appliance needs an accessible manual shut-off valve located:",["Upstream of the union and the appliance controls","Downstream of the gas valve","On the roof","Inside the burner box"],"So the union and controls can be serviced with the gas shut off."],
// u5
["u5",1,"The three working parts of a regulator are:",["Spring, diaphragm and valve","Orifice, burner and pilot","Thermocouple, magnet and seat","Gauge, vent and union"],"Spring = loading, diaphragm = sensing, valve = restricting."],
["u5",1,"Turning the adjusting spring tighter will:",["Raise the outlet pressure","Lower the outlet pressure","Close the vent","Change the gas type"],"More spring force holds the valve open longer, raising outlet pressure."],
["u5",2,"Lock-up pressure is:",["The pressure at which the regulator shuts tight with no flow","The highest inlet pressure allowed","The pressure at the burner","The relief valve setting"],"At no flow the regulator closes, at a pressure slightly above the set point."],
["u5",3,"Droop (offset) in a regulator is:",["The drop in outlet pressure as flow increases","A rise in inlet pressure","A leaking vent","The change from summer to winter"],"As flow increases the spring stretches, so outlet pressure sags a little."],
["u5",2,"A regulator vent from an indoor regulator must:",["Be piped to the outdoors unless the regulator has a vent-limiting device","Be capped tight","Discharge into the furnace","Point at the ceiling"],"If the diaphragm fails, gas escapes from the vent, so it must go outside."],
["u5",2,"Gas coming out of a regulator vent usually means:",["A ruptured diaphragm","Normal operation","Low inlet pressure","A clean filter"],"The diaphragm seals the vent side. Gas there means it has failed."],
["u5",2,"In a two-stage propane system, the first-stage regulator usually delivers about:",["10 psig","11 in. w.c.","125 psig","2 in. w.c."],"The first stage drops tank pressure to about 10 psig."],
["u5",1,"The second-stage propane regulator usually delivers about:",["11 in. w.c.","3.5 in. w.c.","10 psig","7 in. w.c."],"About 11 in. w.c. to the appliances."],
["u5",1,"Propane cylinders and tanks are filled to no more than:",["80 % liquid","50 % liquid","95 % liquid","100 % liquid"],"80 % leaves vapour space for the liquid to expand."],
["u5",1,"An OPD on a propane cylinder:",["Prevents overfilling","Adds odorant","Regulates outlet pressure","Measures gas flow"],"Overfill prevention device."],
["u5",1,"Where should propane cylinders be stored?",["Outdoors, upright, away from building openings","In the basement","In an attached garage on its side","Inside a closet"],"Propane is heavier than air and pools in low areas, so store cylinders outdoors."],
["u5",2,"Propane vapour pressure in a tank:",["Rises as temperature rises","Is fixed at 11 in. w.c.","Falls as temperature rises","Depends only on how full the tank is"],"Vapour pressure follows temperature, not fill level."],
["u5",2,"A propane cylinder's relief valve must be in:",["The vapour space","The liquid space","The regulator","The meter"],"That's why cylinders stand upright: the relief valve must vent vapour, not liquid."],
["u5",2,"Converting a natural gas appliance to propane normally means:",["Installing smaller orifices and converting the regulator, per the manufacturer's kit","Drilling the orifices larger","Only raising the gas pressure","No changes"],"Use the certified conversion kit: orifices, regulator spring or setting, pilot."],
// u6
["u6",1,"The burner orifice (spud):",["Meters the gas into the burner and sets the input","Mixes secondary air","Proves the flame","Vents the regulator"],"Orifice size and manifold pressure set how much gas flows."],
["u6",1,"For the same input, propane orifices are:",["Smaller than natural gas orifices","Larger than natural gas orifices","The same size","Not needed"],"Propane has about 2.5 times the energy per ft³, so less volume is needed."],
["u6",2,"A thermocouple produces about:",["25–30 mV DC","24 V AC","750 mV AC","120 V AC"],"About 25–30 mV open circuit, enough to hold a safety magnet."],
["u6",2,"A thermopile can produce up to about:",["750 mV","30 mV","24 V","1.5 V"],"A thermopile is many thermocouples in series, up to about 750 mV."],
["u6",2,"A thermocouple works because:",["Two different metals joined and heated produce a voltage","It burns gas into electricity","It is a small battery","It measures resistance"],"This is the thermoelectric (Seebeck) effect."],
["u6",2,"What kind of signal does flame rectification produce?",["A DC microamp signal","A 24 V AC signal","A millivolt AC signal","A pressure signal"],"The flame rectifies AC into a small DC microamp current."],
["u6",3,"For flame rectification, the burner ground area should be at least:",["4 times the flame rod area","Equal to the flame rod area","Half the flame rod area","10 times smaller than the rod"],"A ground area at least 4 times larger makes the flame conduct mostly one way."],
["u6",2,"When handling a hot surface igniter you should:",["Not touch the element with bare fingers","Sand it before installing","Bend it to fit","Wet it first"],"Skin oils create hot spots that crack silicon carbide and silicon nitride igniters."],
["u6",2,"With an intermittent pilot (IPI) system:",["The pilot is lit by spark on each call and proven before the main valve opens","The pilot burns all the time","There is no pilot at all","The main burner lights first"],"IPI saves gas because the pilot only burns during a call."],
["u6",1,"Direct spark ignition (DSI) lights:",["The main burner directly","A standing pilot","A thermocouple","The igniter"],"No pilot: the spark lights the main burner."],
["u6",2,"Burners light, run a few seconds, shut off, retry, then lock out. The most likely cause is:",["A dirty or misplaced flame sensor","An empty propane tank","A high limit open from the start","A tripped breaker"],"The flame isn't being proven, so check and clean the flame sensor and its ground."],
["u6",3,"How should a flame rod be cleaned?",["Lightly, with fine steel wool or emery cloth","With a file","With water and soap only","Never; always replace it"],"Gently remove the oxide layer without scratching the rod."],
["u6",3,"A standing pilot flame should surround about how much of the thermocouple tip?",["10–13 mm (⅜–½ in.)","1 mm","50 mm","None; it should only touch the side"],"About the top ⅜ to ½ in."],
["u6",2,"With 100 % shut-off, when the pilot fails:",["Both pilot and main gas shut off","Only the main gas shuts off","Only the pilot shuts off","Nothing happens"],"100 % shut-off closes everything."],
// u7
["u7",1,"Ohm's law states:",["E = I × R","P = R ÷ I","E = P × R","I = E × R"],"Voltage = current × resistance."],
["u7",2,"In a series circuit:",["The same current flows through every load","Each load gets the full voltage","Resistance goes down as loads are added","Current splits between branches"],"Series: one path, same current, resistances add."],
["u7",2,"In a parallel circuit:",["Each branch gets the same voltage","The same current flows through every load","Resistances simply add","Opening one branch kills all branches"],"Parallel branches share the supply voltage."],
["u7",1,"A furnace control transformer typically supplies:",["24 V AC","120 V DC","240 V AC","750 mV DC"],"A class 2 transformer steps 120 V down to 24 V AC."],
["u7",1,"The W terminal on a thermostat controls:",["Heating","Cooling","The fan","Common"],"W = heat. Y = cool, G = fan, R = 24 V hot, C = common."],
["u7",1,"The G terminal on a thermostat controls:",["The indoor fan","Heating","Cooling","24 V hot"],"G energizes the blower."],
["u7",2,"A thermostat's heat anticipator should be set to:",["The current drawn by the heating control circuit","24","The room temperature","The furnace input in kW"],"Measure the gas valve circuit current and match the anticipator to it."],
["u7",1,"The high limit switch:",["Opens on excessive temperature and shuts off the gas","Starts the blower","Proves the inducer","Lights the pilot"],"It's a normally closed safety that opens on overheating."],
["u7",1,"The pressure switch on an induced-draft furnace:",["Proves the inducer is moving flue gas before ignition","Controls gas pressure","Opens on high temperature","Measures manifold pressure"],"No proven draft means no ignition."],
["u7",2,"A manual-reset flame rollout switch has tripped. You should:",["Find and fix the cause, such as a blocked heat exchanger or vent, before resetting","Reset it and leave","Jumper it out","Replace it with an automatic switch"],"Rollout means flame is escaping the burner area, which is a serious warning."],
["u7",2,"To measure current with a standard multimeter, the meter goes:",["In series with the load","In parallel with the load","Across the transformer primary","Nowhere; it can't be done"],"Current must flow through the meter. A clamp meter avoids breaking the circuit."],
["u7",1,"Continuity and resistance checks should be done:",["With the power off","With full power on","Only on 120 V circuits","With the gas on"],"An ohmmeter on a live circuit gives false readings and can be damaged."],
["u7",2,"Safety limit switches are normally:",["Closed, so a failure opens the circuit","Open","Bypassed","Wired in parallel"],"NC safeties in series fail safe."],
["u7",3,"On a two-stage thermostat, the second stage of heat is usually terminal:",["W2","Y2","G2","O"],"W1 is first stage and W2 is second stage heat."],
// u8
["u8",1,"The furnace temperature rise must be:",["Within the range on the rating plate","As high as possible","Below 10 °F","Exactly 100 °F"],"Check that supply minus return falls inside the listed range."],
["u8",2,"A temperature rise above the rating plate range usually means:",["Not enough airflow, such as a dirty filter","Too much airflow","Gas pressure too low","An oversized vent"],"Low airflow overheats the heat exchanger and trips the limit."],
["u8",2,"A mid-efficiency (about 80 %) furnace is typically:",["Induced draft and Category I","Condensing and Category IV","Natural draft with a standing pilot only","Category III positive pressure"],"Mid-efficiency furnaces use an inducer and vent into Type B (Category I)."],
["u8",1,"A high-efficiency (90 %+) furnace is:",["Condensing, with a secondary heat exchanger","Natural draft","Non-condensing Category I","Vented into a masonry chimney"],"It condenses flue gas to recover extra heat and is Category IV."],
["u8",2,"Condensate from a high-efficiency furnace is:",["Acidic, so it needs a proper drain and often a neutralizer","Clean drinking water","Alkaline and harmless","Flammable"],"Acidic condensate can corrode metal and drains."],
["u8",1,"The main danger of a cracked heat exchanger is:",["Flue products, including CO, entering the supply air","Higher efficiency","Noisy bearings","Low gas pressure"],"Treat it as an immediate hazard."],
["u8",2,"What is the correct start-up order for an induced-draft furnace with HSI?",["Inducer → pressure switch → igniter → gas valve → flame proof → blower","Blower → gas valve → inducer → igniter","Gas valve → igniter → inducer → blower","Igniter → blower → inducer → gas valve"],"Draft must be proven before ignition, and the blower comes on after the heat exchanger warms."],
["u8",1,"Why does the blower wait before starting on a call for heat?",["To let the heat exchanger warm so cold air isn't blown","To save the filter","To test the gas valve","To cool the igniter"],"That's the blower on-delay."],
["u8",2,"After the call for heat ends, the inducer keeps running briefly to:",["Post-purge flue products from the heat exchanger","Cool the thermostat","Prove the flame","Recharge the transformer"],"Post-purge clears the combustion chamber."],
["u8",2,"The sensible heat formula for air is:",["Btu/h = 1.08 × CFM × ΔT","Btu/h = 500 × CFM × ΔT","Btu/h = 3,412 × CFM","Btu/h = CFM ÷ ΔT"],"1.08 = 60 min × 0.075 lb/ft³ × 0.24 Btu/lb·°F."],
["u8",3,"The typical maximum total external static pressure for a residential furnace is about:",["0.5 in. w.c.","7 in. w.c.","3.5 in. w.c.","27.7 in. w.c."],"Most residential blowers are rated around 0.5 in. w.c. TESP; check the manual."],
["u8",3,"A downflow furnace installed on a combustible floor needs:",["The manufacturer's certified combustible-floor subbase","No special part","A sheet of plywood","Ceramic tile only"],"The certified subbase is needed to keep clearance to combustibles."],
["u8",1,"The furnace air filter belongs:",["On the return side, before the blower","On the supply side after the heat exchanger","In the vent","At the gas valve"],"It protects the blower and heat exchanger."],
["u8",2,"Return air for a furnace must never be taken from:",["A garage","A hallway","A living room","A bedroom with a return grille"],"Garage air can carry CO and fuel vapours into the house."],
// u9
["u9",1,"A Category I appliance has:",["Negative vent pressure and is non-condensing","Positive vent pressure and is condensing","Positive vent pressure and is non-condensing","Negative vent pressure and is condensing"],"Category I: natural-draft or fan-assisted, non-condensing, negative vent."],
["u9",1,"A Category IV appliance has:",["Positive vent pressure and is condensing","Negative vent pressure and is non-condensing","Negative vent pressure and is condensing","No vent at all"],"Category IV: high-efficiency, positive, condensing."],
["u9",2,"Type B gas vent is suitable for:",["Category I appliances","Category IV appliances","Solid fuel stoves","Any positive-pressure appliance"],"Type B is for negative-pressure, non-condensing (Category I) venting."],
["u9",2,"In Canada, Category II, III and IV vent systems must be certified to:",["ULC-S636","CSA B52","ULC-S102","CSA C22.1"],"ULC-S636 covers special gas vent (BH) systems, including plastic vent."],
["u9",2,"Which is not a function of a draft hood?",["Raising burner input","Letting flue gas escape if the vent is blocked","Stopping downdrafts from reaching the burner","Bringing in dilution air to steady the draft"],"A draft hood doesn't change input."],
["u9",2,"A vent connector must rise toward the vent at least:",["¼ in. per foot (20 mm/m)","1 in. per foot","Nothing; flat is fine","3 in. per foot"],"A steady upward slope keeps hot gases moving."],
["u9",2,"The clearance from Type B vent to combustibles is generally:",["1 in. (25 mm)","6 in. (150 mm)","18 in. (450 mm)","0 in."],"Type B double-wall vent needs 1 in. unless its listing says otherwise."],
["u9",3,"A single-wall vent connector on a draft-hood appliance typically needs how much clearance to combustibles?",["6 in. (150 mm)","1 in. (25 mm)","36 in. (900 mm)","0 in."],"6 in. for draft-hood-equipped appliances unless the listing says otherwise."],
["u9",3,"A gravity gas vent should end at least how far above the highest draft hood it serves?",["5 ft (1.5 m)","1 ft (0.3 m)","15 ft (4.5 m)","No requirement"],"At least 5 ft of height to develop draft."],
["u9",2,"A vent terminal must be at least how high above grade or expected snow?",["12 in. (300 mm)","1 in. (25 mm)","6 ft (1.8 m)","24 in. (600 mm)"],"12 in. above grade or the expected snow level."],
["u9",3,"For an appliance of 100,000 Btu/h or less, the vent terminal must be at least how far from a window or door that opens?",["12 in. (300 mm)","3 ft (900 mm)","6 in. (150 mm)","10 ft (3 m)"],"12 in. up to 100,000 Btu/h and 3 ft above that (Canadian clearances)."],
["u9",3,"Minimum clearance from a vent terminal to a mechanical air supply inlet:",["6 ft (1.8 m)","12 in. (300 mm)","3 ft (900 mm)","15 ft (4.5 m)"],"6 ft from a mechanical (fan-driven) air supply inlet."],
["u9",3,"A vent terminal must be at least how far horizontally from a gas meter/regulator assembly (within 15 ft above it)?",["3 ft (900 mm)","12 in. (300 mm)","6 ft (1.8 m)","10 ft (3 m)"],"3 ft horizontally, to a height of 15 ft above the meter/regulator."],
["u9",2,"A spillage test should be done:",["Under worst-case conditions: exhaust fans on, doors closed","With all windows open","With the appliance off","Only in summer"],"Worst-case depressurization shows whether the vent can still draft."],
["u9",3,"A furnace is removed from a vent shared with a water heater. The main concern is:",["The vent may now be oversized for the water heater alone","The water heater will run hotter","Gas pressure will rise","There is no concern"],"An orphaned water heater on a large, cold vent may not draft. Resize or reline it."],
["u9",2,"Air supplied to an appliance room is used for:",["Combustion, dilution and ventilation","Combustion only","Cooling the gas meter","Pressurizing the vent"],"Combustion air, dilution air for the draft hood, and ventilation air."],
["u9",2,"Can a Category IV appliance be common-vented with a Category I appliance?",["No, never","Yes, always","Yes, if the vent is larger","Only in summer"],"A positive-pressure vent would push flue gas out of the natural-draft appliance."],
["u9",2,"House depressurization from exhaust fans can cause:",["Backdrafting and spillage of flue gases","Higher gas pressure","Better draft","Lower CO"],"Negative house pressure can pull flue gas back down the vent."],
// u10
["u10",1,"A T&P relief valve on a water heater opens at:",["150 psi or 99 °C (210 °F)","30 psi or 60 °C","12 psi or 49 °C","300 psi or 120 °C"],"150 psi / 210 °F is the standard setting."],
["u10",1,"The dip tube in a storage water heater:",["Brings cold water to the bottom of the tank","Holds the anode","Drains sediment","Carries flue gas"],"It keeps incoming cold water from mixing with the hot water at the top."],
["u10",1,"The anode rod's job is to:",["Corrode in place of the tank","Heat the water","Sense temperature","Hold the T&P valve"],"It's a sacrificial anode."],
["u10",2,"An FVIR water heater is designed to:",["Stop flammable vapours outside the heater from being ignited","Raise efficiency to 95 %","Vent without a chimney","Run on oil"],"FVIR stands for flammable vapour ignition resistant."],
["u10",2,"To control Legionella and also prevent scalding, water is commonly:",["Stored at 60 °C or more and delivered at 49 °C or less through a mixing valve","Stored at 40 °C","Delivered at 70 °C","Stored at 30 °C"],"Hot storage controls bacteria; a tempering valve protects people."],
["u10",2,"A T&P discharge pipe must:",["Be full size with no valve, run down toward the floor, and have no threaded end","Be reduced to ¼ in.","Have a shut-off valve","Run upward to the ceiling"],"Nothing may restrict or block the relief path."],
["u10",2,"A typical residential hot-water boiler relief valve is set at:",["30 psi","150 psi","12 psi","3 psi"],"30 psi for typical residential hydronic boilers."],
["u10",2,"A residential hydronic fill (pressure-reducing) valve is commonly set to about:",["12 psi","30 psi","60 psi","2 psi"],"About 12 psi cold fill pressure."],
["u10",1,"The expansion tank in a hydronic system:",["Absorbs the expansion of the water as it heats","Stores hot water for showers","Raises pressure on purpose","Separates air from water"],"Without it, the pressure would rise until the relief valve opened."],
["u10",3,"The circulator should be installed:",["Pumping away from the point of no pressure change (expansion tank connection)","Pumping into the expansion tank","On the relief valve line","Anywhere; it doesn't matter"],"Pumping away raises system pressure and helps get rid of air."],
["u10",3,"Primary/secondary closely spaced tees should be no more than how far apart?",["4 pipe diameters","12 pipe diameters","1 m","Any distance"],"Close spacing hydraulically separates the two loops."],
["u10",3,"For a condensing boiler to actually condense, return water should be below about:",["54 °C (130 °F)","82 °C (180 °F)","100 °C (212 °F)","20 °C (68 °F) only"],"Flue gases condense when the heat exchanger is below their dew point, about 54–57 °C."],
["u10",3,"A non-condensing boiler with very cool return water may suffer:",["Flue gas condensation and corrosion","Higher efficiency with no downside","Low gas pressure","Overheating"],"Use boiler protection (bypass or mixing) to keep return temperatures up."],
["u10",2,"The heat formula for water is:",["Btu/h = 500 × GPM × ΔT","Btu/h = 1.08 × GPM × ΔT","Btu/h = 3,412 × GPM","Btu/h = GPM ÷ ΔT"],"500 ≈ 8.33 lb/gal × 60 min/h × 1 Btu/lb·°F."],
["u10",2,"A backflow preventer on the boiler fill line protects:",["The drinking water supply","The circulator","The expansion tank","The vent"],"It stops boiler water from flowing back into the potable supply."],
["u10",2,"A low water cut-off:",["Shuts the burner off if the boiler water level is too low","Adds water automatically","Lowers the relief pressure","Controls the zone valves"],"It prevents dry firing, and it's required on steam boilers."],
["u10",2,"A tankless water heater fires when:",["The flow sensor detects the minimum activation flow","The tank temperature drops","The thermostat calls","The T&P opens"],"No flow, no fire."],
// u11
["u11",2,"A domestic gas range:",["Doesn't need a vent connection but needs its clearances and an anti-tip device","Must be vented with Type B","Must be direct vent","Can't be installed in a kitchen"],"Ranges are exempt from venting but must follow clearances and anti-tip requirements."],
["u11",2,"A gas dryer exhaust must:",["Go to the outdoors and never into a chimney or gas vent","Go into the attic","Go into the furnace vent","Discharge into the basement"],"Lint and moisture would block a vent and add fire risk."],
["u11",1,"A direct-vent appliance:",["Takes all combustion air from outdoors and vents all products outdoors","Uses room air for combustion","Needs a draft hood","Has no vent"],"It's a sealed-combustion appliance."],
["u11",3,"Gas logs are installed in a wood-burning fireplace. The damper must be:",["Fixed open","Closed","Removed and discarded","Painted"],"A closed damper would send flue products into the room."],
["u11",2,"What is the correct commissioning order?",["Leak test, pressures, clock input, combustion, venting, safeties, instruct the customer","Light it and leave","Instruct the customer, then leak test next visit","Combustion test before leak test"],"Start safe (leak test), then set it up, prove it, and teach the owner."],
["u11",2,"To verify an appliance's actual input, you:",["Clock the meter and compare it to the rating plate","Read the thermostat","Measure temperature rise only","Check the gas bill"],"Clocking gives the real gas rate."],
["u11",2,"Where should a combustion analyzer sample flue gas on a draft-hood appliance?",["In the flue before draft hood dilution","At the top of the chimney","In the supply air duct","At the return grille"],"After the draft hood, dilution air distorts the readings."],
["u11",3,"Appliance certification standards allow a maximum of about:",["400 ppm CO, air-free","5,000 ppm CO","9 ppm CO, as-measured","0 ppm only"],"400 ppm air-free is the certification limit. Clean appliances usually read much lower."],
["u11",1,"Annual maintenance on a furnace should include:",["Inspecting the heat exchanger, burners, filter and venting, and testing the safeties","Only changing the filter","Only checking the thermostat","Raising the gas pressure"],"A full inspection and a safety test every year."],
["u11",1,"Before installation, an appliance in Ontario must be:",["Certified by an accredited agency","Second-hand only","Imported","Painted"],"Only certified appliances may be installed."],
["u11",3,"A fuel-burning appliance installed in a bedroom or bathroom must be:",["Direct vent","Natural draft","Unvented","Electric only"],"Direct vent keeps combustion fully sealed from the room."],
["u11",3,"In a residential garage, burners and ignition sources must be at least how far above the floor, unless the appliance is FVIR?",["450 mm (18 in.)","100 mm (4 in.)","1.5 m (5 ft)","0 mm"],"18 in. keeps ignition sources above heavier-than-air fuel vapours."],
["u11",1,"After finding a hazard at a customer's home, you should:",["Explain it clearly and leave written notice","Say nothing to avoid worry","Post it online","Charge extra without explaining"],"Clear communication and documentation protect everyone."],
["u11",1,"Which is found on an appliance rating plate?",["Input, gas type and manifold pressure","The owner's phone number","The house address","The installer's certificate number only"],"The rating plate is your spec sheet: input, gas, pressures, clearances, temperature rise."]
].map((r,i)=>({id:"q"+i,u:r[0],d:r[1],q:r[2],a:r[3],e:r[4]}));

const CARDS = [
["u1","Act that governs gas work in Ontario","Technical Standards and Safety Act, 2000"],
["u1","O. Reg. 212/01","Gaseous Fuels"],
["u1","O. Reg. 215/01","Fuel Industry Certificates"],
["u1","CSA B149.1","Natural Gas and Propane Installation Code"],
["u1","CSA B149.2","Propane Storage and Handling Code"],
["u1","G2 input limit","Up to and including 400,000 Btu/h"],
["u1","Immediate hazard","Shut off, tag, notify"],
["u1","Gas smell indoors","Evacuate, no switches, call from outside"],
["u2","Natural gas specific gravity","≈ 0.6 (lighter than air)"],
["u2","Propane specific gravity","≈ 1.52 (heavier than air)"],
["u2","Natural gas heating value","≈ 1,000 Btu/ft³ (37.3 MJ/m³)"],
["u2","Propane heating value","≈ 2,500 Btu/ft³ (93 MJ/m³)"],
["u2","Propane flammability range","2.4 – 9.5 % in air"],
["u2","Natural gas flammability range","≈ 4 – 16 % in air"],
["u2","Air for 1 ft³ natural gas","≈ 10 ft³"],
["u2","Air for 1 ft³ propane","≈ 24 ft³"],
["u2","Yellow tipping","Not enough primary air"],
["u2","Lifting flames","Too much primary air or over-firing"],
["u2","Propane boiling point","−42 °C"],
["u2","Ultimate CO₂, natural gas","≈ 11.7 %"],
["u3","1 psi","≈ 27.7 in. w.c."],
["u3","1 kPa","≈ 4 in. w.c."],
["u3","Natural gas supply pressure","≈ 7 in. w.c."],
["u3","Natural gas manifold pressure","≈ 3.5 in. w.c."],
["u3","Propane manifold pressure","≈ 10 – 11 in. w.c."],
["u3","Meter clocking","ft³/h = 3600 × dial ÷ seconds"],
["u3","1 kW","3,412 Btu/h"],
["u3","1 therm","100,000 Btu"],
["u3","psia","psig + 14.7"],
["u3","Double the manifold pressure","Input × √2 ≈ 1.41"],
["u4","Thread compound goes on","Male threads only"],
["u4","Sediment trap nipple","≥ 3 in. (75 mm)"],
["u4","Sizing pressure drop (7 in. system)","0.5 in. w.c."],
["u4","Test pressure, ≤ 0.5 psig piping","≥ 15 psig (100 kPa)"],
["u4","Never test with","Oxygen"],
["u4","½ in. steel pipe support","Every 6 ft (1.8 m)"],
["u4","CSST must be","Bonded"],
["u4","Copper tubing joints","Flare or braze, no soft solder"],
["u5","Regulator parts","Spring (load), diaphragm (sense), valve (restrict)"],
["u5","Tighten the regulator spring","Higher outlet pressure"],
["u5","Lock-up","Shuts tight at no flow, slightly above set point"],
["u5","Gas out of a regulator vent","Ruptured diaphragm"],
["u5","Propane first stage","≈ 10 psig"],
["u5","Propane second stage","≈ 11 in. w.c."],
["u5","Maximum propane fill","80 % liquid"],
["u5","Propane cylinder relief valve","In the vapour space, so stand it upright"],
["u6","Thermocouple output","≈ 25 – 30 mV DC"],
["u6","Thermopile output","Up to ≈ 750 mV"],
["u6","Flame rectification signal","DC microamps"],
["u6","Flame rod ground area","≥ 4 × rod area"],
["u6","Lights, then drops out","Dirty flame sensor"],
["u6","HSI handling","No bare fingers"],
["u6","Propane orifice vs natural gas","Smaller"],
["u7","Ohm's law","E = I × R"],
["u7","Power","P = E × I"],
["u7","Thermostat R / W / G / Y / C","24 V hot / heat / fan / cool / common"],
["u7","Heat anticipator setting","Current of the gas valve circuit"],
["u7","Pressure switch","Proves the inducer draft"],
["u7","Rollout switch","Manual reset, so find the blockage"],
["u7","Measure current","Meter in series (or clamp)"],
["u8","Furnace start-up order","Inducer → pressure switch → ignite → gas → prove → blower"],
["u8","Sensible heat (air)","Btu/h = 1.08 × CFM × ΔT"],
["u8","High temperature rise","Low airflow (dirty filter)"],
["u8","Mid-efficiency furnace","≈ 80 %, Category I"],
["u8","High-efficiency furnace","≥ 90 %, Category IV, condensing"],
["u8","Cracked heat exchanger","Immediate hazard: CO into the air"],
["u8","Return air never from","A garage"],
["u9","Category I","Negative, non-condensing, Type B"],
["u9","Category IV","Positive, condensing"],
["u9","Category II–IV vent standard","ULC-S636"],
["u9","Vent connector slope","Rise ≥ ¼ in./ft"],
["u9","Type B clearance","1 in. (25 mm)"],
["u9","Terminal above grade","≥ 12 in. (300 mm)"],
["u9","Terminal to window (≤ 100k Btu/h)","12 in. (300 mm)"],
["u9","Terminal to mechanical air intake","6 ft (1.8 m)"],
["u9","Terminal to meter/regulator","3 ft (900 mm)"],
["u9","Gravity vent height","≥ 5 ft above highest draft hood"],
["u10","T&P relief setting","150 psi / 99 °C (210 °F)"],
["u10","Store / deliver hot water","≥ 60 °C / ≤ 49 °C"],
["u10","Boiler relief valve","30 psi"],
["u10","Hydronic fill pressure","≈ 12 psi"],
["u10","Water heat formula","Btu/h = 500 × GPM × ΔT"],
["u10","Circulator placement","Pumping away from the expansion tank"],
["u10","Closely spaced tees","≤ 4 pipe diameters"],
["u10","FVIR","Flammable vapour ignition resistant"],
["u11","Bedroom or bathroom appliance","Direct vent only"],
["u11","Garage ignition height","≥ 450 mm (18 in.) unless FVIR"],
["u11","Gas logs in a fireplace","Damper fixed open"],
["u11","Dryer exhaust","Outdoors only"],
["u11","CO certification limit","400 ppm air-free"],
["u11","Commissioning starts with","A leak test"]
].map((r,i)=>({id:"c"+i,u:r[0],f:r[1],b:r[2]}));

return { UNITS, Q, CARDS };
})();
