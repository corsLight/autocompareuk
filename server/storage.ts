import { type Car, type InsertCar, type CarFilters, type SortOption, type CommonIssue } from "@shared/schema";
import { randomUUID } from "crypto";

const bmwImage = "/attached_assets/generated_images/BMW_3_Series_sedan_2f7658e1.png";
const mercedesImage = "/attached_assets/generated_images/Mercedes_C-Class_sedan_3d6f7edc.png";
const audiImage = "/attached_assets/generated_images/Audi_A4_sedan_59e10093.png";
const vwImage = "/attached_assets/generated_images/Volkswagen_Golf_hatchback_6c99445d.png";
const fordImage = "/attached_assets/generated_images/Ford_Focus_hatchback_f747eff7.png";

export interface IStorage {
  getCars(filters?: CarFilters, sort?: SortOption): Promise<Car[]>;
  getCarById(id: string): Promise<Car | undefined>;
  getCarsByIds(ids: string[]): Promise<Car[]>;
  createCar(car: InsertCar): Promise<Car>;
  updateCar(id: string, car: InsertCar): Promise<Car | undefined>;
  deleteCar(id: string): Promise<boolean>;
  getManufacturers(): Promise<string[]>;
}

export class MemStorage implements IStorage {
  private cars: Map<string, Car>;

  constructor() {
    this.cars = new Map();
    this.seedData();
  }

