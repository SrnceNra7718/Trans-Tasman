export interface VisaStream {
  id: string;
  country: 'AU' | 'NZ';
  subclassOrCategory: string;
  title: string;
  badge: string;
  pathwayType: 'Direct PR' | 'State Nominated' | 'Regional' | 'Employer' | 'Fast-Track' | 'Temporary';
  overview: string;
  processingTime: string;
  applicationFee: string;
  minPointsOrCriteria: string;
  prEligibility: string;
  keyBenefits: string[];
  inDemandFields: string[];
}

export interface CityHub {
  id: string;
  name: string;
  country: 'AU' | 'NZ';
  stateOrRegion: string;
  lat: number;
  lon: number;
  isAnchor?: boolean;
  role: string;
  population: string;
  annualNominationQuota?: string;
  topPrioritySectors: string[];
  regionalAdvantage?: string;
}

export interface CorridorConnection {
  fromId: string;
  toId: string;
  label: string;
  isTransTasman: boolean;
  flowVolume: 'High' | 'Very High' | 'Strategic';
}

export const CITIES_DATA: CityHub[] = [
  {
    id: 'melbourne',
    name: 'Melbourne',
    country: 'AU',
    stateOrRegion: 'Victoria (VIC)',
    lat: -37.8136,
    lon: 144.9631,
    isAnchor: true,
    role: 'Corridor Anchor & Global Migration Headquarters',
    population: '5.2 Million',
    annualNominationQuota: 'Live in Victoria State Nomination Program',
    topPrioritySectors: ['Health & BioTech', 'Advanced Manufacturing', 'Clean Energy', 'Cyber & AI', 'Civil Engineering'],
    regionalAdvantage: 'World-renowned livability, premier research cluster, fast-tracked Victoria 190 nomination for on-shore graduates.'
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'AU',
    stateOrRegion: 'New South Wales (NSW)',
    lat: -33.8688,
    lon: 151.2093,
    role: 'Financial Capital & Tech Enterprise Node',
    population: '5.4 Million',
    annualNominationQuota: 'NSW Skilled Nominated Allocation',
    topPrioritySectors: ['FinTech & Banking', 'Information Technology', 'Biomedical', 'Infrastructure'],
    regionalAdvantage: 'Highest concentration of multinational APAC HQs and startup venture capital.'
  },
  {
    id: 'brisbane',
    name: 'Brisbane',
    country: 'AU',
    stateOrRegion: 'Queensland (QLD)',
    lat: -27.4698,
    lon: 153.0251,
    role: '2032 Olympic Infrastructure & Clean Energy Gateway',
    population: '2.6 Million',
    annualNominationQuota: 'Migration Queensland Allocation',
    topPrioritySectors: ['Renewable Energy', 'Civil Construction', 'Tourism & Hospitality', 'Agri-Tech'],
    regionalAdvantage: 'Rapid population inflow, Olympic infrastructure investments, sunny sub-tropical lifestyle.'
  },
  {
    id: 'perth',
    name: 'Perth',
    country: 'AU',
    stateOrRegion: 'Western Australia (WA)',
    lat: -31.9505,
    lon: 115.8605,
    role: 'Critical Minerals & Mining Technology Center',
    population: '2.2 Million',
    annualNominationQuota: 'WA State Nominated Migration Program (SNMP)',
    topPrioritySectors: ['Critical Minerals & Lithium', 'Mining Engineering', 'Marine Technology', 'Healthcare'],
    regionalAdvantage: 'Designated regional classification yielding 5 extra PR points and reduced employment contract barriers.'
  },
  {
    id: 'adelaide',
    name: 'Adelaide',
    country: 'AU',
    stateOrRegion: 'South Australia (SA)',
    lat: -34.9285,
    lon: 138.6007,
    role: 'Defense, Space & Advanced Robotics Hub',
    population: '1.4 Million',
    annualNominationQuota: 'Skilled & Business Migration SA',
    topPrioritySectors: ['Naval Shipbuilding', 'Space Systems (Australian Space Agency)', 'Cybersecurity', 'Wine Tech'],
    regionalAdvantage: 'Full regional status: access to 491/494 visas with 5 additional GSM points and lower cost of living.'
  },
  {
    id: 'hobart',
    name: 'Hobart',
    country: 'AU',
    stateOrRegion: 'Tasmania (TAS)',
    lat: -42.8821,
    lon: 147.3272,
    role: 'Maritime, Antarctic Science & Boutique Agri-Tech',
    population: '250,000',
    annualNominationQuota: 'Migration Tasmania Allocation',
    topPrioritySectors: ['Antarctic Research', 'Aquaculture', 'Renewable Hydro', 'Eco-Tourism'],
    regionalAdvantage: 'Dedicated Tasmanian Graduate and Established Resident pathways with generous state sponsorship quotas.'
  },
  {
    id: 'canberra',
    name: 'Canberra',
    country: 'AU',
    stateOrRegion: 'Australian Capital Territory (ACT)',
    lat: -35.2809,
    lon: 149.1300,
    role: 'Federal Government & Cyber Intelligence Precinct',
    population: '460,000',
    annualNominationQuota: 'ACT Matrix Nomination System',
    topPrioritySectors: ['Public Policy', 'Defense Cyber Operations', 'Data Analytics', 'Space Sciences'],
    regionalAdvantage: 'Distinct ACT Matrix points ranking system giving strong advantage to on-shore ACT residents.'
  },
  {
    id: 'darwin',
    name: 'Darwin',
    country: 'AU',
    stateOrRegion: 'Northern Territory (NT)',
    lat: -12.4634,
    lon: 130.8456,
    role: 'Northern Strategic Gateway & Energy Hub',
    population: '150,000',
    annualNominationQuota: 'NT DAMA Concession Agreement',
    topPrioritySectors: ['Liquefied Gas & Hydrogen', 'Defense Logistics', 'Indigenous Health', 'Tropical Agriculture'],
    regionalAdvantage: 'Designated Area Migration Agreement (DAMA) offering English and salary concessions.'
  },
  {
    id: 'auckland',
    name: 'Auckland',
    country: 'NZ',
    stateOrRegion: 'North Island (Auckland Region)',
    lat: -36.8485,
    lon: 174.7633,
    role: 'New Zealand Economic Capital & Trans-Tasman Bridgehead',
    population: '1.7 Million',
    annualNominationQuota: 'Green List Tier 1 & SMC Quota',
    topPrioritySectors: ['Software Engineering', 'Biomedical Innovation', 'Logistics & Trade', 'Education'],
    regionalAdvantage: 'Direct Trans-Tasman flights connecting to Melbourne in under 3.5 hours.'
  },
  {
    id: 'wellington',
    name: 'Wellington',
    country: 'NZ',
    stateOrRegion: 'North Island (Wellington Region)',
    lat: -41.2865,
    lon: 174.7762,
    role: 'New Zealand Government & Creative Tech Capital',
    population: '420,000',
    annualNominationQuota: 'SMC & Public Sector Skilled Stream',
    topPrioritySectors: ['Film & Digital FX (Wētā FX)', 'GovTech & Policy', 'Clean Energy', 'Oceanography'],
    regionalAdvantage: 'High median salaries and dense concentration of creative and technology studios.'
  },
  {
    id: 'christchurch',
    name: 'Christchurch',
    country: 'NZ',
    stateOrRegion: 'South Island (Canterbury Region)',
    lat: -43.5321,
    lon: 172.6362,
    role: 'South Island Aerospace & Agri-Tech Innovator',
    population: '390,000',
    annualNominationQuota: 'Canterbury Regional Skilled Stream',
    topPrioritySectors: ['Aerospace & Rocket Testing', 'AgriTech & Food Innovation', 'Precision Manufacturing', 'Civil Reconstruction'],
    regionalAdvantage: 'Fast-growing tech ecosystem with affordable housing and high quality of life.'
  }
];

