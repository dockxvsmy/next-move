// Subject/form chapter | title | brief | measured result | unit | variable values | working | keys | decision | maximum or minimum
const rows=`
P42|Last bend|A bus camera shows a speed of @ m/s. The driver reacts in 0.8 s before braking. At constant speed during that delay, how far does the bus travel?|Reaction distance|m|10 15 20|@ × 0.8|8 12 16|Keep the proposed 13 m reaction allowance|max13
P42|Coaster catch|A test car starts from rest and accelerates uniformly at 2 m/s² for @ s. The catch has a speed limit.|Entry speed|m/s|3 5 7|0 + 2 × @|6 10 14|Use the 11 m/s catch|max11
P42|Harbour drift|A 400 kg skiff drifts towards a floating barrier at @ m/s. The harbour team needs its incoming momentum.|Momentum|kg·m/s|1 2 3|400 × @|400 800 1200|Keep the barrier rated for 900 kg·m/s|max900
P42|Helmet lab|A pad stops a headform with momentum @ kg·m/s in 0.02 s. Estimate the magnitude of the average net force.|Average force|N|8 12 16|@ ÷ 0.02|400 600 800|Advance the pad under a 650 N trial cap|max650
P42|Rover stuck|A 5 kg field rover needs to pull away on level ground. Drive thrust is @ N against 10 N drag.|Acceleration|m/s²|15 20 25|(@ − 10) ÷ 5|1 2 3|Attempt the run requiring 1.5 m/s²|min1.5
P43|Lunar payload|Your lander carries @ kg of instruments. Use lunar gravity 1.62 N/kg to estimate static weight.|Weight|N|10 20 30|@ × 1.62|16.2 32.4 48.6|Retain the 35 N support|max35
P44|Solar shower|Sunlight must warm 2 kg of water by @ °C. Ignore losses and take c = 4200 J/(kg·°C).|Heat needed|J|5 10 15|2 × 4200 × @|42000 84000 126000|Rely on a 90000 J heat store|max90000
P44|Cold chain|A cooler contains @ g of ice at 0 °C. Each gram absorbs 334 J on melting. Find its melting reserve.|Heat absorbed|J|100 150 200|334 × @|33400 50100 66800|Cover a 48000 J heat gain with ice alone|min48000
P44|Dive balloon|A sealed flexible balloon holds @ L at 100 kPa absolute. At constant temperature it descends to 250 kPa absolute.|Final volume|L|5 10 15|100 × @ ÷ 250|2 4 6|Use it for a display needing 3 L|min3
P45|Reef scan|A boat receives a seabed echo after @ ms. Sound travels at 1500 m/s. Find the one-way depth.|Depth|m|20 40 60|1500 × @ ÷ 1000 ÷ 2|15 30 45|Send a camera with 35 m of vertical reach|max35
P45|Wave pool|A wave maker runs at @ Hz. Crests are 2 m apart. The tracking camera has limited speed.|Wave speed|m/s|1 2 3|@ × 2|2 4 6|Track with the 5 m/s rail|max5
P46|Cinema focus|A thin converging lens has focal length 10 cm. A slide sits @ cm in front. Locate the real image.|Image distance|cm|15 20 30|1 ÷ (1/10 − 1/@)|30 20 15|Keep the screen rail with 23 cm reach|max23
P46|Fibre audit|Light travels at @ × 10⁸ m/s in a clear sample. Vacuum speed is 3 × 10⁸ m/s. Identify its refractive index.|Index|ratio|1.5 2 2.4|3 ÷ @|2 1.5 1.25|Select for a design requiring index at least 1.45|min1.45
P51|Guy wire|A mast cable carries @ N at 60° above horizontal. Calculate its horizontal pull.|Horizontal force|N|80 100 140|@ × cos 60°|40 50 70|Keep the horizontal anchor rated 55 N|max55
P51|Parcel buffer|A sorting spring of stiffness 200 N/m compresses @ cm within its elastic range.|Restoring force magnitude|N|3 5 8|200 × @ ÷ 100|6 10 16|Retain a latch limited to 12 N|max12
P52|Floodgate|A bottom sensor lies @ m below freshwater. Use density 1000 kg/m³ and g = 9.81 m/s². Exclude air pressure.|Gauge pressure|Pa|2 3 4|1000 × 9.81 × @|19620 29430 39240|Use a 32000 Pa gauge|max32000
P52|Marsh crossing|A survey sled weighs 600 N over @ m² of uniform contact. Estimate ground pressure.|Pressure|Pa|1 2 3|600 ÷ @|600 300 200|Take the trail capped at 350 Pa|max350
P52|Hydraulic lift|An ideal press has an output piston with 8 times the input area at equal height. Apply @ N.|Output force|N|50 80 100|8 × @|400 640 800|Lift the 600 N crate|min600
P52|Floating garden|A raft can displace @ L of freshwater before its deck floods. Use 1 kg/L and g = 9.81 N/kg.|Maximum buoyancy|N|50 80 100|@ × 9.81|490.5 784.8 981|Carry 750 N total including raft|min750
P53|Blackout|A 12 V DC stage supply feeds a resistive strip of @ Ω. Check its current demand.|Current|A|2 3 6|12 ÷ @|6 4 2|Keep the 5 A supply|max5
P53|Island grid|A solar array delivers @ W steadily for 4 hours. Assume no losses.|Energy|Wh|100 150 200|@ × 4|400 600 800|Schedule a 550 Wh screening|min550
P53|Night ride|A bicycle lamp draws @ A from a 6 V source. Check its electrical power.|Power|W|1 2 3|6 × @|6 12 18|Run from a 14 W generator|max14
P53|Cable loss|A feeder has total resistance 0.5 Ω. At @ A, estimate heating power.|Loss|W|4 6 8|@² × 0.5|8 18 32|Accept under a 20 W loss budget|max20
P54|Model railway|An ideal transformer has 500 primary turns and @ secondary turns. Input is 100 V AC rms.|Output voltage|V|40 60 80|100 × @ ÷ 500|8 12 16|Connect the universal 5–14 V AC model|max14
P56|Museum clock|A sealed exhibit simulation starts with 800 counts/min above background. After @ half-lives predict the mean net count rate.|Net rate|counts/min|1 2 3|800 ÷ 2^@|400 200 100|Keep the detector needing 150 counts/min|min150
P57|Colour sensor|A sensor receives light at @ × 10¹⁴ Hz. Use h = 6.63 × 10⁻³⁴ J·s. Express photon energy in units of 10⁻¹⁹ J.|Photon energy|10⁻¹⁹ J|4 5 6|6.63 × @ ÷ 10|2.652 3.315 3.978|Trigger a 3.1 × 10⁻¹⁹ J threshold|min3.1
C42|Ancient coin|A museum scan models copper as 63 and 65 mass units. The lighter isotope makes up @ percent. Find the weighted mean.|Mean mass|u|50 60 80|(63 × @ + 65 × (100 − @)) ÷ 100|64 63.8 63.4|Include in the heavier set starting at 63.7 u|min63.7
C43|Chalk quarry|A core contains @ g of pure calcium carbonate. Use 100 g/mol to inventory the sample.|Amount|mol|25 50 75|@ ÷ 100|0.25 0.5 0.75|Reserve for a demonstration needing 0.4 mol|min0.4
C43|Balloon fleet|A festival has @ mol of helium at room conditions. Use molar volume 24 L/mol.|Gas volume|L|2 3 4|24 × @|48 72 96|Fill a 65 L display|min65
C43|Kiln footprint|A kiln decomposes @ mol CaCO₃ completely into CaO and CO₂ in a 1 to 1 to 1 ratio. CO₂ is 44 g/mol.|Emission mass|g|2 4 6|44 × @|88 176 264|Stay on a 200 g pilot allowance|max200
C43|Salt works|Evaporation recovers @ mol of pure NaCl. Use Na = 23 and Cl = 35.5.|Dry yield|g|2 3 4|@ × (23 + 35.5)|117 175.5 234|Pack a 160 g order|min160
C43|Ore auction|A shipment holds @ kg pure Fe₂O₃. Use Fe = 56 and O = 16. Find contained iron mass.|Iron|kg|10 20 30|@ × 112 ÷ 160|7 14 21|Bid for a contract needing 12 kg iron|min12
C46|Wastewater watch|A model waste stream contains @ mmol HCl. Neutralisation needs one mole NaOH per mole HCl. Stock provides 0.5 mmol/mL.|Stock required|mL|10 15 25|@ ÷ 0.5|20 30 50|Allocate a 35 mL stock bottle|max35
C46|Reservoir tracer|A tracer team dilutes @ mL of 2 mol/L stock to 500 mL total. Find the new concentration.|Concentration|mol/L|25 50 75|2 × @ ÷ 500|0.1 0.2 0.3|Use a meter limited to 0.25 mol/L|max0.25
C46|Pickle audit|A 20 mL vinegar sample consumes @ mL of 0.1 mol/L base in a 1 to 1 titration. Find acid molarity.|Molarity|mol/L|10 20 30|0.1 × @ ÷ 20|0.05 0.1 0.15|Accept the trial minimum of 0.09 mol/L|min0.09
C46|Acid rain|A rain collector records hydrogen ion concentration 10⁻ˣ mol/L with x = @. Determine pH.|pH|pH|4 5 6|−log₁₀(10^−@)|4 5 6|Flag for review at pH 5 or lower|max5
C47|Foam line|A foaming trial releases @ mL gas in 20 s. Size the collector by mean rate.|Mean rate|mL/s|40 80 120|@ ÷ 20|2 4 6|Use a collector rated for 5 mL/s mean|max5
C47|Rust remover|A cleaning reaction consumes 6 g of scale over @ minutes. Find average removal rate.|Removal rate|g/min|2 3 6|6 ÷ @|3 2 1|Meet the 1.8 g/min production target|min1.8
C47|Cloud point|A visibility marker disappears after @ seconds in a fixed-endpoint trial. The lab compares reciprocal times.|Rate proxy|s⁻¹|10 20 40|1 ÷ @|0.1 0.05 0.025|Shortlist at 0.04 s⁻¹ or higher|min0.04
C51|Beacon cell|A model cell uses a +0.34 V cathode and an anode with standard reduction potential −@ V. Predict standard emf.|Cell emf|V|0.44 0.76 1.66|0.34 − (−@)|0.78 1.1 2|Qualify for the 1 V minimum|min1
C51|Silver mirror|In a plating model Ag⁺ gains one electron per ion. The system transfers @ mmol electrons entirely to silver. Use 108 mg/mmol.|Deposit|mg|2 3 5|108 × @|216 324 540|Cover a mirror needing 300 mg|min300
C51|Copper recovery|A recycling cell reduces Cu²⁺ to metal with @ mol of electrons. Assume full efficiency and Cu = 64 g/mol.|Copper yield|g|1 2 3|@ ÷ 2 × 64|32 64 96|Send an order for 60 g|min60
C51|Hull shield|A zinc anode oxidises to Zn²⁺. The design needs @ mol electrons. Use Zn = 65 g/mol and complete utilisation.|Zinc demand|g|2 4 6|@ ÷ 2 × 65|65 130 195|Use a 150 g anode|max150
C52|Fuel fingerprint|An unknown straight-chain alkane contains @ carbon atoms per molecule. Predict its hydrogen count to filter spectra.|Hydrogen count|atoms|3 5 7|2 × @ + 2|8 12 16|Search the library for 10 or more H atoms|min10
C52|Orchard aroma|A fragrance model has @ mol ethanol and excess ethanoic acid. Assume complete esterification. Ethyl ethanoate has molar mass 88 g/mol.|Theoretical ester|g|2 3 4|@ × 88|176 264 352|Plan a theoretical run of at least 250 g|min250
C52|Biogas audit|Complete combustion of @ mol methane yields two moles of water per mole of methane. Use 18 g/mol water.|Condensable water|g|2 4 6|@ × 2 × 18|72 144 216|Keep a 160 g condensate tank|max160
C53|Hand warmer|A pack releases 20 kJ per mole reacting. It contains @ mol that react fully. Report heat magnitude.|Heat released|kJ|0.2 0.4 0.6|20 × @|4 8 12|Select for an 8 kJ minimum|min8
C53|Cooling sleeve|Dissolution absorbs 15 kJ/mol. A sleeve needs to absorb @ kJ with no losses.|Amount needed|mol|3 6 9|@ ÷ 15|0.2 0.4 0.6|Use the sleeve holding 0.5 mol|max0.5
C53|Burner trials|Burning 0.1 mol fuel heats 200 g water by @ °C. Use 4.2 J/(g·°C), no losses. Find heat released per mole in kJ.|Heat magnitude|kJ/mol|20 30 40|200 × 4.2 × @ ÷ 1000 ÷ 0.1|168 252 336|Shortlist above a 240 kJ/mol minimum|min240
C53|Heat exchanger|Neutralisation releases 57 kJ per mole of water formed. A batch forms @ mol water. Estimate cooling duty for one batch.|Heat to remove|kJ|1 2 3|57 × @|57 114 171|Use a 125 kJ thermal buffer|max125
C54|Film recycling|A polyethylene chain contains @ ethene units of relative mass 28 each. Ignore end groups.|Relative chain mass|ratio|100 200 300|@ × 28|2800 5600 8400|Classify in the 5000 and above group|min5000
C55|Palm soap|A model plant fully saponifies @ mol of a triglyceride. Each molecule yields three soap units and one glycerol.|Soap yield|mol|4 6 8|3 × @|12 18 24|Promise the 17 mol pilot order|min17
B42|Pond detective|A cell sketch is @ mm wide at 400× linear magnification. Find actual width in micrometres.|Cell width|µm|12 20 32|@ × 1000 ÷ 400|30 50 80|File with large cells of at least 45 µm|min45
B42|Diffusion limit|A cube cell model has side @ mm. Compare exchange surface area with volume.|Surface per volume|mm⁻¹|1 2 3|6 × @² ÷ @³|6 3 2|Select a model providing at least 2.5 mm⁻¹|min2.5
B43|Crisp rescue|A 50 g potato strip ends at @ g after soaking. Assuming only water moved by osmosis, find percentage mass gain.|Gain|%|52 55 58|(@ − 50) ÷ 50 × 100|4 10 16|Choose for a trial seeking 9% gain|min9
B43|Wilted stall|A 200 g cucumber sample loses @ g of water in concentrated brine. Find percentage mass loss.|Loss|%|10 20 30|@ ÷ 200 × 100|5 10 15|Keep the recipe within a 12% loss limit|max12
B45|Juice clarity|Pectinase clears @ mL of juice in 5 minutes under fixed trial conditions. Estimate average throughput.|Throughput|mL/min|40 60 80|@ ÷ 5|8 12 16|Take an order needing 10 mL/min|min10
B45|Starch mystery|In a digestion model amylase reduces starch from 100 mg to @ mg in 4 minutes. Find mean breakdown rate.|Rate|mg/min|20 40 60|(100 − @) ÷ 4|20 15 10|Select an enzyme achieving 14 mg/min|min14
B46|Root tip|Of 200 root cells, @ are visibly in mitosis. A curator needs the percentage dividing.|Mitotic fraction|%|16 24 32|@ ÷ 200 × 100|8 12 16|Feature slides with at least 11% dividing|min11
B46|Chromosome archive|A species has @ chromosomes per normal diploid body cell. A gamete image must show the haploid number.|Expected count|chromosomes|16 24 40|@ ÷ 2|8 12 20|Use a display with 15 chromosome slots|max15
B47|Respiration budget|In an aerobic respiration model @ mmol glucose is completely oxidised. Balance glucose + oxygen → carbon dioxide + water to estimate oxygen demand.|Oxygen|mmol|2 3 4|@ × 6|12 18 24|Rely on a 20 mmol oxygen inventory|max20
B48|Track recovery|A breathing trace shows @ breaths/min with a tidal volume of 0.5 L. Find total air moved into the lungs each minute.|Minute ventilation|L/min|12 18 24|@ × 0.5|6 9 12|Use a recorder covering up to 10 L/min|max10
B49|Trail snacks|A ration contains @ g carbohydrate and 5 g fat. Use 17 and 37 kJ/g respectively. Ignore other nutrients.|Energy|kJ|20 30 40|17 × @ + 5 × 37|525 695 865|Choose for a 650 kJ target|min650
B410|Pulse replay|An athlete’s heart rate is @ beats/min. Each beat ejects 70 mL from the left ventricle. Estimate cardiac output.|Output|L/min|60 80 100|@ × 70 ÷ 1000|4.2 5.6 7|Use a graph scaled to 6 L/min|max6
B411|Campus cluster|Of 400 students, @ have completed a vaccine series. Calculate coverage for a simulated outreach drive. Coverage alone cannot predict immunity.|Coverage|%|300 340 380|@ ÷ 400 × 100|75 85 95|Mark the 90% outreach goal achieved|min90
B51|Bamboo race|A bamboo shoot grows from 12 cm to @ cm in 6 days. Find mean elongation.|Growth rate|cm/day|24 36 48|(@ − 12) ÷ 6|2 4 6|Enter a showcase requiring 3 cm/day|min3
B52|Leaf atlas|A leaf impression shows @ stomata over 0.5 mm². Estimate stomatal density.|Density|per mm²|40 60 80|@ ÷ 0.5|80 120 160|Group with samples above 110 per mm²|min110
B52|Greenhouse light|An aquatic plant releases @ mL oxygen in 15 minutes under a lamp. Use net oxygen output as a photosynthesis indicator.|Net output|mL/min|3 6 9|@ ÷ 15|0.2 0.4 0.6|Keep lighting meeting 0.35 mL/min|min0.35
B53|Yellow leaves|Of 80 plants, @ show symptoms consistent with magnesium deficiency. Symptoms alone cannot confirm the cause. Calculate affected percentage.|Symptomatic share|%|8 16 24|@ ÷ 80 × 100|10 20 30|Order mineral tests at 15% or higher|min15
B54|Canopy thirst|A sealed-pot setup loses @ g over 3 hours from leaf transpiration alone. Estimate mean water loss.|Water loss|g/h|9 15 24|@ ÷ 3|3 5 8|Use a replacement feed of 6 g/h|max6
B54|Wind tunnel|A potometer bubble travels @ mm in 2 minutes in a tube of bore area 2 mm². Estimate water uptake as a proxy for transpiration.|Uptake|mm³/min|10 20 30|@ × 2 ÷ 2|10 20 30|Use a logger with 25 mm³/min range|max25
B56|Pollinator patrol|After hand pollination @ of 60 flowers form fruit. Find fruit set percentage.|Fruit set|%|24 36 48|@ ÷ 60 × 100|40 60 80|Expand the trial at 55% or higher|min55
B59|Mangrove census|Ten quadrats each cover 2 m². Scouts count @ seedlings in total. Estimate density.|Density|per m²|30 50 70|@ ÷ (10 × 2)|1.5 2.5 3.5|Record the 2 per m² goal as met|min2
B59|Turtle lagoon|Of 60 marked turtles released, @ appear in a later random catch of 40. Assume a closed, well-mixed population and retained marks.|Estimated population|turtles|8 10 12|60 × 40 ÷ @|300 240 200|Allocate survey capacity for 250 turtles|max250
B59|Grassland energy|A food web stores @ kJ in grass. Measured transfer to herbivores is 12%. Estimate energy passed on.|Transferred energy|kJ|500 750 1000|@ × 0.12|60 90 120|Support a model needing 80 kJ|min80
B510|Recycling drive|A school diverts @ kg of its 500 kg waste from landfill. Find diversion percentage.|Diversion|%|150 250 350|@ ÷ 500 × 100|30 50 70|Declare the 45% campaign target met|min45
B511|Flower genetics|Two heterozygous purple plants Pp are crossed. Purple is completely dominant. Among @ offspring estimate the expected recessive white count.|Expected white|plants|40 80 120|@ × 1/4|10 20 30|Plan for an expected 18 or more whites|min18
B512|Seed variation|Seed lengths in a sample are 4, 5, 6, 7 and @ mm. Use the mean to compare continuous variation between lots.|Mean length|mm|8 9 10|(4 + 5 + 6 + 7 + @) ÷ 5|6 6.2 6.4|Select a lot averaging at least 6.1 mm|min6.1
M41|Drone calibration|A sensor reading x = @ passes through f(x) = 2x + 1 then g(x) = 3x. Find the displayed altitude g(f(x)).|Altitude|m|2 4 6|3 × (2 × @ + 1)|15 27 39|Stay within a 30 m filming zone|max30
M41|Lost receipt|A printer bills f(n) = 4n + 6 ringgit for n posters. Recover the number printed from a bill of RM@.|Poster count|posters|26 46 66|(@ − 6) ÷ 4|5 10 15|Cover 9 noticeboards with one each|min9
M42|Fountain leap|A water jet follows h = −x² + 6x + @ in metres for x from 0 to 6. Find peak height.|Peak|m|1 2 4|−3² + 6 × 3 + @|10 11 13|Fit under a 12 m canopy|max12
M42|Court upgrade|A rectangular court has width x and length x + 5 in metres. Its area is @ m². Find the positive width.|Width|m|50 104 150|(√(25 + 4 × @) − 5) ÷ 2|5 8 10|Host a drill needing 7 m width|min7
M43|Ticket mystery|A charity sold 50 passes at RM4 for students and RM7 for adults. Receipts total RM@. How many adult passes sold?|Adults|passes|230 260 290|(@ − 4 × 50) ÷ (7 − 4)|10 20 30|Seat adults in the 24-seat section|max24
M44|Signal fade|A signal starts at 80 units and halves per wall. After how many walls does it reach @ units?|Walls|walls|40 20 10|log₂(80 ÷ @)|1 2 3|Classify as a route of at most two walls|max2
M45|Stadium tiers|Row one has 16 seats. Each new row adds 4 seats. Calculate total seats across @ rows.|Capacity|seats|5 8 10|@ ÷ 2 × (32 + (@ − 1) × 4)|120 240 340|Admit 220 spectators|min220
M45|Relay network|One station starts a relay. Each round triples the number of active stations. Find the active count after @ rounds, excluding earlier rounds.|Active stations|stations|3 4 5|3^@|27 81 243|Run on a network capped at 100 stations|max100
M47|Rescue grid|A beacon is at (0,0) and a boat at (6,@) on a kilometre grid. Find straight-line distance.|Distance|km|8 4.5 2.5|√(6² + @²)|10 7.5 6.5|Dispatch a drone with 8 km one-way range|max8
M47|Pipeline marker|A valve lies one third of the way from A(3,2) to B(@,8) on a metre grid. Find its east coordinate.|East coordinate|m|9 15 21|3 + (@ − 3) ÷ 3|5 7 9|Send the team covering east coordinates up to 8 m|max8
M48|Current drift|A kayak moves (3,4) km relative to water. Current adds (@,4) km. Find resultant displacement magnitude.|Magnitude|km|3 12 1.5|√((3 + @)² + 8²)|10 17 9.17878|Stay inside a 12 km radius|max12
M49|Field survey|Two plot boundaries of 20 m and @ m meet at 30°. Find enclosed triangular area.|Area|m²|10 15 20|0.5 × 20 × @ × sin 30°|50 75 100|Allocate 70 m² for tents|min70
M410|Canteen index|A meal cost RM5 in the base year and now costs RM@. Find the current price index with base 100.|Index|points|5.5 6 7|@ ÷ 5 × 100|110 120 140|Open a review at index 125 or higher|min125
M51|Bend lights|A curved promenade has radius 20 m and turns through @ radians. Find the arc length for a light strip.|Arc length|m|0.5 1 1.5|20 × @|10 20 30|Keep the 25 m spool|max25
M51|Sprinkler sweep|A sprinkler waters a sector of radius 8 m through @ radians. Find the watered area.|Sector area|m²|1 1.5 2|0.5 × 8² × @|32 48 64|Cover a target of 45 m²|min45
M52|Solar tilt|A trial output curve P = −x² + @x + 300 W models angles x between 0 and 40 degrees. Find the maximising angle.|Best angle|degrees|20 40 60|@ ÷ 2|10 20 30|Use a mount adjustable from 0 to 25 degrees|max25
M52|Drain surge|Stored volume V = 2t² + 3t m³ grows with minutes t. Find instantaneous inflow at t = @ with no outflow.|Inflow|m³/min|2 4 6|4 × @ + 3|11 19 27|Match with a 20 m³/min pump|max20
M53|Flash flood|Excess runoff arrives at 2t + 3 m³/min from t = 0 to @ minutes. Find total storage needed without drainage.|Volume|m³|3 5 7|@² + 3 × @|18 40 70|Route to a 50 m³ basin|max50
M53|Mural budget|A mural fills the region under y = x² from x = 0 to @ above the horizontal axis in metres. Estimate area.|Paint area|m²|2 3 4|@³ ÷ 3|2.66667 9 21.33333|Use a tin covering 12 m²|max12
M54|Debate draw|A coach selects an unordered pair of speakers from @ finalists. Count possible pairs.|Pairs|pairs|5 7 9|@ × (@ − 1) ÷ 2|10 21 36|Print one slip per pair using 25 slips|max25
M54|Medal podium|Award distinct gold, silver and bronze places among @ runners without ties. Count possible podiums.|Arrangements|ways|4 5 6|@ × (@ − 1) × (@ − 2)|24 60 120|Cache all podium graphics in 70 slots|max70
M55|Sensor reliability|Each of @ independent sensors has a 0.5 chance of receiving a weak ping. Find the probability in percent that none receive it.|Miss chance|%|2 3 4|100 × 0.5^@|25 12.5 6.25|Accept a miss risk of at most 15%|max15
M55|Factory defects|Each of @ independent panels has a 0.02 defect probability. Predict the mean number defective using a binomial model.|Expected defects|panels|100 200 300|@ × 0.02|2 4 6|Keep a planning target of at most 5 expected defects|max5
M56|Tide window|Harbour depth follows 5 + 2 sin(t) metres with phase t in degrees. Evaluate at @°.|Depth|m|30 90 210|5 + 2 × sin @°|6 7 4|Open the model channel at 5.5 m or deeper|min5.5
M58|Train telemetry|A model train follows displacement s = t³ + 2t metres. Find velocity at @ seconds.|Velocity|m/s|1 2 3|3 × @² + 2|5 14 29|Keep a speed cap of 18 m/s|max18
M58|Robot dash|A delivery bot starts at x = 0 and moves with velocity 3t² m/s for @ seconds. Find final displacement.|Displacement|m|1 2 3|@³|1 8 27|Reach the sensor at 7 m or beyond|min7
`.trim().split('\n')
const chapters={"P41":"Measurement","P42":"Force and Motion I","P43":"Gravitation","P44":"Heat","P45":"Wave","P46":"Light and Optics","P51":"Force and Motion II","P52":"Pressure","P53":"Electricity","P54":"Electromagnetism","P55":"Electronics","P56":"Nuclear Physics","P57":"Quantum Physics","B41":"Introduction to Biology and Laboratory Rules","B42":"Cell Biology and Cell Organisation","B43":"Movement of Substances Across Plasma Membrane","B44":"Chemical Composition in a Cell","B45":"Metabolism and Enzymes","B46":"Cell Division","B47":"Cellular Respiration","B48":"Respiratory System in Humans and Animals","B49":"Nutrition and Digestive System of Humans","B410":"Transportation in Humans and Animals","B411":"Human Immunity","B412":"Coordination and Response in Humans","B413":"Homeostasis and Urinary System of Humans","B414":"Support and Locomotion in Humans and Animals","B415":"Sexual Reproduction, Development and Growth","B51":"Plant Tissue Organisation and Growth","B52":"Structure and Leaf Function","B53":"Nutrition in Plants","B54":"Transportation in Plants","B55":"Response in Plants","B56":"Sexual Reproduction in Flowering Plants","B57":"Adaptation of Plants to Different Habitats","B58":"Biodiversity","B59":"Ecosystem","B510":"Environmental Sustainability","B511":"Inheritance","B512":"Variation","B513":"Genetic Technology","C41":"Introduction to Chemistry","C42":"Matter and Atomic Structure","C43":"Mole Concept, Chemical Formulae and Equations","C44":"Periodic Table of Elements","C45":"Chemical Bond","C46":"Acid, Base and Salt","C47":"Rate of Reaction","C48":"Manufactured Substances in Industry","C51":"Redox Equilibrium","C52":"Carbon Compound","C53":"Thermochemistry","C54":"Polymer","C55":"Consumer and Industrial Chemistry","M41":"Functions","M42":"Quadratic Functions","M43":"Equation Systems","M44":"Indices, Surds and Logarithms","M45":"Progressions","M46":"Linear Law","M47":"Coordinate Geometry","M48":"Vectors","M49":"Solution of Triangles","M410":"Index Numbers","M51":"Circular Measure","M52":"Differentiation","M53":"Integration","M54":"Permutation and Combination","M55":"Probability Distribution","M56":"Trigonometric Functions","M57":"Linear Programming","M58":"Kinematic of Linear Motion"}
const explain=`Crash investigators multiply pre-braking speed by reaction time. Braking distance must be added separately.
Uniform acceleration adds the same speed each second. Ride designers check the speed at the catch before modelling braking loads.
Momentum is mass times velocity. Stopping the skiff requires an equal change in momentum, which gives the required impulse.
Average force equals momentum change divided by stopping time. Extending contact time reduces average force for the same impact.
Subtract drag before dividing by mass. Only the resultant force accelerates the rover.
Weight is mass times local gravitational field strength. The payload keeps its mass when it leaves Earth.
Each kilogram needs 4200 J per degree. Solar designers multiply by both water mass and temperature rise.
Melting absorbs latent heat without increasing ice temperature. Cold-chain planners use this reserve to buffer heat leaks.
At fixed temperature and gas quantity, pressure times volume stays constant. Rising absolute pressure compresses flexible displays.
Halve the echo time because the pulse travels down and back. Surveyors also correct for local sound speed.
One wavelength travels past a point every period. Multiplying crest spacing by frequency sets the tracking speed.
Rearrange the thin lens equation to isolate reciprocal image distance, then invert. Projectionists adjust the screen position to focus.
Refractive index compares vacuum speed to speed in a material. Fibre designers use index differences to guide light.
The horizontal component is adjacent to the stated angle, so use cosine. Mast designers resolve loads before checking anchors.
Hooke’s law relates force to extension or compression in metres. Sorting machines use spring travel to cushion parcels.
Gauge pressure grows with density, gravity and depth. Floodgate engineers integrate this pressure over the gate for total force.
Dividing normal load by contact area shows why broad runners reduce ground pressure.
Pascal’s principle transmits pressure through the fluid. Multiplying by the larger piston area gives a larger force over a shorter stroke.
Buoyant force equals displaced water weight. Raft designers subtract the raft’s own weight before allocating payload.
Ohm’s law gives current from voltage divided by resistance. A lower resistance increases supply demand.
Watt-hours are power multiplied by hours. Energy planners also allow for storage and conversion losses in actual systems.
Multiply supply voltage by current to size a generator for a DC load.
Joule heating increases with current squared. Doubling current quadruples loss at fixed resistance.
An ideal transformer scales voltage by the secondary-to-primary turns ratio. Real units also have winding losses.
Each half-life halves the expected net rate. Actual detector counts fluctuate around this mean.
Each photon carries energy h times frequency. Combining powers of ten puts the result on the detector’s scale.
Weight each isotope by its fractional abundance. Analysts use these averages to compare a sample against a reference.
Divide sample mass by molar mass to count moles. Quarry labs use this to estimate chemical demand.
Multiply moles by volume per mole at the stated conditions. Changing pressure or temperature changes the required cylinder inventory.
One mole of decomposed carbonate releases one mole of carbon dioxide. Kiln audits convert these moles to mass.
Add the relative atomic masses for NaCl, then multiply the molar mass by moles to plan packaging.
Two iron atoms contribute 112 of 160 mass units. Apply that mass fraction to the pure oxide before estimating recovery losses.
Equal moles neutralise in this model. Divide required millimoles by millimoles per mL. Real discharge decisions require measured water quality.
Dilution conserves tracer amount. Multiply stock concentration by the ratio of stock volume to total final volume.
At equivalence the acid and base amounts match. Divide base concentration times base volume by sample volume.
Taking the negative base-ten logarithm reverses the negative exponent. A one-unit drop means tenfold higher hydrogen ion concentration.
Average gas production is volume divided by elapsed time. A real collector must also accommodate peak flow.
Divide mass lost by time to compare cleaning throughput over a complete run.
For identical endpoints, a shorter time indicates faster change. Reciprocal time is a comparison measure, not a mass rate.
Subtract the anode reduction potential from the cathode value. A negative anode value increases standard cell voltage.
One electron reduces one silver ion. Multiply the amount of silver by its mass per millimole to budget coating material.
Two electrons reduce one copper ion. Halve electron moles before converting recovered metal to mass.
Each zinc atom releases two electrons. Divide charge-carrier amount by two to estimate sacrificial metal consumption.
Open-chain alkanes follow CₙH₂ₙ₊₂. Spectral libraries use this constraint to exclude incompatible formulas.
Ethanol and ester have a one-to-one mole ratio. Actual yield may be lower because esterification is reversible.
Each mole of methane yields two moles of water. Multiply by water molar mass to estimate condensate storage.
The heat magnitude is the amount reacting times heat released per mole. The reaction enthalpy itself is negative.
Divide the cooling demand by heat absorbed per mole. This endothermic process takes heat from the surroundings.
Find the heat gained by water using mcΔT. Convert joules to kilojoules and divide by fuel moles to compare fuels.
Multiplying water formed by molar heat release gives the batch energy that a cooling system must remove.
Addition polymerisation retains the atoms of each ethene unit. Chain length therefore scales the approximate relative mass directly.
Three ester links yield three fatty acid salts per triglyceride. Soap plants use this ratio for theoretical yield.
Divide image length by magnification, then convert millimetres to micrometres. Microscopists use calibrated scales for identification.
A cube has six square faces and volume equal to side cubed. Smaller cells have more exchange area per unit volume.
Water entry raises mass. Divide the gain by starting mass to compare strips of different sizes.
Water leaves cells in concentrated brine. Use starting mass as the denominator to compare water loss across recipes.
At fixed conditions, cleared volume per minute helps juice makers compare enzyme treatments.
Subtract remaining starch from initial starch before dividing by time. This measures average substrate disappearance.
The fraction in mitosis uses all observed cells as the denominator. It helps compare actively growing tissues.
Meiosis halves chromosome number. Curators compare gametes with the haploid count, counting chromosomes rather than chromatids.
Balancing C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O gives six oxygen molecules per glucose. This sets the model gas budget.
Multiply air per breath by breaths per minute. This total includes air that stays in conducting passages.
Add the independent energy contributions of carbohydrate and fat. Food planners compare portions on the same energy scale.
Stroke volume times beats per minute gives volume per minute. Divide mL by 1000 to express the result in litres.
Coverage is the vaccinated fraction of the group. Outreach teams use it to locate gaps without inferring individual protection.
Subtract initial height before dividing by elapsed days. Repeated intervals show when shoot growth is fastest.
Divide the pore count by observed area. Standardising area makes microscope fields comparable.
Net oxygen per minute reflects photosynthesis after respiratory use. Greenhouse trials hold other conditions constant when comparing lamps.
Divide symptomatic plants by all plants inspected. This screens for a possible problem before tissue analysis.
Sealing the soil reduces evaporation from the pot. Mass loss per hour estimates water replacement demand.
Bore area times distance gives displaced water volume. Divide by time for uptake, which can differ from transpiration because plants retain water.
Divide fruits formed by flowers observed. Growers compare fruit set between pollination methods.
Count seedlings per total sampled area. Representative quadrats let ecologists compare restoration plots.
Equate the marked fraction in the second catch to the marked fraction in the population. More recaptures imply a smaller estimated population.
Only the measured fraction reaches the next trophic level. Other energy is lost through respiration, waste or uneaten material.
Divide diverted mass by total generated mass. Waste teams use the resulting percentage to compare weeks of different sizes.
Pp × Pp produces PP, Pp, Pp and pp as equally likely outcomes. One quarter is white in expectation, with random variation.
Sum all five measurements and divide by five. Seed graders also examine spread because a mean can hide extreme sizes.
The output of f becomes the input of g. Calibration software must apply these corrections in order.
Undo the fixed charge before dividing by unit price. An inverse function recovers the original order size.
Completing the square gives −(x − 3)² + 9 plus the starting height. The jet peaks at x = 3, inside the stated interval.
Expand x(x + 5) and solve the quadratic. Discard the negative root because a physical width is positive.
Pricing every ticket as a student ticket gives the baseline. Each adult adds RM3, so divide the surplus by three.
After n walls the signal is 80 divided by 2ⁿ. A base-two logarithm recovers the wall count from the attenuation factor.
The last row has 16 plus four times the number of row gaps. Multiply average row capacity by the number of rows.
The initial station is round zero. Repeated multiplication gives the active generation, while summing would include earlier rounds.
Use coordinate differences as perpendicular sides of a right triangle. The hypotenuse is the direct route.
Add one third of the horizontal change to the starting coordinate. Surveyors use this section formula to mark a route.
Add corresponding vector components before applying Pythagoras. Navigation requires the resultant rather than the sum of path lengths.
The perpendicular height is the second length times sine of the included angle. Multiply by half the base for plot area.
Current price divided by base price times 100 measures relative cost. Subtract 100 to obtain percentage increase.
A radian subtends an arc equal to the radius. Multiply radius by angle in radians to order flexible lighting.
A sector occupies angle divided by 2π of a circle. Multiplying by πr² gives half the radius squared times angle.
Set the derivative −2x plus the linear coefficient to zero. The second derivative is −2, so the stationary point is a maximum inside the interval.
Differentiate stored volume with respect to time. The derivative is the instantaneous inflow when no water leaves.
Integrate flow from zero to the end time. The antiderivative t² + 3t converts a changing rate to total volume.
Integrating x² gives x³/3. Subtract the value at zero to find paint coverage.
There are n choices then n − 1. Divide by two because reversing an unordered pair gives the same team.
Each medal reduces the remaining choices by one. Order matters because switching two runners changes their medals.
Each sensor misses with probability one half. Independence allows multiplication of miss probabilities before conversion to percent.
Binomial mean is trial count times defect probability. Expected scrap is a long-run average, not a guaranteed count.
Evaluate sine in degrees before scaling by amplitude and adding mean depth. Tide models compare this result to a draft threshold.
Velocity is the derivative of displacement. Differentiate each term before inserting the observation time.
Integrate velocity from zero to elapsed time. With zero initial position the displacement is t³.
Convert watt-hours to kilojoules before dividing by molar heat release. This compares solar energy and backup fuel on a common basis.
One mmol occupies 24 mL at these conditions. Use the oxygen demand from the respiration balance to size the chamber.
Divide the runoff volume by tank area to get depth. Multiply by water density and gravity to size a gauge.`.split('\n')