  private seedData() {
    const seedCars: Omit<Car, "id">[] = [

      // ─── BMW 3 Series E90 (2005-2012) ────────────────────────────────────────
      {
        make: "BMW", model: "3 Series",
        generation: "E90 (2005–2012)", trim: "320d SE",
        yearStart: 2005, yearEnd: 2012,
        engineType: "2.0L Turbocharged Diesel", engineSize: 2.0,
        horsepower: 163, torque: 340, fuelType: "Diesel",
        mpg: 55.4, co2Emissions: 134, drivetrain: "RWD", transmission: "Manual",
        acceleration: 8.2, topSpeed: 143,
        insuranceGroup: 22, kerbWeight: 1430, bootCapacity: 460,
        averagePrice: 5500, priceMin: 3500, priceMax: 9000, valueScore: "Good Value",
        annualRoadTax: 165, estimatedFuelCost: 1200, estimatedServiceCost: 450,
        overallRating: 7.8, performanceRating: 7.2, reliabilityRating: 7.5,
        runningCostsRating: 7.8, equipmentRating: 7.0, valueRating: 8.2,
        bodyType: "Sedan", imageUrl: bmwImage,
        description: "The E90 3 Series represented BMW at its analogue best — a driver's car with a supremely balanced chassis, communicative steering and rear-wheel drive dynamics. The 320d remains one of the most capable and affordable performance-flavoured diesels on the used market.",
        commonIssues: [
          { title: "High-pressure fuel pump failure", description: "The Siemens HPFP is prone to failure, causing poor starting, misfires and even engine damage if not addressed promptly.", severity: "Critical", repairCost: "£600–£1,200", typicalMileage: "60,000–100,000 miles", frequency: "Common", recommendation: "Check service history for HPFP replacement. Have the car inspected by a specialist before purchase." },
          { title: "Swirl flap failure (diesel)", description: "The plastic swirl flaps in the intake manifold can snap off and be ingested by the engine, causing catastrophic damage.", severity: "Critical", repairCost: "£300–£600 (removal); £5,000+ if engine damaged", typicalMileage: "60,000+ miles", frequency: "Common", recommendation: "Ensure swirl flaps have been removed or replaced with a blanking kit. Non-negotiable on any diesel E90." },
          { title: "Thermostat housing failure", description: "Plastic thermostat housing cracks, leading to coolant loss and overheating risk.", severity: "Medium", repairCost: "£150–£300", typicalMileage: "70,000–120,000 miles", frequency: "Common", recommendation: "Check for coolant level drops and inspect housing for cracks. Budget for replacement." },
          { title: "EGR valve clogging", description: "Exhaust gas recirculation valve accumulates carbon deposits causing rough idle and loss of power.", severity: "Low", repairCost: "£200–£500", typicalMileage: "80,000+ miles", frequency: "Occasional", recommendation: "EGR cleaning or replacement is a routine job. Worth checking on high-mileage examples." },
        ],
      },

      // ─── BMW 3 Series F30 (2012-2019) ───────────────────────────────────────
      {
        make: "BMW", model: "3 Series",
        generation: "F30 (2012–2019)", trim: "320d M Sport",
        yearStart: 2012, yearEnd: 2019,
        engineType: "2.0L Turbocharged Diesel", engineSize: 2.0,
        horsepower: 190, torque: 400, fuelType: "Diesel",
        mpg: 62.8, co2Emissions: 119, drivetrain: "RWD", transmission: "Automatic",
        acceleration: 7.1, topSpeed: 146,
        insuranceGroup: 27, kerbWeight: 1450, bootCapacity: 480,
        averagePrice: 14000, priceMin: 9000, priceMax: 22000, valueScore: "Good Value",
        annualRoadTax: 165, estimatedFuelCost: 1100, estimatedServiceCost: 550,
        overallRating: 8.3, performanceRating: 8.0, reliabilityRating: 8.2,
        runningCostsRating: 8.0, equipmentRating: 8.0, valueRating: 8.2,
        bodyType: "Sedan", imageUrl: bmwImage,
        description: "The F30 3 Series blended luxury and efficiency more successfully than its predecessor. The B47 diesel engine is refined, frugal and punchy, making the 320d a compelling choice for high-mileage drivers wanting a premium feel without premium running costs.",
        commonIssues: [
          { title: "Timing chain noise on cold start", description: "The N47/B47 diesel engines can develop timing chain rattle on cold start, especially on older examples. Left unchecked, chain failure can destroy the engine.", severity: "Critical", repairCost: "£1,000–£2,500", typicalMileage: "60,000–100,000 miles", frequency: "Occasional", recommendation: "Listen carefully on cold start. Any rattle warrants immediate inspection. Ensure chain has been replaced if mileage is high." },
          { title: "Injector failure", description: "Diesel injectors can develop leaks or fail, causing rough running, smoke and increased fuel consumption.", severity: "High", repairCost: "£400–£900 per injector", typicalMileage: "80,000+ miles", frequency: "Occasional", recommendation: "Request injector coding data and service history. A compression test is advisable on higher mileage examples." },
          { title: "EGR cooler failure", description: "The EGR cooler can crack internally, allowing coolant into the intake and causing white smoke and coolant loss.", severity: "High", repairCost: "£500–£900", typicalMileage: "70,000+ miles", frequency: "Occasional", recommendation: "Check coolant level and inspect for white smoke. EGR cooler replacement is a known service item on this engine." },
          { title: "Water pump failure (electric)", description: "The electric auxiliary water pump is prone to failure, which can cause overheating if the main cooling circuit is affected.", severity: "Medium", repairCost: "£300–£600", typicalMileage: "60,000–100,000 miles", frequency: "Common", recommendation: "Have the cooling system inspected. Budget for electric water pump replacement on older examples." },
        ],
      },

      // ─── BMW 335i E90 ────────────────────────────────────────────────────────
      {
        make: "BMW", model: "3 Series",
        generation: "E90 (2005–2012)", trim: "335i",
        yearStart: 2006, yearEnd: 2012,
        engineType: "3.0L Twin-Turbo Petrol", engineSize: 3.0,
        horsepower: 306, torque: 400, fuelType: "Petrol",
        mpg: 33.6, co2Emissions: 198, drivetrain: "RWD", transmission: "Manual",
        acceleration: 5.3, topSpeed: 155,
        insuranceGroup: 36, kerbWeight: 1545, bootCapacity: 460,
        averagePrice: 9500, priceMin: 6000, priceMax: 16000, valueScore: "Good Value",
        annualRoadTax: 305, estimatedFuelCost: 2400, estimatedServiceCost: 700,
        overallRating: 8.6, performanceRating: 9.2, reliabilityRating: 7.4,
        runningCostsRating: 6.5, equipmentRating: 7.8, valueRating: 8.8,
        bodyType: "Sedan", imageUrl: bmwImage,
        description: "The 335i is widely considered the sweet spot of the E90 generation — a twin-turbocharged inline-six that delivers supercar performance at a fraction of the cost. The N54 engine is tuneable, characterful and supremely rewarding, but demands attentive maintenance.",
        commonIssues: [
          { title: "High-pressure fuel pump (HPFP) failure", description: "The Bosch HPFP fitted to the N54 is notoriously unreliable and can fail without warning, stranding the vehicle.", severity: "Critical", repairCost: "£600–£1,400", typicalMileage: "40,000–90,000 miles", frequency: "Common", recommendation: "Confirm HPFP has been replaced. This is virtually inevitable on un-serviced cars. BMW extended the warranty historically — check records." },
          { title: "Injector failure", description: "Piezoelectric injectors can fail, causing misfires, rough running and check engine lights.", severity: "High", repairCost: "£500–£1,200 per injector", typicalMileage: "60,000–100,000 miles", frequency: "Common", recommendation: "Full injector test recommended before purchase. Budget for at least one injector replacement." },
          { title: "Electric water pump failure", description: "The electric water pump can fail suddenly, risking overheating if the warning light is ignored.", severity: "High", repairCost: "£300–£600", typicalMileage: "50,000–80,000 miles", frequency: "Common", recommendation: "Replace proactively at 60,000 miles if not already done. Inexpensive insurance against catastrophic overheating damage." },
          { title: "Wastegate rattle", description: "The twin turbocharger wastegate actuators can rattle on cold start and light throttle, though this is often cosmetic.", severity: "Low", repairCost: "£200–£500 per turbo", typicalMileage: "70,000+ miles", frequency: "Common", recommendation: "Listen for rattle on cold start. Cosmetic in most cases but can worsen — budget accordingly." },
        ],
      },

      // ─── BMW 5 Series G30 ────────────────────────────────────────────────────
      {
        make: "BMW", model: "5 Series",
        generation: "G30 (2017–2024)", trim: "520d M Sport",
        yearStart: 2017, yearEnd: null,
        engineType: "2.0L Turbocharged Diesel", engineSize: 2.0,
        horsepower: 190, torque: 400, fuelType: "Diesel",
        mpg: 60.1, co2Emissions: 122, drivetrain: "RWD", transmission: "Automatic",
        acceleration: 7.2, topSpeed: 152,
        insuranceGroup: 34, kerbWeight: 1575, bootCapacity: 530,
        averagePrice: 26000, priceMin: 19000, priceMax: 40000, valueScore: "Fair Price",
        annualRoadTax: 165, estimatedFuelCost: 1200, estimatedServiceCost: 650,
        overallRating: 8.7, performanceRating: 8.0, reliabilityRating: 8.4,
        runningCostsRating: 8.2, equipmentRating: 9.0, valueRating: 7.8,
        bodyType: "Sedan", imageUrl: bmwImage,
        description: "The G30 5 Series refined the executive formula with cutting-edge technology, a supremely comfortable interior and excellent long-distance ability. The 520d is the rational choice — economical, refined and quick enough for most purposes.",
        commonIssues: [
          { title: "AdBlue system faults", description: "The SCR AdBlue system can develop sensor faults or injector blockages, triggering warnings and limiting starts.", severity: "Medium", repairCost: "£200–£800", typicalMileage: "50,000+ miles", frequency: "Occasional", recommendation: "Keep AdBlue topped up and address warnings promptly. Dealer diagnostics may be required for sensor issues." },
          { title: "Infotainment software glitches", description: "The iDrive system can freeze, lose connectivity or develop Bluetooth pairing issues.", severity: "Low", repairCost: "£0–£200 (software update)", typicalMileage: "Any", frequency: "Occasional", recommendation: "Ensure software is up to date. Most issues resolved via dealer software update." },
        ],
      },

      // ─── Mercedes-Benz C-Class W204 ──────────────────────────────────────────
      {
        make: "Mercedes-Benz", model: "C-Class",
        generation: "W204 (2007–2014)", trim: "C220 CDI BlueEfficiency",
        yearStart: 2007, yearEnd: 2014,
        engineType: "2.1L Turbocharged Diesel", engineSize: 2.1,
        horsepower: 170, torque: 400, fuelType: "Diesel",
        mpg: 57.6, co2Emissions: 129, drivetrain: "RWD", transmission: "Automatic",
        acceleration: 8.5, topSpeed: 149,
        insuranceGroup: 26, kerbWeight: 1485, bootCapacity: 475,
        averagePrice: 7000, priceMin: 4000, priceMax: 12000, valueScore: "Good Value",
        annualRoadTax: 165, estimatedFuelCost: 1150, estimatedServiceCost: 500,
        overallRating: 7.6, performanceRating: 7.0, reliabilityRating: 7.2,
        runningCostsRating: 7.5, equipmentRating: 7.5, valueRating: 7.8,
        bodyType: "Sedan", imageUrl: mercedesImage,
        description: "The W204 C-Class offered genuine Mercedes quality at an accessible used-market price. The 220 CDI is the sensible choice — capable, economical and refined — though it demands a careful pre-purchase inspection to avoid expensive surprises.",
        commonIssues: [
          { title: "Balance shaft failure (OM651 diesel)", description: "The balance shaft and oil pump drive gear on the OM651 diesel is known to fail catastrophically, destroying the engine.", severity: "Critical", repairCost: "£3,000–£8,000", typicalMileage: "60,000–120,000 miles", frequency: "Common", recommendation: "CRITICAL: Check if balance shaft has been upgraded or if the car has a revised engine. Many cars affected. Walk away if not addressed." },
          { title: "Rust on rear arches and sills", description: "W204 models can develop rust around the rear wheel arches and sill sections, particularly on pre-2011 cars.", severity: "High", repairCost: "£500–£3,000", typicalMileage: "Any (age-related)", frequency: "Common", recommendation: "Thoroughly inspect all bodywork, especially around rear arches. Repair costs can escalate significantly if left untreated." },
          { title: "Air suspension failure", description: "Air suspension on 4Matic models can fail, causing the car to sit low on one corner.", severity: "High", repairCost: "£600–£1,500 per corner", typicalMileage: "70,000+ miles", frequency: "Occasional", recommendation: "Check ride height at each corner and listen for compressor noise. Budget for at least one strut replacement." },
          { title: "Camshaft adjuster magnet failure", description: "Sludge build-up can cause the camshaft adjuster magnets to fail, leading to rough idle and check engine lights.", severity: "Medium", repairCost: "£200–£500", typicalMileage: "60,000+ miles", frequency: "Occasional", recommendation: "Check service history for oil changes every 10,000 miles. Use of the correct low-SAPS oil is essential." },
        ],
      },

      // ─── Mercedes-Benz C-Class W205 ──────────────────────────────────────────
      {
        make: "Mercedes-Benz", model: "C-Class",
        generation: "W205 (2014–2021)", trim: "C300d AMG Line",
        yearStart: 2014, yearEnd: 2021,
        engineType: "2.0L Turbocharged Diesel", engineSize: 2.0,
        horsepower: 245, torque: 500, fuelType: "Diesel",
        mpg: 60.1, co2Emissions: 123, drivetrain: "RWD", transmission: "Automatic",
        acceleration: 6.3, topSpeed: 155,
        insuranceGroup: 32, kerbWeight: 1520, bootCapacity: 480,
        averagePrice: 22000, priceMin: 16000, priceMax: 32000, valueScore: "Fair Price",
        annualRoadTax: 165, estimatedFuelCost: 1100, estimatedServiceCost: 650,
        overallRating: 8.4, performanceRating: 8.2, reliabilityRating: 7.8,
        runningCostsRating: 8.0, equipmentRating: 8.8, valueRating: 7.8,
        bodyType: "Sedan", imageUrl: mercedesImage,
        description: "The W205 C-Class represented a massive leap in cabin quality and technology over its predecessor. The C300d stands out as a genuinely fast executive car with diesel economy, blending AMG looks with practical running costs.",
        commonIssues: [
          { title: "COMAND infotainment issues", description: "The older COMAND navigation system can develop freezing, map update failures and connectivity issues.", severity: "Low", repairCost: "£0–£300", typicalMileage: "Any", frequency: "Occasional", recommendation: "Test all infotainment functions thoroughly. Software updates are usually available from the dealer." },
          { title: "Air suspension compressor wear", description: "Air suspension compressors can wear and become slow to inflate, causing the car to drop overnight.", severity: "Medium", repairCost: "£400–£900", typicalMileage: "70,000+ miles", frequency: "Occasional", recommendation: "Check ride height consistency. Listen for prolonged compressor run after start-up." },
        ],
      },

      // ─── Audi A4 B8 ──────────────────────────────────────────────────────────
      {
        make: "Audi", model: "A4",
        generation: "B8 (2008–2016)", trim: "2.0 TDI S Line",
        yearStart: 2008, yearEnd: 2016,
        engineType: "2.0L Turbocharged Diesel", engineSize: 2.0,
        horsepower: 150, torque: 320, fuelType: "Diesel",
        mpg: 55.4, co2Emissions: 134, drivetrain: "FWD", transmission: "Manual",
        acceleration: 9.3, topSpeed: 135,
        insuranceGroup: 24, kerbWeight: 1480, bootCapacity: 480,
        averagePrice: 8500, priceMin: 5500, priceMax: 15000, valueScore: "Good Value",
        annualRoadTax: 165, estimatedFuelCost: 1200, estimatedServiceCost: 480,
        overallRating: 7.9, performanceRating: 7.2, reliabilityRating: 7.8,
        runningCostsRating: 7.9, equipmentRating: 7.8, valueRating: 8.1,
        bodyType: "Sedan", imageUrl: audiImage,
        description: "The B8 A4 brought Audi's legendary build quality to an accessible price point. Quiet, well-equipped and comfortable, the 2.0 TDI is the pick of the range for long-distance drivers who value cabin quality over outright driving excitement.",
        commonIssues: [
          { title: "Carbon build-up on direct injection engines", description: "The FSI/TFSI petrol engines suffer from carbon build-up on intake valves since fuel doesn't wash over them, causing rough idle and misfires.", severity: "Medium", repairCost: "£300–£700", typicalMileage: "60,000+ miles", frequency: "Common", recommendation: "Applies mainly to petrol variants. Carbon cleaning (walnut blasting) is a known service item." },
          { title: "DPF regeneration issues", description: "Diesel particulate filter can block on cars used mainly for short journeys, causing limp mode and warning lights.", severity: "High", repairCost: "£200–£1,500", typicalMileage: "Any", frequency: "Common", recommendation: "Ask about usage — short journeys block DPFs. Check for forced regenerations in history. A DPF replacement is expensive." },
          { title: "Multitronic CVT gearbox failure", description: "The Multitronic automatic gearbox fitted to FWD models can develop judder, slipping and eventual failure.", severity: "Critical", repairCost: "£2,000–£5,000", typicalMileage: "60,000–100,000 miles", frequency: "Occasional", recommendation: "Prefer manual or S tronic DSG variants. Test automatic thoroughly for jerking or slipping before purchase." },
          { title: "Rear suspension bearing wear", description: "The rear multi-link suspension bushes wear and cause knocking, poor handling and tyre wear.", severity: "Medium", repairCost: "£400–£800", typicalMileage: "80,000+ miles", frequency: "Common", recommendation: "Test drive over speed bumps and listen for suspension noise. Budget for rear suspension refresh." },
        ],
      },

      // ─── Audi A3 8V ──────────────────────────────────────────────────────────
      {
        make: "Audi", model: "A3",
        generation: "8V (2012–2020)", trim: "2.0 TDI S Line",
        yearStart: 2012, yearEnd: 2020,
        engineType: "2.0L Turbocharged Diesel", engineSize: 2.0,
        horsepower: 150, torque: 320, fuelType: "Diesel",
        mpg: 65.7, co2Emissions: 112, drivetrain: "FWD", transmission: "Manual",
        acceleration: 8.9, topSpeed: 137,
        insuranceGroup: 20, kerbWeight: 1265, bootCapacity: 365,
        averagePrice: 12500, priceMin: 8000, priceMax: 20000, valueScore: "Good Value",
        annualRoadTax: 165, estimatedFuelCost: 1000, estimatedServiceCost: 420,
        overallRating: 8.2, performanceRating: 7.5, reliabilityRating: 8.3,
        runningCostsRating: 8.5, equipmentRating: 8.0, valueRating: 8.3,
        bodyType: "Hatchback", imageUrl: audiImage,
        description: "The 8V A3 raised the bar for compact premium hatchbacks. Its solid construction, refined interior and efficient diesel engines make it a genuinely practical everyday car that holds its value well. The 2.0 TDI is the most popular and arguably the best variant.",
        commonIssues: [
          { title: "DSG gearbox shudder (DQ200 7-speed)", description: "The dry-clutch DSG used on lower-powered variants can shudder at low speeds, particularly when pulling away.", severity: "Medium", repairCost: "£300–£1,500 (mechatronic or service)", typicalMileage: "30,000–80,000 miles", frequency: "Common", recommendation: "Prefer the 6-speed DSG or manual. Test the DSG extensively in slow traffic before buying." },
          { title: "DPF blockage on short journeys", description: "Diesel particulate filter can block on urban-only use, causing power loss and warning lights.", severity: "High", repairCost: "£200–£1,500", typicalMileage: "Any", frequency: "Occasional", recommendation: "Ask about usage patterns. Diesel A3 suits motorway drivers; urban drivers should consider petrol." },
        ],
      },

      // ─── Volkswagen Golf Mk7 ─────────────────────────────────────────────────
      {
        make: "Volkswagen", model: "Golf",
        generation: "Mk7 (2012–2019)", trim: "1.6 TDI Match",
        yearStart: 2012, yearEnd: 2019,
        engineType: "1.6L Turbocharged Diesel", engineSize: 1.6,
        horsepower: 110, torque: 250, fuelType: "Diesel",
        mpg: 70.6, co2Emissions: 105, drivetrain: "FWD", transmission: "Manual",
        acceleration: 10.5, topSpeed: 116,
        insuranceGroup: 14, kerbWeight: 1280, bootCapacity: 380,
        averagePrice: 9500, priceMin: 6500, priceMax: 15000, valueScore: "Good Value",
        annualRoadTax: 0, estimatedFuelCost: 950, estimatedServiceCost: 350,
        overallRating: 8.5, performanceRating: 6.8, reliabilityRating: 8.6,
        runningCostsRating: 9.2, equipmentRating: 8.2, valueRating: 8.8,
        bodyType: "Hatchback", imageUrl: vwImage,
        description: "The Mk7 Golf set the standard for the family hatchback class and remains one of the most capable all-rounders ever built. The 1.6 TDI is genuinely economical, practical and built to last — an excellent choice for motorway commuters seeking ultra-low running costs.",
        commonIssues: [
          { title: "AdBlue/SCR system faults (post-2015)", description: "The AdBlue system can develop sensor faults or injector crystallisation, leading to warnings and eventual engine derating.", severity: "Medium", repairCost: "£200–£600", typicalMileage: "50,000+ miles", frequency: "Occasional", recommendation: "Ensure AdBlue is topped up. Check for any emissions system warning lights before purchase." },
          { title: "DSG judder at low speed", description: "The DQ200 dry-clutch DSG can judder and hesitate when pulling away in traffic, particularly in the 1.6 TDI variant.", severity: "Medium", repairCost: "£300–£1,000", typicalMileage: "30,000–80,000 miles", frequency: "Occasional", recommendation: "Test in slow traffic and car parks. VW issued a software update that helps. Manual preferred for reliability." },
          { title: "Water pump failure", description: "The plastic impeller water pump can fail, causing overheating. A known issue on the EA288 diesel.", severity: "High", repairCost: "£300–£500", typicalMileage: "60,000–100,000 miles", frequency: "Occasional", recommendation: "Check coolant condition and service history. Proactive replacement recommended at 80,000 miles." },
        ],
      },

      // ─── Volkswagen Golf GTI Mk7 ─────────────────────────────────────────────
      {
        make: "Volkswagen", model: "Golf GTI",
        generation: "Mk7 (2013–2020)", trim: "Performance",
        yearStart: 2013, yearEnd: 2020,
        engineType: "2.0L Turbocharged Petrol", engineSize: 2.0,
        horsepower: 230, torque: 350, fuelType: "Petrol",
        mpg: 40.9, co2Emissions: 159, drivetrain: "FWD", transmission: "Automatic",
        acceleration: 6.2, topSpeed: 155,
        insuranceGroup: 30, kerbWeight: 1395, bootCapacity: 380,
        averagePrice: 17000, priceMin: 12000, priceMax: 26000, valueScore: "Good Value",
        annualRoadTax: 265, estimatedFuelCost: 2000, estimatedServiceCost: 500,
        overallRating: 8.8, performanceRating: 8.8, reliabilityRating: 8.4,
        runningCostsRating: 7.2, equipmentRating: 8.5, valueRating: 8.5,
        bodyType: "Hatchback", imageUrl: vwImage,
        description: "The Mk7 Golf GTI Performance is widely regarded as one of the greatest hot hatches ever made. It achieves the near-impossible: genuinely fast, refined, practical and affordable to run. The DSG gearbox transforms it into an effortlessly rapid daily driver.",
        commonIssues: [
          { title: "IS20 turbocharger failure", description: "The IS20 turbo can fail prematurely, especially on tuned cars or those that have seen track use.", severity: "High", repairCost: "£1,200–£2,500", typicalMileage: "60,000–100,000 miles", frequency: "Occasional", recommendation: "Check for any tuning history. A turbo check is advisable on high-mileage examples. Ensure oil changes were regular." },
          { title: "Oil consumption (EA888 Gen3)", description: "Some EA888 Gen3 engines consume oil between services, which can damage the catalytic converter if ignored.", severity: "Medium", repairCost: "£50–£500 (piston rings in severe cases)", typicalMileage: "Any", frequency: "Occasional", recommendation: "Check oil level at purchase and ask about consumption. One litre per 1,000 miles is outside acceptable range." },
          { title: "DSG mechatronic unit wear", description: "The 6-speed DSG (DQ250 wet clutch) mechatronic unit can develop faults causing jerking or failure to select gears.", severity: "High", repairCost: "£1,000–£2,500", typicalMileage: "80,000+ miles", frequency: "Rare", recommendation: "Service DSG fluid every 40,000 miles. Check for any gearbox warning lights before purchase." },
        ],
      },

      // ─── Ford Focus Mk3 ─────────────────────────────────────────────────────
      {
        make: "Ford", model: "Focus",
        generation: "Mk3 (2011–2018)", trim: "1.0 EcoBoost Titanium",
        yearStart: 2011, yearEnd: 2018,
        engineType: "1.0L Turbocharged Petrol EcoBoost", engineSize: 1.0,
        horsepower: 125, torque: 170, fuelType: "Petrol",
        mpg: 55.4, co2Emissions: 119, drivetrain: "FWD", transmission: "Manual",
        acceleration: 10.1, topSpeed: 125,
        insuranceGroup: 13, kerbWeight: 1272, bootCapacity: 316,
        averagePrice: 7000, priceMin: 4500, priceMax: 11500, valueScore: "Excellent Value",
        annualRoadTax: 165, estimatedFuelCost: 1150, estimatedServiceCost: 300,
        overallRating: 8.0, performanceRating: 7.0, reliabilityRating: 7.8,
        runningCostsRating: 8.8, equipmentRating: 7.5, valueRating: 9.0,
        bodyType: "Hatchback", imageUrl: fordImage,
        description: "The Mk3 Focus with the 1.0L EcoBoost is one of the cleverest family cars ever built. Three cylinders punch with the vigour of a 1.6, the handling remains excellent and running costs are genuinely low. An outstanding used buy at current prices.",
        commonIssues: [
          { title: "Coolant loss from cylinder head gasket (1.0 EcoBoost)", description: "The 1.0 EcoBoost engine is vulnerable to coolant loss if overheated even briefly, leading to cracked or warped cylinder heads.", severity: "Critical", repairCost: "£600–£2,000", typicalMileage: "Any (if overheated)", frequency: "Occasional", recommendation: "Check coolant level and service history. Overheating is often caused by a low coolant level — ensure reservoir cap and hoses are sound." },
          { title: "Timing belt tensioner failure (1.6 TDCi)", description: "The Ford/PSA 1.6 TDCi diesel timing belt tensioner can fail prematurely, causing belt failure and engine destruction.", severity: "Critical", repairCost: "£400–£800 (belt service); £4,000+ if belt fails", typicalMileage: "60,000–100,000 miles", frequency: "Occasional", recommendation: "Applies to diesel variants. Confirm timing belt replacement at correct interval. Specialist inspection recommended." },
          { title: "PowerShift gearbox failure (automatic)", description: "The Ford PowerShift dual-clutch automatic is notorious for shuddering, hesitation and catastrophic failure.", severity: "Critical", repairCost: "£1,500–£4,000", typicalMileage: "30,000–80,000 miles", frequency: "Common", recommendation: "Avoid automatic PowerShift variants entirely, or price in a gearbox replacement. Manual is strongly recommended." },
          { title: "Rear suspension bush wear", description: "The rear twist beam suspension bushes wear causing a clonking noise over bumps.", severity: "Low", repairCost: "£150–£350", typicalMileage: "80,000+ miles", frequency: "Common", recommendation: "A minor and inexpensive repair. Check for clonking over bumps during test drive." },
        ],
      },

      // ─── Ford Fiesta Mk7 ─────────────────────────────────────────────────────
      {
        make: "Ford", model: "Fiesta",
        generation: "Mk7 (2008–2017)", trim: "1.0 EcoBoost Zetec",
        yearStart: 2013, yearEnd: 2017,
        engineType: "1.0L Turbocharged Petrol EcoBoost", engineSize: 1.0,
        horsepower: 100, torque: 170, fuelType: "Petrol",
        mpg: 58.9, co2Emissions: 111, drivetrain: "FWD", transmission: "Manual",
        acceleration: 11.3, topSpeed: 115,
        insuranceGroup: 10, kerbWeight: 1060, bootCapacity: 295,
        averagePrice: 6500, priceMin: 4500, priceMax: 10000, valueScore: "Excellent Value",
        annualRoadTax: 165, estimatedFuelCost: 900, estimatedServiceCost: 280,
        overallRating: 8.1, performanceRating: 6.8, reliabilityRating: 8.0,
        runningCostsRating: 9.0, equipmentRating: 7.2, valueRating: 9.0,
        bodyType: "Hatchback", imageUrl: fordImage,
        description: "The Mk7 Fiesta with EcoBoost remains one of the best superminis ever built — entertaining, economical and practical for its size. At used prices, it's extraordinarily affordable to buy and run, making it one of the best value propositions in the entire used car market.",
        commonIssues: [
          { title: "Coolant loss (1.0 EcoBoost)", description: "Same as the Focus — the 1.0 EcoBoost is sensitive to even brief overheating, risking cylinder head damage.", severity: "High", repairCost: "£600–£2,000", typicalMileage: "Any (if overheated)", frequency: "Occasional", recommendation: "Check coolant levels and hoses. Budget for coolant system service." },
          { title: "Rear beam axle clonking", description: "The rear torsion beam suspension develops a characteristic clonk over rough surfaces as bushes wear.", severity: "Low", repairCost: "£100–£300", typicalMileage: "60,000+ miles", frequency: "Common", recommendation: "Minor inconvenience. Budget for rear beam bush replacement." },
        ],
      },

      // ─── Toyota Corolla Hybrid (E210) ─────────────────────────────────────────
      {
        make: "Toyota", model: "Corolla",
        generation: "E210 (2019–2024)", trim: "1.8 Hybrid Icon",
        yearStart: 2019, yearEnd: null,
        engineType: "1.8L Petrol Hybrid", engineSize: 1.8,
        horsepower: 122, torque: 142, fuelType: "Hybrid",
        mpg: 55.4, co2Emissions: 103, drivetrain: "FWD", transmission: "Automatic (e-CVT)",
        acceleration: 10.9, topSpeed: 112,
        insuranceGroup: 16, kerbWeight: 1375, bootCapacity: 361,
        averagePrice: 18500, priceMin: 14000, priceMax: 27000, valueScore: "Good Value",
        annualRoadTax: 165, estimatedFuelCost: 1050, estimatedServiceCost: 280,
        overallRating: 8.6, performanceRating: 6.8, reliabilityRating: 9.5,
        runningCostsRating: 9.0, equipmentRating: 8.0, valueRating: 8.4,
        bodyType: "Hatchback", imageUrl: fordImage,
        description: "The E210 Corolla Hybrid represents the gold standard for no-compromise reliability in a family hatchback. Toyota's hybrid system is exceptionally refined and proven over millions of miles. If low running costs and outstanding dependability are priorities, few cars match it.",
        commonIssues: [
          { title: "Hybrid battery degradation (long-term)", description: "Hybrid batteries naturally lose capacity over 100,000+ miles and 10+ years, reducing EV assist and fuel economy.", severity: "Medium", repairCost: "£1,500–£3,500 (replacement)", typicalMileage: "120,000+ miles", frequency: "Rare", recommendation: "Toyota batteries are very long-lived in practice. Have the hybrid system health checked on high-mileage examples." },
          { title: "Road noise at motorway speed", description: "The Corolla can exhibit pronounced road noise from the rear, which some owners find intrusive on long journeys.", severity: "Low", repairCost: "£0 (cosmetic)", typicalMileage: "Any", frequency: "Occasional", recommendation: "Not a mechanical issue. Test drive at motorway speed to assess if acceptable." },
        ],
      },

      // ─── Toyota RAV4 Hybrid (XA50) ───────────────────────────────────────────
      {
        make: "Toyota", model: "RAV4",
        generation: "XA50 (2018–Present)", trim: "2.5 Hybrid Design",
        yearStart: 2018, yearEnd: null,
        engineType: "2.5L Petrol Hybrid", engineSize: 2.5,
        horsepower: 222, torque: 163, fuelType: "Hybrid",
        mpg: 44.8, co2Emissions: 143, drivetrain: "AWD", transmission: "Automatic (e-CVT)",
        acceleration: 8.1, topSpeed: 112,
        insuranceGroup: 25, kerbWeight: 1800, bootCapacity: 580,
        averagePrice: 30000, priceMin: 24000, priceMax: 42000, valueScore: "Fair Price",
        annualRoadTax: 165, estimatedFuelCost: 1500, estimatedServiceCost: 350,
        overallRating: 8.8, performanceRating: 7.5, reliabilityRating: 9.2,
        runningCostsRating: 8.5, equipmentRating: 8.5, valueRating: 8.0,
        bodyType: "SUV", imageUrl: fordImage,
        description: "The XA50 RAV4 Hybrid is one of the most compelling family SUVs available. Its electric AWD system provides genuine all-weather capability, and the hybrid powertrain delivers strong real-world fuel economy. Toyota's reliability reputation is fully earned here.",
        commonIssues: [
          { title: "Infotainment responsiveness", description: "The touchscreen infotainment can feel sluggish compared to rivals, particularly for navigation.", severity: "Low", repairCost: "£0", typicalMileage: "Any", frequency: "Occasional", recommendation: "Subjective issue. Test thoroughly and consider Apple CarPlay/Android Auto as an alternative interface." },
        ],
      },

      // ─── Nissan Qashqai J11 ──────────────────────────────────────────────────
      {
        make: "Nissan", model: "Qashqai",
        generation: "J11 (2013–2021)", trim: "1.5 dCi Acenta",
        yearStart: 2013, yearEnd: 2021,
        engineType: "1.5L Turbocharged Diesel", engineSize: 1.5,
        horsepower: 110, torque: 260, fuelType: "Diesel",
        mpg: 65.7, co2Emissions: 112, drivetrain: "FWD", transmission: "Manual",
        acceleration: 10.7, topSpeed: 115,
        insuranceGroup: 15, kerbWeight: 1340, bootCapacity: 430,
        averagePrice: 10000, priceMin: 7000, priceMax: 17000, valueScore: "Good Value",
        annualRoadTax: 165, estimatedFuelCost: 1000, estimatedServiceCost: 380,
        overallRating: 7.9, performanceRating: 6.8, reliabilityRating: 8.0,
        runningCostsRating: 8.8, equipmentRating: 7.8, valueRating: 8.2,
        bodyType: "SUV", imageUrl: fordImage,
        description: "The J11 Qashqai created the modern compact crossover market and remains one of the cleverest family cars available. The 1.5 dCi diesel is brilliantly economical and remarkably refined for its size, making this an excellent choice for families wanting SUV practicality without large-SUV costs.",
        commonIssues: [
          { title: "DPF blockage on short journeys", description: "The 1.5 dCi diesel is especially vulnerable to DPF blocking if used primarily for short urban trips.", severity: "High", repairCost: "£300–£1,200", typicalMileage: "Any", frequency: "Common", recommendation: "Ask about usage. If mainly urban, consider the 1.2 petrol instead. Always check DPF status." },
          { title: "CVT transmission shudder (petrol variants)", description: "The Xtronic CVT used on petrol Qashqais can shudder under heavy acceleration, particularly when worn.", severity: "Medium", repairCost: "£1,500–£3,500", typicalMileage: "70,000+ miles", frequency: "Occasional", recommendation: "Test petrol CVT under hard acceleration. Fluid changes are essential maintenance." },
          { title: "Rust around rear lower bumper trim", description: "Early J11 models can develop corrosion around the lower rear bumper area, often hidden by the trim panel.", severity: "Low", repairCost: "£200–£800", typicalMileage: "Any (age-related)", frequency: "Occasional", recommendation: "Remove the lower trim panel and inspect for rust during purchase inspection." },
        ],
      },

      // ─── Honda Civic Mk10 ────────────────────────────────────────────────────
      {
        make: "Honda", model: "Civic",
        generation: "Mk10 (2017–2022)", trim: "1.5 VTEC Turbo Sport",
        yearStart: 2017, yearEnd: 2022,
        engineType: "1.5L Turbocharged Petrol VTEC", engineSize: 1.5,
        horsepower: 182, torque: 240, fuelType: "Petrol",
        mpg: 46.3, co2Emissions: 139, drivetrain: "FWD", transmission: "Manual",
        acceleration: 7.7, topSpeed: 137,
        insuranceGroup: 23, kerbWeight: 1299, bootCapacity: 478,
        averagePrice: 19000, priceMin: 15000, priceMax: 26000, valueScore: "Good Value",
        annualRoadTax: 165, estimatedFuelCost: 1600, estimatedServiceCost: 350,
        overallRating: 8.4, performanceRating: 8.0, reliabilityRating: 8.8,
        runningCostsRating: 7.5, equipmentRating: 8.2, valueRating: 8.2,
        bodyType: "Hatchback", imageUrl: fordImage,
        description: "The Mk10 Civic is the most sophisticated compact Honda has ever made — practical, refined, well-equipped and quick thanks to the 1.5 turbo. Honda's reliability reputation is well-deserved; these cars need minimal attention and will cover high mileages without complaint.",
        commonIssues: [
          { title: "Oil dilution with fuel (cold climates)", description: "In cold weather and frequent short journeys, the 1.5 VTEC Turbo can allow petrol to mix into the engine oil, diluting it.", severity: "High", repairCost: "£50–£200 (frequent oil changes)", typicalMileage: "Any", frequency: "Occasional", recommendation: "Affected mainly in colder UK regions with short journeys. Check oil level and odour regularly. Honda extended warranty for this issue." },
          { title: "CVT transmission in lower-power variants", description: "The CVT used in lower-spec variants can feel unresponsive and may require fluid changes to avoid wear.", severity: "Low", repairCost: "£100–£300 (fluid change)", typicalMileage: "50,000+ miles", frequency: "Rare", recommendation: "The 1.5T with manual gearbox avoids this issue. CVT fluid should be changed every 30,000 miles." },
        ],
      },

      // ─── Vauxhall Astra K ────────────────────────────────────────────────────
      {
        make: "Vauxhall", model: "Astra",
        generation: "K (2015–2022)", trim: "1.4T 150 SRi",
        yearStart: 2015, yearEnd: 2022,
        engineType: "1.4L Turbocharged Petrol", engineSize: 1.4,
        horsepower: 150, torque: 245, fuelType: "Petrol",
        mpg: 44.8, co2Emissions: 143, drivetrain: "FWD", transmission: "Manual",
        acceleration: 8.5, topSpeed: 137,
        insuranceGroup: 18, kerbWeight: 1285, bootCapacity: 370,
        averagePrice: 8000, priceMin: 5000, priceMax: 14000, valueScore: "Excellent Value",
        annualRoadTax: 165, estimatedFuelCost: 1500, estimatedServiceCost: 350,
        overallRating: 7.8, performanceRating: 7.2, reliabilityRating: 7.5,
        runningCostsRating: 7.8, equipmentRating: 7.8, valueRating: 9.0,
        bodyType: "Hatchback", imageUrl: fordImage,
        description: "The K-series Astra won the European Car of the Year in 2016 and remains underrated on the used market. Its sharp handling, comfortable ride and well-appointed interior put it ahead of its reputation — and at current used prices, it's exceptional value.",
        commonIssues: [
          { title: "Infotainment touchscreen failure", description: "The IntelliLink touchscreen can become unresponsive or develop dead spots, requiring replacement.", severity: "Medium", repairCost: "£300–£700", typicalMileage: "Any", frequency: "Occasional", recommendation: "Test all screen functions during inspection. Replacement screens are available from specialists." },
          { title: "Water ingress into boot area", description: "Leaking rubber seals around the rear lights can allow water into the boot, potentially damaging electrics.", severity: "Medium", repairCost: "£100–£300", typicalMileage: "Any (age-related)", frequency: "Occasional", recommendation: "Inspect boot carpet and spare wheel well for moisture. Sill seals can be replaced easily." },
        ],
      },

      // ─── Skoda Octavia Mk3 ───────────────────────────────────────────────────
      {
        make: "Skoda", model: "Octavia",
        generation: "Mk3 (2013–2020)", trim: "2.0 TDI SE L",
        yearStart: 2013, yearEnd: 2020,
        engineType: "2.0L Turbocharged Diesel", engineSize: 2.0,
        horsepower: 150, torque: 320, fuelType: "Diesel",
        mpg: 68.9, co2Emissions: 108, drivetrain: "FWD", transmission: "Manual",
        acceleration: 8.7, topSpeed: 135,
        insuranceGroup: 18, kerbWeight: 1380, bootCapacity: 590,
        averagePrice: 10500, priceMin: 7500, priceMax: 17000, valueScore: "Excellent Value",
        annualRoadTax: 165, estimatedFuelCost: 900, estimatedServiceCost: 350,
        overallRating: 8.7, performanceRating: 7.5, reliabilityRating: 8.5,
        runningCostsRating: 9.0, equipmentRating: 8.0, valueRating: 9.2,
        bodyType: "Estate", imageUrl: vwImage,
        description: "The Mk3 Octavia Estate is possibly the most sensible car you can buy on the used market. With a 590L boot, VW Group mechanicals, 68MPG fuel economy and outstanding reliability, it's everything a family needs at a fraction of the cost of equivalent German-badged rivals.",
        commonIssues: [
          { title: "DSG dual-clutch gearbox issues (DSG6/7)", description: "Shared with VW, the DSG can shudder and hesitate in slow traffic if fluid changes have been neglected.", severity: "Medium", repairCost: "£100–£1,200", typicalMileage: "40,000–80,000 miles", frequency: "Occasional", recommendation: "Ensure DSG fluid has been changed at 40,000 miles. Manual transmission is more robust." },
          { title: "Emissions fix impact on performance", description: "Post-Dieselgate emissions rectification can affect power delivery and fuel economy slightly.", severity: "Low", repairCost: "£0 (manufacturer-funded)", typicalMileage: "Any", frequency: "Common", recommendation: "Most cars have been remediated. Ask if the update has been applied — performance impact is minimal." },
        ],
      },

      // ─── Skoda Superb Mk3 ────────────────────────────────────────────────────
      {
        make: "Skoda", model: "Superb",
        generation: "Mk3 (2015–2023)", trim: "2.0 TDI SE Executive",
        yearStart: 2015, yearEnd: 2023,
        engineType: "2.0L Turbocharged Diesel", engineSize: 2.0,
        horsepower: 150, torque: 340, fuelType: "Diesel",
        mpg: 64.2, co2Emissions: 114, drivetrain: "FWD", transmission: "Automatic",
        acceleration: 9.4, topSpeed: 135,
        insuranceGroup: 20, kerbWeight: 1530, bootCapacity: 625,
        averagePrice: 16000, priceMin: 11000, priceMax: 26000, valueScore: "Excellent Value",
        annualRoadTax: 165, estimatedFuelCost: 1050, estimatedServiceCost: 400,
        overallRating: 9.0, performanceRating: 7.5, reliabilityRating: 8.8,
        runningCostsRating: 8.8, equipmentRating: 9.0, valueRating: 9.5,
        bodyType: "Sedan", imageUrl: vwImage,
        description: "The Mk3 Superb is arguably the best car Skoda has ever made. A 625L boot, genuine limousine levels of rear headroom, Audi-level cabin quality and 64MPG economy — all for the price of a comparable hatchback. It's the definitive rational executive car.",
        commonIssues: [
          { title: "DSG fluid neglect", description: "As with all DSG-equipped VW Group cars, skipping DSG fluid changes causes premature clutch wear.", severity: "Medium", repairCost: "£100–£1,200", typicalMileage: "60,000+ miles", frequency: "Occasional", recommendation: "Verify DSG fluid service history. One fluid change for peace of mind is inexpensive insurance." },
        ],
      },

      // ─── SEAT Leon Mk3 ───────────────────────────────────────────────────────
      {
        make: "SEAT", model: "Leon",
        generation: "Mk3 (2012–2020)", trim: "1.4 TSI FR",
        yearStart: 2012, yearEnd: 2020,
        engineType: "1.4L Turbocharged Petrol", engineSize: 1.4,
        horsepower: 150, torque: 250, fuelType: "Petrol",
        mpg: 47.9, co2Emissions: 137, drivetrain: "FWD", transmission: "Manual",
        acceleration: 8.0, topSpeed: 135,
        insuranceGroup: 19, kerbWeight: 1255, bootCapacity: 380,
        averagePrice: 9000, priceMin: 6000, priceMax: 15000, valueScore: "Excellent Value",
        annualRoadTax: 165, estimatedFuelCost: 1400, estimatedServiceCost: 350,
        overallRating: 8.2, performanceRating: 7.8, reliabilityRating: 8.2,
        runningCostsRating: 8.0, equipmentRating: 8.0, valueRating: 9.0,
        bodyType: "Hatchback", imageUrl: vwImage,
        description: "The Mk3 Leon FR is the most driver-focused of the VW Group compacts, with sharper steering than the Golf and distinctive Spanish styling. The 1.4 TSI is punchy and efficient, and at used prices the FR represents tremendous value for a car with genuine driver appeal.",
        commonIssues: [
          { title: "Carbon build-up on 1.4 TSI valves", description: "Direct-injection engine deposits carbon on intake valves over time, causing rough idle on cold start.", severity: "Medium", repairCost: "£250–£600", typicalMileage: "60,000+ miles", frequency: "Occasional", recommendation: "Common on all direct-injection VW Group petrol engines. Induction clean every 40,000 miles helps." },
        ],
      },

      // ─── Volvo V60 Mk1 ───────────────────────────────────────────────────────
      {
        make: "Volvo", model: "V60",
        generation: "Mk1 (2010–2018)", trim: "D4 SE Nav",
        yearStart: 2010, yearEnd: 2018,
        engineType: "2.0L Turbocharged Diesel", engineSize: 2.0,
        horsepower: 190, torque: 420, fuelType: "Diesel",
        mpg: 57.6, co2Emissions: 129, drivetrain: "FWD", transmission: "Automatic",
        acceleration: 7.4, topSpeed: 143,
        insuranceGroup: 29, kerbWeight: 1705, bootCapacity: 430,
        averagePrice: 12000, priceMin: 8000, priceMax: 19000, valueScore: "Good Value",
        annualRoadTax: 165, estimatedFuelCost: 1150, estimatedServiceCost: 500,
        overallRating: 8.0, performanceRating: 7.5, reliabilityRating: 7.8,
        runningCostsRating: 7.8, equipmentRating: 8.5, valueRating: 8.0,
        bodyType: "Estate", imageUrl: mercedesImage,
        description: "The V60 Mk1 is a beautifully-proportioned estate with Volvo's characteristic emphasis on safety, comfort and Scandinavian minimalism. The D4 diesel is punchy and refined, and the interior quality comfortably rivals more expensive German alternatives.",
        commonIssues: [
          { title: "EGR cooler failure", description: "The EGR cooler can fail, allowing coolant into the intake manifold and causing white smoke and coolant loss.", severity: "High", repairCost: "£600–£1,200", typicalMileage: "80,000+ miles", frequency: "Occasional", recommendation: "Check for white smoke and inspect coolant. EGR cooler replacement is a known item on these engines." },
          { title: "Throttle body failure", description: "Electronic throttle body can fail causing hesitation, stalling and poor idle quality.", severity: "Medium", repairCost: "£300–£700", typicalMileage: "70,000+ miles", frequency: "Occasional", recommendation: "Test for hesitation on light throttle. Replacement is a moderate cost job." },
        ],
      },

      // ─── Mercedes-Benz GLA H247 ──────────────────────────────────────────────
      {
        make: "Mercedes-Benz", model: "GLA",
        generation: "H247 (2020–Present)", trim: "200d AMG Line",
        yearStart: 2020, yearEnd: null,
        engineType: "2.0L Turbocharged Diesel", engineSize: 2.0,
        horsepower: 150, torque: 320, fuelType: "Diesel",
        mpg: 53.3, co2Emissions: 138, drivetrain: "FWD", transmission: "Automatic",
        acceleration: 9.4, topSpeed: 135,
        insuranceGroup: 29, kerbWeight: 1580, bootCapacity: 435,
        averagePrice: 28000, priceMin: 22000, priceMax: 40000, valueScore: "Fair Price",
        annualRoadTax: 165, estimatedFuelCost: 1200, estimatedServiceCost: 600,
        overallRating: 8.1, performanceRating: 7.0, reliabilityRating: 8.0,
        runningCostsRating: 7.5, equipmentRating: 8.8, valueRating: 7.5,
        bodyType: "SUV", imageUrl: mercedesImage,
        description: "The H247 GLA is Mercedes-Benz's premium compact crossover, combining AMG-inspired styling with a genuinely upmarket MBUX interior. The 200d offers reasonable efficiency for its class, though buyers should prioritise specification carefully as options can be expensive.",
        commonIssues: [
          { title: "MBUX software updates required", description: "The MBUX infotainment system may require software updates for stability and feature additions.", severity: "Low", repairCost: "£0 (dealer update)", typicalMileage: "Any", frequency: "Occasional", recommendation: "Ensure software is current before purchase. Most issues resolved via dealer updates." },
        ],
      },

      // ─── Kia Sportage Mk4 ────────────────────────────────────────────────────
      {
        make: "Kia", model: "Sportage",
        generation: "Mk4 (2016–2021)", trim: "1.6 CRDi GT-Line",
        yearStart: 2016, yearEnd: 2021,
        engineType: "1.6L Turbocharged Diesel", engineSize: 1.6,
        horsepower: 136, torque: 280, fuelType: "Diesel",
        mpg: 56.5, co2Emissions: 130, drivetrain: "AWD", transmission: "Automatic",
        acceleration: 10.4, topSpeed: 118,
        insuranceGroup: 20, kerbWeight: 1618, bootCapacity: 503,
        averagePrice: 13500, priceMin: 10000, priceMax: 21000, valueScore: "Good Value",
        annualRoadTax: 165, estimatedFuelCost: 1200, estimatedServiceCost: 350,
        overallRating: 8.3, performanceRating: 7.0, reliabilityRating: 8.8,
        runningCostsRating: 8.2, equipmentRating: 8.5, valueRating: 8.6,
        bodyType: "SUV", imageUrl: fordImage,
        description: "The Mk4 Sportage struck exactly the right balance for the UK market — practical, well-equipped, offered with AWD and backed by Kia's exceptional 7-year warranty (transferable for remaining duration on used cars). Reliability is outstanding and costs of ownership are genuinely modest.",
        commonIssues: [
          { title: "DPF issues on urban-only use", description: "Like most modern diesels, the 1.6 CRDi DPF can block if used exclusively for short journeys.", severity: "High", repairCost: "£300–£1,200", typicalMileage: "Any", frequency: "Occasional", recommendation: "Check DPF status and usage history. Motorway driving helps maintain DPF health." },
        ],
      },

      // ─── Hyundai Tucson Mk3 ──────────────────────────────────────────────────
      {
        make: "Hyundai", model: "Tucson",
        generation: "Mk3 (2015–2021)", trim: "1.7 CRDi SE Nav",
        yearStart: 2015, yearEnd: 2021,
        engineType: "1.7L Turbocharged Diesel", engineSize: 1.7,
        horsepower: 115, torque: 280, fuelType: "Diesel",
        mpg: 61.4, co2Emissions: 121, drivetrain: "FWD", transmission: "Manual",
        acceleration: 11.8, topSpeed: 110,
        insuranceGroup: 17, kerbWeight: 1540, bootCapacity: 513,
        averagePrice: 12000, priceMin: 9000, priceMax: 19000, valueScore: "Excellent Value",
        annualRoadTax: 165, estimatedFuelCost: 1000, estimatedServiceCost: 320,
        overallRating: 8.0, performanceRating: 6.5, reliabilityRating: 8.5,
        runningCostsRating: 8.8, equipmentRating: 8.0, valueRating: 8.8,
        bodyType: "SUV", imageUrl: fordImage,
        description: "The Mk3 Tucson offers Korean practicality and reliability at prices that significantly undercut equivalent European crossovers. Well-equipped, comfortable and economical, it's a rational SUV purchase that punches above its price point.",
        commonIssues: [
          { title: "6-speed DCT shudder (petrol variants)", description: "The dual-clutch transmission on petrol Tucsons can shudder at low speeds, a known Hyundai/Kia issue.", severity: "Medium", repairCost: "£300–£1,500", typicalMileage: "30,000–70,000 miles", frequency: "Occasional", recommendation: "Test petrol DCT in slow traffic. Manual diesel largely avoids this issue." },
        ],
      },

      // ─── Peugeot 3008 Mk2 ────────────────────────────────────────────────────
      {
        make: "Peugeot", model: "3008",
        generation: "Mk2 (2016–2024)", trim: "1.6 BlueHDi GT Line",
        yearStart: 2016, yearEnd: 2024,
        engineType: "1.6L Turbocharged Diesel", engineSize: 1.6,
        horsepower: 120, torque: 300, fuelType: "Diesel",
        mpg: 64.2, co2Emissions: 115, drivetrain: "FWD", transmission: "Automatic",
        acceleration: 10.0, topSpeed: 118,
        insuranceGroup: 19, kerbWeight: 1465, bootCapacity: 520,
        averagePrice: 14000, priceMin: 10000, priceMax: 24000, valueScore: "Good Value",
        annualRoadTax: 165, estimatedFuelCost: 1000, estimatedServiceCost: 380,
        overallRating: 8.3, performanceRating: 7.0, reliabilityRating: 7.8,
        runningCostsRating: 8.5, equipmentRating: 9.0, valueRating: 8.2,
        bodyType: "SUV", imageUrl: fordImage,
        description: "The Mk2 3008 transformed Peugeot's reputation with its distinctive i-Cockpit interior, excellent driving dynamics and genuinely premium ambience. European Car of the Year 2017, it remains one of the most stylish and enjoyable compact SUVs available.",
        commonIssues: [
          { title: "EAT8 automatic gearbox hesitation", description: "The 8-speed automatic can hesitate on initial pull-away, particularly before it warms up.", severity: "Low", repairCost: "£0–£200 (software update)", typicalMileage: "Any", frequency: "Occasional", recommendation: "Software updates from Peugeot dealers improve behaviour. Behaviour in test drive is the best guide." },
          { title: "Engine management light for diesel", description: "DPF and emissions-related warnings can trigger frequently on short-journey urban use.", severity: "Medium", repairCost: "£100–£600", typicalMileage: "Any", frequency: "Occasional", recommendation: "Ask about primary use. Motorway-heavy use suits the 1.6 diesel well." },
        ],
      },

      // ─── Renault Zoe Mk2 ─────────────────────────────────────────────────────
      {
        make: "Renault", model: "Zoe",
        generation: "Mk2 R135 (2019–2024)", trim: "GT Line",
        yearStart: 2019, yearEnd: 2024,
        engineType: "Electric Motor", engineSize: null,
        horsepower: 135, torque: 245, fuelType: "Electric",
        mpg: null, co2Emissions: 0, drivetrain: "FWD", transmission: "Automatic (Single Speed)",
        acceleration: 9.5, topSpeed: 87,
        insuranceGroup: 19, kerbWeight: 1502, bootCapacity: 338,
        averagePrice: 14000, priceMin: 10000, priceMax: 22000, valueScore: "Good Value",
        annualRoadTax: 0, estimatedFuelCost: 350, estimatedServiceCost: 200,
        overallRating: 7.8, performanceRating: 7.0, reliabilityRating: 8.0,
        runningCostsRating: 9.5, equipmentRating: 7.5, valueRating: 8.5,
        bodyType: "Hatchback", imageUrl: fordImage,
        description: "The Mk2 Zoe with the 52kWh battery offers around 240 miles WLTP range, making it genuinely usable for most drivers. Ultra-low running costs — approximately £350/year in electricity vs £1,200+ for petrol — make it compelling for urban and suburban drivers.",
        commonIssues: [
          { title: "Battery lease confusion on older models", description: "Pre-2021 Zoes were often sold with a battery lease rather than battery ownership, meaning monthly charges apply.", severity: "Medium", repairCost: "£3,000–£7,000 (to buy out lease)", typicalMileage: "N/A", frequency: "Common", recommendation: "Confirm whether the battery is owned outright or leased. Battery-owned cars are strongly preferred for simplicity." },
          { title: "Rapid charge speed limitation", description: "The Zoe can only rapid charge at 50kW maximum, making motorway charging slower than newer EVs.", severity: "Low", repairCost: "£0 (by design)", typicalMileage: "N/A", frequency: "N/A", recommendation: "Plan charging around the 50kW limit. Best suited for home charging with occasional public charging." },
        ],
      },

    ];

    seedCars.forEach((car) => {
      const id = randomUUID();
      this.cars.set(id, { id, ...car } as Car);
    });
  }