export interface GlobalOriginHub {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  lat: number;
  lon: number;
  region: 'Americas' | 'Europe' | 'Asia' | 'Middle East' | 'Africa';
  targetDestination: 'AU' | 'NZ' | 'Both';
  targetCityId: string;
  primaryTalentStream: string;
  keyVisas: string[];
  annualApplicantsEstimate: string;
  color: string;
}

export interface GlobalMigrationArc {
  fromHubId: string;
  toCityId: string;
  label: string;
  talentTrack: string;
  volume: 'High' | 'Strategic' | 'Priority';
}

export const GLOBAL_ORIGIN_HUBS: GlobalOriginHub[] = [
  // --- UNITED KINGDOM & IRELAND ---
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    countryCode: 'GB',
    lat: 51.5074,
    lon: -0.1278,
    region: 'Europe',
    targetDestination: 'Both',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Financial Tech, Senior Medical Consultants & Corporate Law',
    keyVisas: ['Subclass 189', 'Subclass 190 (Victoria)', 'NZ Straight to Residence'],
    annualApplicantsEstimate: '18,500+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'manchester',
    name: 'Manchester',
    country: 'United Kingdom',
    countryCode: 'GB',
    lat: 53.4808,
    lon: -2.2426,
    region: 'Europe',
    targetDestination: 'AU',
    targetCityId: 'brisbane',
    primaryTalentStream: 'Advanced Materials, Bioengineering & Rail Infrastructure',
    keyVisas: ['Subclass 189', 'Queensland 190 Nomination'],
    annualApplicantsEstimate: '6,200+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'dublin',
    name: 'Dublin',
    country: 'Ireland',
    countryCode: 'IE',
    lat: 53.3498,
    lon: -6.2603,
    region: 'Europe',
    targetDestination: 'AU',
    targetCityId: 'perth',
    primaryTalentStream: 'Structural Engineering, Commercial Construction & Cloud Architecture',
    keyVisas: ['Subclass 189', 'WA State Nomination 190', 'Subclass 482 TSS'],
    annualApplicantsEstimate: '11,200+ Qualified Applicants',
    color: '#34d399'
  },

  // --- WESTERN & CENTRAL EUROPE ---
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    countryCode: 'FR',
    lat: 48.8566,
    lon: 2.3522,
    region: 'Europe',
    targetDestination: 'AU',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Aerospace Engineering, Luxury Brand Strategy & AI Research',
    keyVisas: ['Global Talent Subclass 858', 'Victoria 190 Stream'],
    annualApplicantsEstimate: '7,800+ Qualified Applicants',
    color: '#60a5fa'
  },
  {
    id: 'frankfurt',
    name: 'Frankfurt',
    country: 'Germany',
    countryCode: 'DE',
    lat: 50.1109,
    lon: 8.6821,
    region: 'Europe',
    targetDestination: 'AU',
    targetCityId: 'sydney',
    primaryTalentStream: 'Clean Energy Engineering, Industrial Robotics & Bio-Pharma',
    keyVisas: ['Subclass 189', 'NSW 190 Nomination', 'Global Talent Stream'],
    annualApplicantsEstimate: '8,400+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'berlin',
    name: 'Berlin',
    country: 'Germany',
    countryCode: 'DE',
    lat: 52.5200,
    lon: 13.4050,
    region: 'Europe',
    targetDestination: 'NZ',
    targetCityId: 'auckland',
    primaryTalentStream: 'Renewable Tech, Open-Source Security & Creative Media',
    keyVisas: ['NZ Green List Tier 1', 'NZ Skilled Migrant Category'],
    annualApplicantsEstimate: '5,900+ Qualified Applicants',
    color: '#34d399'
  },
  {
    id: 'amsterdam',
    name: 'Amsterdam',
    country: 'Netherlands',
    countryCode: 'NL',
    lat: 52.3676,
    lon: 4.9041,
    region: 'Europe',
    targetDestination: 'AU',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Water Resources, Maritime Engineering & FinTech Algorithms',
    keyVisas: ['Subclass 189', 'Victoria 190 Live in VIC'],
    annualApplicantsEstimate: '6,400+ Qualified Applicants',
    color: '#fbbf24'
  },
  {
    id: 'zurich',
    name: 'Zurich',
    country: 'Switzerland',
    countryCode: 'CH',
    lat: 47.3769,
    lon: 8.5417,
    region: 'Europe',
    targetDestination: 'AU',
    targetCityId: 'sydney',
    primaryTalentStream: 'Precision Robotics, Wealth Management & Biotech Analytics',
    keyVisas: ['Global Talent Subclass 858', 'Subclass 186 ENS'],
    annualApplicantsEstimate: '4,500+ Qualified Applicants',
    color: '#38bdf8'
  },

  // --- SOUTHERN & NORTHERN EUROPE ---
  {
    id: 'madrid',
    name: 'Madrid',
    country: 'Spain',
    countryCode: 'ES',
    lat: 40.4168,
    lon: -3.7038,
    region: 'Europe',
    targetDestination: 'AU',
    targetCityId: 'adelaide',
    primaryTalentStream: 'Solar Thermal Engineering, High-Speed Rail & Agri-Tech',
    keyVisas: ['Subclass 491 Regional', 'South Australia 190'],
    annualApplicantsEstimate: '5,300+ Qualified Applicants',
    color: '#f97316'
  },
  {
    id: 'rome',
    name: 'Rome',
    country: 'Italy',
    countryCode: 'IT',
    lat: 41.9028,
    lon: 12.4964,
    region: 'Europe',
    targetDestination: 'AU',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Architecture, Civil Infrastructure & Medical Specialists',
    keyVisas: ['Subclass 189', 'Victoria 190 Stream'],
    annualApplicantsEstimate: '5,700+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'stockholm',
    name: 'Stockholm',
    country: 'Sweden',
    countryCode: 'SE',
    lat: 59.3293,
    lon: 18.0686,
    region: 'Europe',
    targetDestination: 'NZ',
    targetCityId: 'christchurch',
    primaryTalentStream: 'Cleantech Systems, Geothermal Ecology & Heavy Electrification',
    keyVisas: ['NZ Green List Tier 1', 'NZ Skilled Migrant Category'],
    annualApplicantsEstimate: '3,800+ Qualified Applicants',
    color: '#10b981'
  },
  {
    id: 'warsaw',
    name: 'Warsaw',
    country: 'Poland',
    countryCode: 'PL',
    lat: 52.2297,
    lon: 21.0122,
    region: 'Europe',
    targetDestination: 'AU',
    targetCityId: 'perth',
    primaryTalentStream: 'Backend Engineering, Cybersecurity & Electrical Grid Systems',
    keyVisas: ['Subclass 189', 'WA 190 Nomination'],
    annualApplicantsEstimate: '4,900+ Qualified Applicants',
    color: '#38bdf8'
  },

  // --- MIDDLE EAST ---
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    lat: 25.2048,
    lon: 55.2708,
    region: 'Middle East',
    targetDestination: 'Both',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Commercial Aviation, Megaproject Project Management & Global FinTech',
    keyVisas: ['Subclass 189', 'Victoria 190 Nomination', 'NZ SMC 6-Point'],
    annualApplicantsEstimate: '17,500+ Qualified Applicants',
    color: '#fbbf24'
  },
  {
    id: 'doha',
    name: 'Doha',
    country: 'Qatar',
    countryCode: 'QA',
    lat: 25.2854,
    lon: 51.5310,
    region: 'Middle East',
    targetDestination: 'AU',
    targetCityId: 'sydney',
    primaryTalentStream: 'LNG Processing, Petroleum Reservoir Engineering & Logistics',
    keyVisas: ['Subclass 186 ENS', 'Subclass 189 GSM'],
    annualApplicantsEstimate: '4,800+ Qualified Applicants',
    color: '#fbbf24'
  },
  {
    id: 'riyadh',
    name: 'Riyadh',
    country: 'Saudi Arabia',
    countryCode: 'SA',
    lat: 24.7136,
    lon: 46.6753,
    region: 'Middle East',
    targetDestination: 'AU',
    targetCityId: 'perth',
    primaryTalentStream: 'Desalination Technology, Hydrogen Energy & Mining Geology',
    keyVisas: ['WA 190 Nomination', 'Subclass 189'],
    annualApplicantsEstimate: '4,200+ Qualified Applicants',
    color: '#eab308'
  },
  {
    id: 'istanbul',
    name: 'Istanbul',
    country: 'Turkey',
    countryCode: 'TR',
    lat: 41.0082,
    lon: 28.9784,
    region: 'Middle East',
    targetDestination: 'AU',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Civil Construction, Biomedical Engineering & Supply Chain',
    keyVisas: ['Subclass 189', 'Victoria 190 Nomination'],
    annualApplicantsEstimate: '6,100+ Qualified Applicants',
    color: '#f97316'
  },

  // --- SOUTH ASIA ---
  {
    id: 'new-delhi',
    name: 'New Delhi',
    country: 'India',
    countryCode: 'IN',
    lat: 28.6139,
    lon: 77.2090,
    region: 'Asia',
    targetDestination: 'Both',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Cloud Architecture, Cybersecurity, AI/ML & Telecommunications',
    keyVisas: ['Subclass 189 Skilled Independent', 'Victoria 190 Live in VIC', 'NZ Skilled Migrant Category'],
    annualApplicantsEstimate: '48,000+ Qualified Applicants',
    color: '#f59e0b'
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    country: 'India',
    countryCode: 'IN',
    lat: 19.0760,
    lon: 72.8777,
    region: 'Asia',
    targetDestination: 'AU',
    targetCityId: 'sydney',
    primaryTalentStream: 'Investment Banking, Quantitative Analytics & Pharmaceutical R&D',
    keyVisas: ['Subclass 189', 'NSW 190 Allocation'],
    annualApplicantsEstimate: '32,000+ Qualified Applicants',
    color: '#f59e0b'
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    country: 'India',
    countryCode: 'IN',
    lat: 12.9716,
    lon: 77.5946,
    region: 'Asia',
    targetDestination: 'Both',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Silicon Engineering, DeepTech Startups & Autonomous Systems',
    keyVisas: ['Global Talent Subclass 858', 'Subclass 189', 'NZ Green List Tier 1'],
    annualApplicantsEstimate: '36,000+ Qualified Applicants',
    color: '#f59e0b'
  },
  {
    id: 'colombo',
    name: 'Colombo',
    country: 'Sri Lanka',
    countryCode: 'LK',
    lat: 6.9271,
    lon: 79.8612,
    region: 'Asia',
    targetDestination: 'Both',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Chartered Accounting, Nursing Specialists & Civil Construction',
    keyVisas: ['Subclass 190 Victoria', 'Subclass 491 Regional', 'NZ SMC'],
    annualApplicantsEstimate: '12,500+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'dhaka',
    name: 'Dhaka',
    country: 'Bangladesh',
    countryCode: 'BD',
    lat: 23.8103,
    lon: 90.4125,
    region: 'Asia',
    targetDestination: 'AU',
    targetCityId: 'brisbane',
    primaryTalentStream: 'Public Health, Software Development & Structural Engineering',
    keyVisas: ['Subclass 189', 'Queensland 190 Stream'],
    annualApplicantsEstimate: '9,800+ Qualified Applicants',
    color: '#10b981'
  },

  // --- EAST & SOUTHEAST ASIA ---
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    countryCode: 'SG',
    lat: 1.3521,
    lon: 103.8198,
    region: 'Asia',
    targetDestination: 'Both',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Venture Capital, Maritime Supply Chain & Data Engineering',
    keyVisas: ['Subclass 189', 'Victoria 190 Nomination', 'NZ Green List Tier 1'],
    annualApplicantsEstimate: '9,800+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'kuala-lumpur',
    name: 'Kuala Lumpur',
    country: 'Malaysia',
    countryCode: 'MY',
    lat: 3.1390,
    lon: 101.6869,
    region: 'Asia',
    targetDestination: 'AU',
    targetCityId: 'perth',
    primaryTalentStream: 'Offshore Energy, Petrochemicals, Accounting & Allied Health',
    keyVisas: ['Subclass 189', 'WA 190 SNMP', 'Subclass 186'],
    annualApplicantsEstimate: '14,200+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'jakarta',
    name: 'Jakarta',
    country: 'Indonesia',
    countryCode: 'ID',
    lat: -6.2088,
    lon: 106.8456,
    region: 'Asia',
    targetDestination: 'AU',
    targetCityId: 'perth',
    primaryTalentStream: 'Renewable Power, Nickel Battery Tech & Civil Surveying',
    keyVisas: ['Subclass 189', 'WA SNMP Priority'],
    annualApplicantsEstimate: '11,000+ Qualified Applicants',
    color: '#ef4444'
  },
  {
    id: 'manila',
    name: 'Manila',
    country: 'Philippines',
    countryCode: 'PH',
    lat: 14.5995,
    lon: 120.9842,
    region: 'Asia',
    targetDestination: 'Both',
    targetCityId: 'auckland',
    primaryTalentStream: 'Registered Nurses, Allied Health, Electrical & Mechanical Trades',
    keyVisas: ['NZ Green List Tier 1 (Fast-Track PR)', 'AU Subclass 190 Healthcare Stream'],
    annualApplicantsEstimate: '26,000+ Qualified Applicants',
    color: '#ec4899'
  },
  {
    id: 'bangkok',
    name: 'Bangkok',
    country: 'Thailand',
    countryCode: 'TH',
    lat: 13.7563,
    lon: 100.5018,
    region: 'Asia',
    targetDestination: 'AU',
    targetCityId: 'sydney',
    primaryTalentStream: 'Hospitality Management, Agricultural Processing & Bio-Engineering',
    keyVisas: ['Subclass 190', 'Subclass 491 Regional'],
    annualApplicantsEstimate: '7,600+ Qualified Applicants',
    color: '#f59e0b'
  },
  {
    id: 'ho-chi-minh-city',
    name: 'Ho Chi Minh City',
    country: 'Vietnam',
    countryCode: 'VN',
    lat: 10.8231,
    lon: 106.6297,
    region: 'Asia',
    targetDestination: 'AU',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Semiconductor Fabrication, Embedded Firmware & E-Commerce',
    keyVisas: ['Subclass 189', 'Victoria 190 Stream'],
    annualApplicantsEstimate: '13,400+ Qualified Applicants',
    color: '#ef4444'
  },
  {
    id: 'hong-kong',
    name: 'Hong Kong',
    country: 'Hong Kong',
    countryCode: 'HK',
    lat: 22.3193,
    lon: 114.1694,
    region: 'Asia',
    targetDestination: 'AU',
    targetCityId: 'sydney',
    primaryTalentStream: 'International Finance, Legal Practice, Education & Asset Management',
    keyVisas: ['Subclass 189 (Dedicated HK Stream)', 'Subclass 191 Permanent Residence'],
    annualApplicantsEstimate: '14,000+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'shanghai',
    name: 'Shanghai',
    country: 'China',
    countryCode: 'CN',
    lat: 31.2304,
    lon: 121.4737,
    region: 'Asia',
    targetDestination: 'AU',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Automotive Electrification, AI Robotics & Quantitative Finance',
    keyVisas: ['Subclass 189', 'Victoria 190 Nomination', 'Global Talent Subclass 858'],
    annualApplicantsEstimate: '22,000+ Qualified Applicants',
    color: '#ef4444'
  },
  {
    id: 'beijing',
    name: 'Beijing',
    country: 'China',
    countryCode: 'CN',
    lat: 39.9042,
    lon: 116.4074,
    region: 'Asia',
    targetDestination: 'AU',
    targetCityId: 'sydney',
    primaryTalentStream: 'Academic Research, Quantum Computing & Energy Grid Modernization',
    keyVisas: ['Subclass 858 Global Talent', 'Subclass 189'],
    annualApplicantsEstimate: '19,500+ Qualified Applicants',
    color: '#ef4444'
  },
  {
    id: 'taipei',
    name: 'Taipei',
    country: 'Taiwan',
    countryCode: 'TW',
    lat: 25.0330,
    lon: 121.5654,
    region: 'Asia',
    targetDestination: 'AU',
    targetCityId: 'brisbane',
    primaryTalentStream: 'Microchip Design, Nanotechnology & Precision Hardware',
    keyVisas: ['Subclass 189', 'Queensland 190 Nomination'],
    annualApplicantsEstimate: '8,200+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'seoul',
    name: 'Seoul',
    country: 'South Korea',
    countryCode: 'KR',
    lat: 37.5665,
    lon: 126.9780,
    region: 'Asia',
    targetDestination: 'Both',
    targetCityId: 'brisbane',
    primaryTalentStream: 'EV Battery Chemistry, Semiconductor R&D & Advanced Robotics',
    keyVisas: ['Subclass 189', 'Queensland 190 Stream', 'NZ Straight to Residence'],
    annualApplicantsEstimate: '10,500+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    countryCode: 'JP',
    lat: 35.6762,
    lon: 139.6503,
    region: 'Asia',
    targetDestination: 'Both',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Clean Hydrogen Systems, Mechatronics, Cyber Systems & Quantum Physics',
    keyVisas: ['Global Talent Subclass 858', 'Victoria 190 Priority', 'NZ Green List Tier 1'],
    annualApplicantsEstimate: '7,900+ Qualified Applicants',
    color: '#a855f7'
  },

  // --- NORTH AMERICA ---
  {
    id: 'new-york',
    name: 'New York',
    country: 'United States',
    countryCode: 'US',
    lat: 40.7128,
    lon: -74.0060,
    region: 'Americas',
    targetDestination: 'AU',
    targetCityId: 'sydney',
    primaryTalentStream: 'Wall Street Quantitative Finance, Global Enterprise Law & Media',
    keyVisas: ['Subclass 189', 'NSW 190 Stream', 'Global Talent Subclass 858'],
    annualApplicantsEstimate: '14,800+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'san-francisco',
    name: 'San Francisco',
    country: 'United States',
    countryCode: 'US',
    lat: 37.7749,
    lon: -122.4194,
    region: 'Americas',
    targetDestination: 'Both',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Generative AI Research, Autonomous Vehicles & Venture Ecosystems',
    keyVisas: ['Global Talent Subclass 858', 'Victoria 190 Stream', 'NZ Active Investor Plus'],
    annualApplicantsEstimate: '16,200+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    country: 'United States',
    countryCode: 'US',
    lat: 34.0522,
    lon: -118.2437,
    region: 'Americas',
    targetDestination: 'NZ',
    targetCityId: 'wellington',
    primaryTalentStream: 'Film VFX Production, Digital Creative Media & Interactive Tech',
    keyVisas: ['NZ Green List Tier 1', 'NZ Skilled Migrant Category'],
    annualApplicantsEstimate: '9,400+ Qualified Applicants',
    color: '#10b981'
  },
  {
    id: 'chicago',
    name: 'Chicago',
    country: 'United States',
    countryCode: 'US',
    lat: 41.8781,
    lon: -87.6298,
    region: 'Americas',
    targetDestination: 'AU',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Commodities Derivatives, Bio-Pharma & Industrial Logistics',
    keyVisas: ['Subclass 189', 'Victoria 190 Live in VIC'],
    annualApplicantsEstimate: '7,100+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'toronto',
    name: 'Toronto',
    country: 'Canada',
    countryCode: 'CA',
    lat: 43.6532,
    lon: -79.3832,
    region: 'Americas',
    targetDestination: 'AU',
    targetCityId: 'melbourne',
    primaryTalentStream: 'BioTech Clinical Trials, Banking Compliance & Health Informatics',
    keyVisas: ['Subclass 189', 'Victoria 190 Nomination'],
    annualApplicantsEstimate: '10,400+ Qualified Applicants',
    color: '#ef4444'
  },
  {
    id: 'vancouver',
    name: 'Vancouver',
    country: 'Canada',
    countryCode: 'CA',
    lat: 49.2827,
    lon: -123.1207,
    region: 'Americas',
    targetDestination: 'NZ',
    targetCityId: 'auckland',
    primaryTalentStream: 'Clean Marine Technology, Sustainable Forestry & Animation',
    keyVisas: ['NZ Green List Tier 1', 'NZ Skilled Migrant Category'],
    annualApplicantsEstimate: '8,600+ Qualified Applicants',
    color: '#10b981'
  },
  {
    id: 'mexico-city',
    name: 'Mexico City',
    country: 'Mexico',
    countryCode: 'MX',
    lat: 19.4326,
    lon: -99.1332,
    region: 'Americas',
    targetDestination: 'AU',
    targetCityId: 'adelaide',
    primaryTalentStream: 'Mining Engineering, Industrial Automation & Renewable Solar',
    keyVisas: ['Subclass 491 Regional', 'South Australia 190'],
    annualApplicantsEstimate: '5,800+ Qualified Applicants',
    color: '#f59e0b'
  },

  // --- SOUTH AMERICA ---
  {
    id: 'sao-paulo',
    name: 'São Paulo',
    country: 'Brazil',
    countryCode: 'BR',
    lat: -23.5505,
    lon: -46.6333,
    region: 'Americas',
    targetDestination: 'AU',
    targetCityId: 'sydney',
    primaryTalentStream: 'Aerospace Engineering (Embraer cluster), Agribusiness & FinTech',
    keyVisas: ['Subclass 189', 'Subclass 190 NSW'],
    annualApplicantsEstimate: '8,900+ Qualified Applicants',
    color: '#eab308'
  },
  {
    id: 'buenos-aires',
    name: 'Buenos Aires',
    country: 'Argentina',
    countryCode: 'AR',
    lat: -34.6037,
    lon: -58.3816,
    region: 'Americas',
    targetDestination: 'AU',
    targetCityId: 'melbourne',
    primaryTalentStream: 'Data Science, Veterinary Science & Software Development',
    keyVisas: ['Subclass 189', 'Victoria 190 Nomination'],
    annualApplicantsEstimate: '6,700+ Qualified Applicants',
    color: '#38bdf8'
  },
  {
    id: 'santiago',
    name: 'Santiago',
    country: 'Chile',
    countryCode: 'CL',
    lat: -33.4489,
    lon: -70.6693,
    region: 'Americas',
    targetDestination: 'NZ',
    targetCityId: 'auckland',
    primaryTalentStream: 'Geothermal Energy, Seismic Structural Design & Viticulture',
    keyVisas: ['NZ Green List Tier 1', 'NZ Skilled Migrant Category'],
    annualApplicantsEstimate: '4,900+ Qualified Applicants',
    color: '#06b6d4'
  },

  // --- AFRICA ---
  {
    id: 'johannesburg',
    name: 'Johannesburg',
    country: 'South Africa',
    countryCode: 'ZA',
    lat: -26.2041,
    lon: 28.0473,
    region: 'Africa',
    targetDestination: 'AU',
    targetCityId: 'perth',
    primaryTalentStream: 'Deep-Vein Mining Geology, Metallurgical Engineering & Critical Care Medicine',
    keyVisas: ['Subclass 189', 'WA 190 Nomination', 'Subclass 491 Regional'],
    annualApplicantsEstimate: '19,800+ Qualified Applicants',
    color: '#f59e0b'
  },
  {
    id: 'cape-town',
    name: 'Cape Town',
    country: 'South Africa',
    countryCode: 'ZA',
    lat: -33.9249,
    lon: 18.4241,
    region: 'Africa',
    targetDestination: 'NZ',
    targetCityId: 'auckland',
    primaryTalentStream: 'Medical Specialists, Veterinary Surgeons & Tech Product Architects',
    keyVisas: ['NZ Straight to Residence (Green List Tier 1)', 'NZ SMC'],
    annualApplicantsEstimate: '11,200+ Qualified Applicants',
    color: '#10b981'
  },
  {
    id: 'nairobi',
    name: 'Nairobi',
    country: 'Kenya',
    countryCode: 'KE',
    lat: -1.2921,
    lon: 36.8219,
    region: 'Africa',
    targetDestination: 'AU',
    targetCityId: 'adelaide',
    primaryTalentStream: 'AgriTech Innovation, Mobile Payments & Solar Off-Grid Engineering',
    keyVisas: ['Subclass 491 Regional', 'South Australia 190'],
    annualApplicantsEstimate: '7,400+ Qualified Applicants',
    color: '#10b981'
  },
  {
    id: 'cairo',
    name: 'Cairo',
    country: 'Egypt',
    countryCode: 'EG',
    lat: 30.0444,
    lon: 31.2357,
    region: 'Africa',
    targetDestination: 'AU',
    targetCityId: 'sydney',
    primaryTalentStream: 'Civil Structural Engineering, Petrochemical Refining & Cardiology',
    keyVisas: ['Subclass 189', 'NSW 190 Nomination'],
    annualApplicantsEstimate: '8,600+ Qualified Applicants',
    color: '#fbbf24'
  },
  {
    id: 'lagos',
    name: 'Lagos',
    country: 'Nigeria',
    countryCode: 'NG',
    lat: 6.5244,
    lon: 3.3792,
    region: 'Africa',
    targetDestination: 'AU',
    targetCityId: 'melbourne',
    primaryTalentStream: 'FinTech Engineering, Petroleum Geophysics & Nursing Specialists',
    keyVisas: ['Subclass 189', 'Victoria 190 Live in VIC'],
    annualApplicantsEstimate: '15,200+ Qualified Applicants',
    color: '#10b981'
  }
];