  async getCars(filters?: CarFilters, sort?: SortOption): Promise<Car[]> {
    let results = Array.from(this.cars.values());

    if (filters) {
      const { search, make, fuelType, bodyType, drivetrain, generation,
              minPrice, maxPrice, minHorsepower, maxHorsepower,
              minMpg, maxMpg, minYear, maxYear } = filters;

      if (search) {
        const q = search.toLowerCase();
        results = results.filter((c) =>
          c.make.toLowerCase().includes(q) ||
          c.model.toLowerCase().includes(q) ||
          (c.generation?.toLowerCase().includes(q)) ||
          (c.trim?.toLowerCase().includes(q)) ||
          c.engineType.toLowerCase().includes(q) ||
          c.fuelType.toLowerCase().includes(q) ||
          c.bodyType.toLowerCase().includes(q)
        );
      }
      if (make)        results = results.filter((c) => c.make.toLowerCase() === make.toLowerCase());
      if (fuelType)    results = results.filter((c) => c.fuelType.toLowerCase() === fuelType.toLowerCase());
      if (bodyType)    results = results.filter((c) => c.bodyType.toLowerCase() === bodyType.toLowerCase());
      if (drivetrain)  results = results.filter((c) => c.drivetrain.toLowerCase() === drivetrain.toLowerCase());
      if (generation)  results = results.filter((c) => c.generation?.toLowerCase().includes(generation.toLowerCase()));
      if (minPrice)    results = results.filter((c) => c.averagePrice >= minPrice);
      if (maxPrice)    results = results.filter((c) => c.averagePrice <= maxPrice);
      if (minHorsepower) results = results.filter((c) => c.horsepower >= minHorsepower);
      if (maxHorsepower) results = results.filter((c) => c.horsepower <= maxHorsepower);
      if (minMpg)      results = results.filter((c) => c.mpg !== null && c.mpg !== undefined && c.mpg >= minMpg);
      if (maxMpg)      results = results.filter((c) => c.mpg !== null && c.mpg !== undefined && c.mpg <= maxMpg);
      if (minYear)     results = results.filter((c) => c.yearStart >= minYear);
      if (maxYear)     results = results.filter((c) => c.yearStart <= maxYear);
    }

    switch (sort) {
      case "price-asc":        results.sort((a, b) => a.averagePrice - b.averagePrice); break;
      case "price-desc":       results.sort((a, b) => b.averagePrice - a.averagePrice); break;
      case "horsepower-desc":  results.sort((a, b) => b.horsepower - a.horsepower); break;
      case "mpg-desc":         results.sort((a, b) => (b.mpg ?? 0) - (a.mpg ?? 0)); break;
      case "year-desc":        results.sort((a, b) => b.yearStart - a.yearStart); break;
      case "reliability-desc": results.sort((a, b) => (b.reliabilityRating ?? 0) - (a.reliabilityRating ?? 0)); break;
      case "rating-desc":
      default:                 results.sort((a, b) => b.overallRating - a.overallRating); break;
    }

    return results;
  }