export const GLOBAL_MIGRATION_ARCS: GlobalMigrationArc[] = [
  // UK & Ireland Arcs
  { fromHubId: 'london', toCityId: 'melbourne', label: 'London → Melbourne Anchor (Direct GSM Stream)', talentTrack: 'FinTech & Medicine', volume: 'High' },
  { fromHubId: 'manchester', toCityId: 'brisbane', label: 'Manchester → Brisbane Olympic Infrastructure', talentTrack: 'Rail & Engineering', volume: 'High' },
  { fromHubId: 'dublin', toCityId: 'perth', label: 'Dublin → Perth Construction & Tech Corridor', talentTrack: 'Civil & Construction', volume: 'High' },

  // Western & Northern Europe Arcs
  { fromHubId: 'paris', toCityId: 'melbourne', label: 'Paris → Melbourne Advanced Aerospace Stream', talentTrack: 'Aerospace & AI', volume: 'Strategic' },
  { fromHubId: 'frankfurt', toCityId: 'sydney', label: 'Frankfurt → Sydney Green Tech Stream', talentTrack: 'Clean Energy & Robotics', volume: 'Strategic' },
  { fromHubId: 'berlin', toCityId: 'auckland', label: 'Berlin → Auckland CleanTech & Open Source Link', talentTrack: 'Green Tech & Software', volume: 'Strategic' },
  { fromHubId: 'amsterdam', toCityId: 'melbourne', label: 'Amsterdam → Melbourne Water & Maritime Channel', talentTrack: 'Maritime & FinTech', volume: 'Strategic' },
  { fromHubId: 'zurich', toCityId: 'sydney', label: 'Zurich → Sydney Precision Tech & Banking Arc', talentTrack: 'Precision Biotech & Quant', volume: 'Strategic' },
  { fromHubId: 'madrid', toCityId: 'adelaide', label: 'Madrid → Adelaide Solar & AgriTech Bridge', talentTrack: 'Renewables & AgriTech', volume: 'Priority' },
  { fromHubId: 'rome', toCityId: 'melbourne', label: 'Rome → Melbourne Architecture & Medical Channel', talentTrack: 'Design & Medicine', volume: 'High' },
  { fromHubId: 'stockholm', toCityId: 'christchurch', label: 'Stockholm → Christchurch Alpine Geothermal Link', talentTrack: 'Cleantech & Forestry', volume: 'Priority' },
  { fromHubId: 'warsaw', toCityId: 'perth', label: 'Warsaw → Perth Cybersecurity & Power Grid Stream', talentTrack: 'Cybersecurity & Grid', volume: 'Priority' },

  // Middle East Arcs
  { fromHubId: 'dubai', toCityId: 'melbourne', label: 'Dubai → Melbourne Executive Flight Corridor', talentTrack: 'Aviation & Global Finance', volume: 'High' },
  { fromHubId: 'doha', toCityId: 'sydney', label: 'Doha → Sydney Energy & Infrastructure Link', talentTrack: 'LNG & Engineering', volume: 'Strategic' },
  { fromHubId: 'riyadh', toCityId: 'perth', label: 'Riyadh → Perth Mining & Desalination Arc', talentTrack: 'Hydrogen & Geology', volume: 'Priority' },
  { fromHubId: 'istanbul', toCityId: 'melbourne', label: 'Istanbul → Melbourne Engineering Channel', talentTrack: 'Civil & Bioengineering', volume: 'Priority' },

  // South Asia Arcs
  { fromHubId: 'new-delhi', toCityId: 'melbourne', label: 'New Delhi → Melbourne Global Tech Bridge', talentTrack: 'Cloud Architecture & AI', volume: 'High' },
  { fromHubId: 'mumbai', toCityId: 'sydney', label: 'Mumbai → Sydney Banking & Quant Stream', talentTrack: 'FinTech & Analytics', volume: 'High' },
  { fromHubId: 'bengaluru', toCityId: 'melbourne', label: 'Bengaluru → Melbourne DeepTech Channel', talentTrack: 'Semiconductors & DeepTech', volume: 'High' },
  { fromHubId: 'colombo', toCityId: 'melbourne', label: 'Colombo → Melbourne Healthcare & Accounting Arc', talentTrack: 'Healthcare & Finance', volume: 'High' },
  { fromHubId: 'dhaka', toCityId: 'brisbane', label: 'Dhaka → Brisbane Structural Engineering Link', talentTrack: 'Civil & Public Health', volume: 'Priority' },

  // East & Southeast Asia Arcs
  { fromHubId: 'singapore', toCityId: 'melbourne', label: 'Singapore → Melbourne Innovation Channel', talentTrack: 'Venture & Logistics', volume: 'High' },
  { fromHubId: 'kuala-lumpur', toCityId: 'perth', label: 'Kuala Lumpur → Perth Energy & Accounting Link', talentTrack: 'Petrochemical & Health', volume: 'High' },
  { fromHubId: 'jakarta', toCityId: 'perth', label: 'Jakarta → Perth Battery Minerals Channel', talentTrack: 'Nickel Tech & Surveying', volume: 'High' },
  { fromHubId: 'manila', toCityId: 'auckland', label: 'Manila → Auckland Healthcare Gateway', talentTrack: 'Nursing & Allied Health', volume: 'High' },
  { fromHubId: 'bangkok', toCityId: 'sydney', label: 'Bangkok → Sydney Bio-Agri Channel', talentTrack: 'AgriTech & Hospitality', volume: 'Priority' },
  { fromHubId: 'ho-chi-minh-city', toCityId: 'melbourne', label: 'Ho Chi Minh City → Melbourne Hardware Corridor', talentTrack: 'Semiconductors & Tech', volume: 'High' },
  { fromHubId: 'hong-kong', toCityId: 'sydney', label: 'Hong Kong → Sydney Capital Link', talentTrack: 'Banking & Compliance', volume: 'High' },
  { fromHubId: 'shanghai', toCityId: 'melbourne', label: 'Shanghai → Melbourne Advanced Robotics Stream', talentTrack: 'Robotics & EV Chemistry', volume: 'High' },
  { fromHubId: 'beijing', toCityId: 'sydney', label: 'Beijing → Sydney Quantum & Academic Bridge', talentTrack: 'Quantum & Physics', volume: 'Strategic' },
  { fromHubId: 'taipei', toCityId: 'brisbane', label: 'Taipei → Brisbane Microelectronics Corridor', talentTrack: 'Semiconductors & Hardware', volume: 'Strategic' },
  { fromHubId: 'seoul', toCityId: 'brisbane', label: 'Seoul → Brisbane Clean Energy & EV Link', talentTrack: 'EV Battery & Robotics', volume: 'Strategic' },
  { fromHubId: 'tokyo', toCityId: 'melbourne', label: 'Tokyo → Melbourne Future Hydrogen Stream', talentTrack: 'Clean Hydrogen & Mechatronics', volume: 'Strategic' },

  // North America Arcs
  { fromHubId: 'new-york', toCityId: 'sydney', label: 'New York → Sydney Trans-Pacific Finance Corridor', talentTrack: 'Quant & Corporate Law', volume: 'High' },
  { fromHubId: 'san-francisco', toCityId: 'melbourne', label: 'Silicon Valley → Melbourne DeepTech Channel', talentTrack: 'AI & Quantum Computing', volume: 'High' },
  { fromHubId: 'los-angeles', toCityId: 'wellington', label: 'Los Angeles → Wellington Creative Pacific Link', talentTrack: 'VFX & Screen Production', volume: 'High' },
  { fromHubId: 'chicago', toCityId: 'melbourne', label: 'Chicago → Melbourne Health Sciences Arc', talentTrack: 'Bio-Pharma & Commodities', volume: 'Strategic' },
  { fromHubId: 'toronto', toCityId: 'melbourne', label: 'Toronto → Melbourne Life Sciences Arc', talentTrack: 'BioTech & Health Data', volume: 'High' },
  { fromHubId: 'vancouver', toCityId: 'auckland', label: 'Vancouver → Auckland Pacific Marine Corridor', talentTrack: 'Oceanography & Tech', volume: 'Strategic' },
  { fromHubId: 'mexico-city', toCityId: 'adelaide', label: 'Mexico City → Adelaide Mining Automation Stream', talentTrack: 'Mining & Solar Energy', volume: 'Priority' },

  // South America Arcs
  { fromHubId: 'sao-paulo', toCityId: 'sydney', label: 'São Paulo → Sydney Aerospace & Agribusiness Stream', talentTrack: 'Aerospace & FinTech', volume: 'Priority' },
  { fromHubId: 'buenos-aires', toCityId: 'melbourne', label: 'Buenos Aires → Melbourne Data & Veterinary Arc', talentTrack: 'Data Science & Agronomy', volume: 'Priority' },
  { fromHubId: 'santiago', toCityId: 'auckland', label: 'Santiago → Auckland Southern Trans-Pacific Arc', talentTrack: 'Geothermal & AgriTech', volume: 'Priority' },

  // Africa Arcs
  { fromHubId: 'johannesburg', toCityId: 'perth', label: 'Johannesburg → Perth Mining & Medicine Arc', talentTrack: 'Mining Tech & Medicine', volume: 'High' },
  { fromHubId: 'cape-town', toCityId: 'auckland', label: 'Cape Town → Auckland Healthcare Pathway', talentTrack: 'Medical & Veterinary', volume: 'High' },
  { fromHubId: 'nairobi', toCityId: 'adelaide', label: 'Nairobi → Adelaide Agri-Energy Channel', talentTrack: 'AgriTech & Renewables', volume: 'Priority' },
  { fromHubId: 'cairo', toCityId: 'sydney', label: 'Cairo → Sydney Structural & Medical Arc', talentTrack: 'Structural & Cardiology', volume: 'Priority' },
  { fromHubId: 'lagos', toCityId: 'melbourne', label: 'Lagos → Melbourne FinTech & Geophysics Stream', talentTrack: 'FinTech & Geophysics', volume: 'High' }
];

export const CORRIDOR_CONNECTIONS: CorridorConnection[] = [
  // Melbourne radiating out to Australian states
  { fromId: 'melbourne', toId: 'sydney', label: 'Melbourne – Sydney Corridor', isTransTasman: false, flowVolume: 'Very High' },
  { fromId: 'melbourne', toId: 'brisbane', label: 'Melbourne – Brisbane Link', isTransTasman: false, flowVolume: 'High' },
  { fromId: 'melbourne', toId: 'adelaide', label: 'Melbourne – Adelaide Link', isTransTasman: false, flowVolume: 'High' },
  { fromId: 'melbourne', toId: 'perth', label: 'Melbourne – Perth Trans-Continental', isTransTasman: false, flowVolume: 'High' },
  { fromId: 'melbourne', toId: 'hobart', label: 'Melbourne – Bass Strait – Hobart', isTransTasman: false, flowVolume: 'High' },
  { fromId: 'melbourne', toId: 'canberra', label: 'Melbourne – ACT Capital Link', isTransTasman: false, flowVolume: 'High' },
  { fromId: 'melbourne', toId: 'darwin', label: 'Melbourne – Northern Territory Spine', isTransTasman: false, flowVolume: 'Strategic' },

  // Trans-Tasman Corridor radiating from Melbourne to New Zealand
  { fromId: 'melbourne', toId: 'auckland', label: 'Trans-Tasman Corridor: Melbourne ⇄ Auckland', isTransTasman: true, flowVolume: 'Very High' },
  { fromId: 'melbourne', toId: 'wellington', label: 'Trans-Tasman Corridor: Melbourne ⇄ Wellington', isTransTasman: true, flowVolume: 'High' },
  { fromId: 'melbourne', toId: 'christchurch', label: 'Trans-Tasman Corridor: Melbourne ⇄ Christchurch', isTransTasman: true, flowVolume: 'High' },

  // New Zealand internal inter-island link
  { fromId: 'auckland', toId: 'wellington', label: 'NZ North Island Link', isTransTasman: false, flowVolume: 'High' },
  { fromId: 'wellington', toId: 'christchurch', label: 'NZ Cook Strait Link', isTransTasman: false, flowVolume: 'High' }
];