  async getCarById(id: string): Promise<Car | undefined> {
    return this.cars.get(id);
  }

  async getCarsByIds(ids: string[]): Promise<Car[]> {
    return ids.map((id) => this.cars.get(id)).filter((c): c is Car => Boolean(c));
  }

  async createCar(car: InsertCar): Promise<Car> {
    const id = randomUUID();
    const newCar: Car = {
      id,
      make: car.make,
      model: car.model,
      generation: car.generation ?? null,
      trim: car.trim ?? null,
      yearStart: car.yearStart,
      yearEnd: car.yearEnd ?? null,
      engineType: car.engineType,
      engineSize: car.engineSize ?? null,
      horsepower: car.horsepower,
      torque: car.torque,
      fuelType: car.fuelType,
      mpg: car.mpg ?? null,
      co2Emissions: car.co2Emissions ?? null,
      drivetrain: car.drivetrain,
      transmission: car.transmission,
      acceleration: car.acceleration ?? null,
      topSpeed: car.topSpeed ?? null,
      insuranceGroup: car.insuranceGroup ?? null,
      kerbWeight: car.kerbWeight ?? null,
      bootCapacity: car.bootCapacity ?? null,
      averagePrice: car.averagePrice,
      priceMin: car.priceMin ?? null,
      priceMax: car.priceMax ?? null,
      valueScore: car.valueScore,
      annualRoadTax: car.annualRoadTax ?? null,
      estimatedFuelCost: car.estimatedFuelCost ?? null,
      estimatedServiceCost: car.estimatedServiceCost ?? null,
      overallRating: car.overallRating,
      performanceRating: car.performanceRating ?? null,
      reliabilityRating: car.reliabilityRating ?? null,
      runningCostsRating: car.runningCostsRating ?? null,
      equipmentRating: car.equipmentRating ?? null,
      valueRating: car.valueRating ?? null,
      bodyType: car.bodyType,
      imageUrl: car.imageUrl,
      description: car.description ?? null,
      commonIssues: (car.commonIssues as CommonIssue[] | null | undefined) ?? null,
    };
    this.cars.set(id, newCar);
    return newCar;
  }

  async updateCar(id: string, car: InsertCar): Promise<Car | undefined> {
    if (!this.cars.has(id)) return undefined;
    const updated = await this.createCar(car);
    this.cars.delete(updated.id);
    const finalCar = { ...updated, id };
    this.cars.set(id, finalCar);
    return finalCar;
  }

  async deleteCar(id: string): Promise<boolean> {
    return this.cars.delete(id);
  }

  async getManufacturers(): Promise<string[]> {
    const makes = new Set(Array.from(this.cars.values()).map((c) => c.make));
    return Array.from(makes).sort();
  }
}

export const storage = new MemStorage();