export const VISA_STREAMS: VisaStream[] = [
  // AUSTRALIA
  {
    id: 'au-189',
    country: 'AU',
    subclassOrCategory: 'Subclass 189',
    title: 'Skilled Independent Visa',
    badge: 'Direct Permanent Residency',
    pathwayType: 'Direct PR',
    overview: 'Points-tested permanent visa for highly skilled workers who are not sponsored by an employer or state. Live and work anywhere in Australia with full PR rights.',
    processingTime: '3 – 9 Months',
    applicationFee: 'AUD $4,770',
    minPointsOrCriteria: 'Minimum 65 points on GSM test; competitive cutoffs often 75–85+ points depending on ANZSCO code.',
    prEligibility: 'Immediate Permanent Residency from day of grant.',
    keyBenefits: [
      'Unrestricted work and study rights across all Australian states',
      'Immediate enrollment in Medicare public healthcare system',
      'Sponsor eligible family members for Australian PR',
      'Pathway to Australian citizenship after 4 years residence'
    ],
    inDemandFields: ['Software Engineers', 'Registered Nurses', 'Civil Engineers', 'Secondary School Teachers', 'Data Scientists']
  },
  {
    id: 'au-190',
    country: 'AU',
    subclassOrCategory: 'Subclass 190',
    title: 'Skilled Nominated Visa',
    badge: 'State Nominated (+5 Pts)',
    pathwayType: 'State Nominated',
    overview: 'State-nominated permanent visa granting an extra 5 points on the GSM points test. Nominating state (e.g. Victoria / Melbourne) selects candidates based on local shortage.',
    processingTime: '6 – 12 Months',
    applicationFee: 'AUD $4,770',
    minPointsOrCriteria: '60 points earned + 5 state nomination points = 65 total required minimum.',
    prEligibility: 'Immediate Permanent Residency with 2-year commitment to reside in nominating state.',
    keyBenefits: [
      '+5 points automatically added to your GSM points score',
      'Priority consideration under Live in Victoria / NSW Skilled nomination streams',
      'Full permanent residency benefits and Medicare access',
      'Direct pathway to Australian citizenship'
    ],
    inDemandFields: ['Medical Practitioners', 'Cybersecurity Specialists', 'Early Childhood Educators', 'Renewable Energy Engineers']
  },
  {
    id: 'au-491',
    country: 'AU',
    subclassOrCategory: 'Subclass 491',
    title: 'Skilled Work Regional (Provisional)',
    badge: 'Regional Pathway (+15 Pts)',
    pathwayType: 'Regional',
    overview: '5-year provisional visa providing an extra 15 points on the points test for living and working in designated regional areas (including Geelong, Ballarat, Adelaide, Perth, Hobart).',
    processingTime: '6 – 14 Months',
    applicationFee: 'AUD $4,770',
    minPointsOrCriteria: '50 points earned + 15 regional nomination points = 65 minimum points.',
    prEligibility: 'Transition to Subclass 191 Permanent Residency after 3 years living and earning in regional Australia.',
    keyBenefits: [
      'Massive +15 points boost on points test',
      'Medicare coverage included while on provisional visa',
      'Dedicated regional occupation list with broader ANZSCO eligibility',
      'Straightforward transition to Subclass 191 PR'
    ],
    inDemandFields: ['Accountants', 'Civil Draftspersons', 'Agricultural Scientists', 'Mechanical Fitters', 'Social Workers']
  },
  {
    id: 'au-186',
    country: 'AU',
    subclassOrCategory: 'Subclass 186',
    title: 'Employer Nomination Scheme (ENS)',
    badge: 'Employer Sponsored PR',
    pathwayType: 'Employer',
    overview: 'Permanent residency visa for skilled workers sponsored by an approved Australian employer. Available via Direct Entry or Temporary Residence Transition (TRT) streams.',
    processingTime: '5 – 11 Months',
    applicationFee: 'AUD $4,770',
    minPointsOrCriteria: 'No points test. Requires positive skills assessment, 3 years relevant experience, and competent English.',
    prEligibility: 'Immediate Permanent Residency from grant date.',
    keyBenefits: [
      'Bypasses competitive GSM points rounds entirely',
      'Direct transition from 482 TSS work visas after 2 years with employer',
      'No state nomination quotas required',
      'Full family inclusion with Medicare access'
    ],
    inDemandFields: ['Executive Leaders', 'ICT Project Managers', 'Specialist Chefs', 'Mining Engineers', 'Biochemists']
  },
  {
    id: 'au-858',
    country: 'AU',
    subclassOrCategory: 'Subclass 858',
    title: 'Global Talent Visa',
    badge: 'Fast-Track Tech & Research',
    pathwayType: 'Fast-Track',
    overview: 'Distinguished permanent visa streamlined for internationally recognized talent in 10 target sectors, including DigiTech, MedTech, CleanTech, and Defense.',
    processingTime: '2 – 6 Months',
    applicationFee: 'AUD $4,840',
    minPointsOrCriteria: 'Record of exceptional international achievement; ability to earn above Fair Work High Income Threshold (approx AUD $175,000).',
    prEligibility: 'Direct Permanent Residency with expedited concierge processing.',
    keyBenefits: [
      'Fastest processing timeline of all skilled visas',
      'No age cutoff penalty (concessions available above age 55)',
      'No job offer strictly mandatory if high caliber track record is verified',
      'Unrestricted PR status'
    ],
    inDemandFields: ['AI & Quantum Researchers', 'CleanTech Entrepreneurs', 'MedTech Innovators', 'Defense Cyber Specialists']
  },

  // NEW ZEALAND
  {
    id: 'nz-smc',
    country: 'NZ',
    subclassOrCategory: 'Skilled Migrant Category (SMC)',
    title: 'NZ Skilled Migrant Category',
    badge: '6-Point Residence System',
    pathwayType: 'Direct PR',
    overview: 'New Zealand simplified points-based pathway to residence. Applicants need 6 points from NZ professional registration, recognized qualifications (Bachelor/Master/PhD), or high income threshold.',
    processingTime: '4 – 8 Months',
    applicationFee: 'NZD $4,290',
    minPointsOrCriteria: 'Strictly 6 points required (combination of skill points + NZ skilled work experience up to 3 points).',
    prEligibility: 'Permanent Resident Visa upon arrival / approval with skilled job or job offer in NZ.',
    keyBenefits: [
      'Clear, predictable objective criteria without invitation round lotteries',
      'Points awarded directly for Master degree (4 pts) or Doctorate (6 pts)',
      'Includes family unit with full healthcare and education access',
      'Direct Trans-Tasman mobility'
    ],
    inDemandFields: ['Software Developers', 'Secondary Teachers', 'Quantity Surveyors', 'Clinical Psychologists', 'Veterinarians']
  },
  {
    id: 'nz-green-tier1',
    country: 'NZ',
    subclassOrCategory: 'Green List Tier 1',
    title: 'Straight to Residence Visa',
    badge: 'Green List Priority',
    pathwayType: 'Fast-Track',
    overview: 'High-priority fast-track pathway for roles on Tier 1 of New Zealand Green List. Apply for residence directly from overseas or on arrival with an accredited employer job offer.',
    processingTime: '2 – 5 Months',
    applicationFee: 'NZD $4,290',
    minPointsOrCriteria: 'Job or job offer in Tier 1 Green List occupation meeting specified salary and qualification requirements.',
    prEligibility: 'Immediate NZ Residence Visa from day one.',
    keyBenefits: [
      'No waiting period: apply directly from offshore before boarding flight',
      'Exempt from general SMC points calculation',
      'Spouse receives open work rights; children domestic tuition rights',
      'Clear route to NZ Permanent Resident Visa after 2 years'
    ],
    inDemandFields: ['Specialist Doctors & Surgeons', 'Civil & Electrical Engineers', 'ICT Systems Architects', 'Environmental Scientists']
  },
  {
    id: 'nz-green-tier2',
    country: 'NZ',
    subclassOrCategory: 'Green List Tier 2',
    title: 'Work to Residence Visa',
    badge: 'Tier 2 Transition',
    pathwayType: 'Employer',
    overview: 'Residence pathway for professionals in Tier 2 Green List roles. Work in NZ for 24 months with an accredited employer, then gain full residence.',
    processingTime: '3 – 6 Months',
    applicationFee: 'NZD $4,290',
    minPointsOrCriteria: 'Complete 24 months of full-time work in NZ in an eligible Tier 2 role paid at median wage or specified benchmark.',
    prEligibility: 'Residence Visa granted after completing 24 months continuous employment.',
    keyBenefits: [
      'Pre-approved occupation list with guaranteed residence eligibility after 2 years',
      'Protection against changing general migration policy',
      'Path to permanent citizenship'
    ],
    inDemandFields: ['Primary School Teachers', 'Dairy Farm Managers', 'Diesel Mechanics', 'Electrical Transmission Workers']
  },
  {
    id: 'nz-aewv',
    country: 'NZ',
    subclassOrCategory: 'AEWV',
    title: 'Accredited Employer Work Visa',
    badge: 'Temporary Work Gateway',
    pathwayType: 'Temporary',
    overview: 'Main temporary work visa for New Zealand. Enables accredited employers to recruit skilled international talent when no local workers are available.',
    processingTime: '4 – 9 Weeks',
    applicationFee: 'NZD $750',
    minPointsOrCriteria: 'Genuine job offer from accredited employer; minimum wage threshold requirements apply.',
    prEligibility: 'Can transition into SMC 6-point or Green List residence pathways while working in NZ.',
    keyBenefits: [
      'Fast turnaround processing for high-demand employers',
      'Gain critical NZ skilled work experience points towards SMC',
      'Pathway to family visa sponsorship'
    ],
    inDemandFields: ['Hospitality Specialists', 'Construction Trades', 'Logistics Coordinators', 'IT Technicians']
  }
];

export const TRANS_TASMAN_SPECIAL_AGREEMENT = {
  title: 'Trans-Tasman Special Category & Direct Citizenship',
  subtitle: 'The World’s Most Integrated Bilateral Freedom of Movement Corridor',
  keyMilestones: [
    {
      year: '1973',
      title: 'Trans-Tasman Travel Arrangement (TTTA)',
      desc: 'Allows Australian and New Zealand citizens to travel, live, and work indefinitely in each other’s country without visas.'
    },
    {
      year: '1994',
      title: 'Special Category Visa (Subclass 444)',
      desc: 'Automatic electronic visa stamped into NZ passports at Australian immigration e-gates, granting immediate work, study, and residency privileges.'
    },
    {
      year: '2023–Present',
      title: 'Direct Australian Citizenship Pathway for Kiwis',
      desc: 'Historic reform allowing NZ citizens living in Australia for 4+ years to apply directly for Australian Citizenship by conferral without needing to first obtain permanent residency.'
    }
  ],
  reciprocalRights: [
    {
      domain: 'Labor Mobility',
      auToNz: 'Australians granted immediate NZ Resident Visa on arrival; no job offer or sponsorship needed.',
      nzToAu: 'New Zealanders receive Subclass 444 on arrival; unrestricted full-time employment rights across all industries.'
    },
    {
      domain: 'Healthcare Access',
      auToNz: 'Eligible for New Zealand publicly funded health services under bilateral reciprocal healthcare agreement.',
      nzToAu: 'Direct entitlement to Medicare card and Pharmaceutical Benefits Scheme (PBS) from arrival date.'
    },
    {
      domain: 'Education & Student Support',
      auToNz: 'Pay domestic NZ university tuition fees from day one of residing in New Zealand.',
      nzToAu: 'Access to domestic Australian university places; children attend public schools at local domestic rates.'
    },
    {
      domain: 'Property & Investment',
      auToNz: 'Exempt from NZ Overseas Investment Act restrictions on purchasing residential homes.',
      nzToAu: 'Treated identically to Australian permanent residents for foreign buyer surcharges in most states.'
    }
  ]
};

export const MELBOURNE_HQ_PROFILE = {
  address: 'Level 38, 120 Collins Street, Melbourne VIC 3000, Australia',
  phone: '+61 3 9820 4400',
  registration: 'MARA Registration No. 1804291 · IAA Adviser License 201700812',
  directorship: 'Specialist Trans-Tasman Migration Law & Strategic Relocation Practice',
  operatingHours: 'Mon – Fri: 08:30 – 18:00 AEST · Sat: By Appointment'
};
