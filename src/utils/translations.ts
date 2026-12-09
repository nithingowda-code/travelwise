export type Language = 'en' | 'hi' | 'kn' | 'ta' | 'te';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  shortCode: string;
  locale: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', shortCode: 'EN', locale: 'en-IN' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', shortCode: 'HI', locale: 'hi-IN' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', shortCode: 'KN', locale: 'kn-IN' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', shortCode: 'TA', locale: 'ta-IN' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', shortCode: 'TE', locale: 'te-IN' },
];

export interface QuickIdea {
  label: string;
  query: string;
}

export interface TranslationBundle {
  brandLogoLeft: string;
  brandLogoMid: string;
  brandLogoRight: string;
  brandBadge: string;
  tagline: string;
  currencyCode: string;
  navExplore: string;
  navItinerary: string;
  navRoutes: string;
  navBudget: string;
  navChecklists: string;
  planNewTrip: string;
  sosLabel: string;
  toggleThemeTitle: string;
  switchLangTitle: string;

  backdropLabel: string;
  stickyInView: string;
  stickyPlanPrefix: string;
  clearLabel: string;

  heroEyebrow: string;
  heroTitleLead: string;
  heroTitleHighlight: string;
  heroSubtitleFriendly: string;
  whereToLabel: string;
  datesLabel: string;
  travelersLabel: string;
  daysWord: string;
  nightsWord: string;
  travelerSingular: string;
  travelerPlural: string;
  styleBudget: string;
  styleMid: string;
  styleLuxury: string;
  craftTrip: string;
  popularIdeasLabel: string;
  quickIdeas: QuickIdea[];
  didYouMean: string;
  matchedLabel: string;
  buildDaysPlanPrefix: string;
  buildDaysPlanSuffix: string;
  fineTuneBtn: string;

  moodEvery: string;
  moodHeritage: string;
  moodOffbeat: string;
  moodHills: string;
  moodBeach: string;
  moodSpiritual: string;

  allZones: string;
  north: string;
  south: string;
  east: string;
  west: string;
  central: string;
  northEast: string;
  islands: string;

  regionsReady: string;
  balancedMix: string;
  scrollHint: string;
  sortRecommended: string;
  sortRating: string;
  sortSeason: string;
  listViewTitle: string;
  gridViewTitle: string;
  emptyTitlePrefix: string;
  emptyDesc: string;
  showAllRegions: string;

  inBackdropBadge: string;
  utBadge: string;
  baseHubLabel: string;
  indiaWord: string;
  travelersChoice: string;
  reviewsWord: string;
  mustSeeLabel: string;
  quietEscapeLabel: string;
  permitPrefix: string;
  openEntryLabel: string;
  weatherPlanBBadge: string;
  routeMapReadyBadge: string;
  exploreTrailLabel: string;
  typicalDailyPace: string;
  perDay: string;
  homestayLabel: string;
  comfortHotelLabel: string;
  boutiqueResortLabel: string;
  perNightSuffix: string;
  planThisJourney: string;
  previewSpotsSeason: string;
  fromLabel: string;
  planShortBtn: string;

  bestTravelWindow: string;
  seasonalSafetyNote: string;
  permitsToArrange: string;
  iconicHighlights60: string;
  quietCorners40: string;
  closeBtn: string;
  buildItineraryFor: string;

  activeJourney: string;
  showRoutesMap: string;
  exportTrip: string;
  shareTrip: string;
  modifyPlan: string;
  toastCraftedPrefix: string;
  toastSwappedPrefix: string;
  toastShared: string;
  footerCopyright: string;
  footerCoverage: string;
  footerWeatherCrowd: string;
  footerAtlasTag: string;
  searchPlaceholder: string;

  // ItineraryView
  smartSchedule: string;
  fitScoreLabel: string;
  totalDuration: string;
  balanceMixLabel: string;
  famousWord: string;
  offbeatWord: string;
  estTotalCost: string;
  viewFullCircuit: string;
  dayWord: string;
  routePrefix: string;
  kmUnit: string;
  hrsUnit: string;
  openDayRoute: string;
  rainLabel: string;
  scoreLabel: string;
  enlargePhoto: string;
  hiddenGemLabel: string;
  famousHighlightLabel: string;
  crowdPrefix: string;
  crowdLow: string;
  crowdModerate: string;
  crowdHigh: string;
  crowdVeryHigh: string;
  bestPrefix: string;
  entryPrefix: string;
  hoursPrefix: string;
  permitLabel: string;
  googleMapsBtn: string;
  revertOutdoor: string;
  badWeatherSwap: string;
  lunchStop: string;
  dinnerStop: string;
  perPersonShort: string;
  safetyBackupsTitle: string;
  planBLabel: string;
  planCLabel: string;
  hospitalLabel: string;
  networkLabel: string;
  fuelLabel: string;
  slotMorning: string;
  slotAfternoon: string;
  slotEvening: string;

  // BudgetEstimator
  expenseEstimatorTitle: string;
  ratesVerified: string;
  perTravelerShort: string;
  forTravelersPrefix: string;
  personSingular: string;
  personPlural: string;
  budgetLimitLabel: string;
  flexibleLabel: string;
  overBudgetLabel: string;
  withinBudgetLabel: string;
  plannedZero: string;
  currentEstimatedLabel: string;
  ofTargetWord: string;
  targetLabel: string;
  savingsTitle: string;
  ofTripTotal: string;
  itemizedHeader: string;
  fuelRatesInfo: string;
  colCategory: string;
  colDesc: string;
  colStatus: string;
  colVerified: string;
  colAmount: string;
  totalWithBuffer: string;
  catTransport: string;
  catAccommodation: string;
  catMeals: string;
  catSightseeing: string;
  catContingency: string;
  statusLive: string;
  statusEstimated: string;
  statusClimateAvg: string;

  // ChecklistsView
  permitsSectionEyebrow: string;
  permitsSectionTitle: string;
  noPermitsMsg: string;
  issuingAuthority: string;
  applicationGuideline: string;
  estGovtFee: string;
  packingEyebrow: string;
  packingTitlePrefix: string;
  packingTitleSuffix: string;
  itemsPackedLabel: string;

  // RouteMapHub
  routeHubEyebrow: string;
  routeHubTitle: string;
  routeHubSubtitle: string;
  allStopsRoute: string;
  visitedRouteLabel: string;
  stopsWord: string;
  allRegionalPlaces: string;
  googleSatellite: string;
  googleMapsLabel: string;
  routesToAllOn: string;
  routesToAllOff: string;
  offbeatGem: string;
  famousSight: string;
  navigateGoogleMaps: string;
  viewPhoto: string;
  routeLegsEyebrow: string;
  routeLegsTitle: string;
  segmentRoute: string;
  hoursDriving: string;
  openLegMaps: string;
  startPointLabel: string;
  returnPointLabel: string;
  originSuffix: string;
  returnPrefix: string;
  stopWord: string;
  morningShort: string;
  eveningShort: string;

  // TripWizardModal
  wizardTitle: string;
  stepWord: string;
  ofWord: string;
  wizardSubtitle: string;
  startCityLabel: string;
  startCityPlaceholder: string;
  startDateLabel: string;
  tripDurationLabel: string;
  selectStatesLabel: string;
  surpriseMeBtn: string;
  wizardSearchPlaceholder: string;
  noMatchingWizard: string;
  balanceRatioLabel: string;
  tranquilMix: string;
  balancedDefault: string;
  iconicMix: string;
  adultsLabel: string;
  childrenLabel: string;
  seniorsLabel: string;
  childrenAgesLabel: string;
  childrenAgesPlaceholder: string;
  mobilityTitle: string;
  mobilityDesc: string;
  mobilityPlaceholder: string;
  healthLabel: string;
  healthPlaceholder: string;
  totalBudgetLabel: string;
  approxWord: string;
  stayStyleLabel: string;
  budgetStyleLabel: string;
  budgetDesc: string;
  midStyleLabel: string;
  midDesc: string;
  luxuryStyleLabel: string;
  luxuryDesc: string;
  transportLabel: string;
  foodLabel: string;
  interestsLabel: string;
  avoidCrowdsTitle: string;
  avoidCrowdsDesc: string;
  dontMindTitle: string;
  dontMindDesc: string;
  mustVisitLabel: string;
  mustVisitPlaceholder: string;
  avoidPlacesLabel: string;
  avoidPlacesPlaceholder: string;
  backBtn: string;
  nextStepBtn: string;
  generateBtn: string;
  transOwnCar: string;
  transRentedCar: string;
  transTrain: string;
  transFlight: string;
  transRentedBike: string;
  transBus: string;
  transMixed: string;
  foodAll: string;
  foodVeg: string;
  foodJain: string;
  foodHalal: string;
  foodVegan: string;
  intHeritage: string;
  intNature: string;
  intSpiritual: string;
  intTrekking: string;
  intWildlife: string;
  intBeaches: string;
  intFood: string;
  intAdventure: string;

  // EmergencyModeModal
  emergencyTitle: string;
  offlineReadyBadge: string;
  emergencySubtitle: string;
  hotlinesHeading: string;
  nationalSos: string;
  freeAmbulance: string;
  highwaySos: string;
  touristHelpline: string;
  medicalSupport: string;
  nearestHospital: string;
  distanceLabel: string;
  directPhone: string;
  nearestPharmacy: string;
  pharmacyStock: string;
  open24Hours: string;
  vitalCheckHeading: string;
  mobileSignal: string;
  nextFuelPump: string;
  fromSightseeing: string;
  cashAtmStatus: string;
  offlineChecklistHeading: string;
  altitudeTitle: string;
  altitudeDesc: string;
  closeEmergency: string;

  // PhotoModal
  photoAttribution: string;
  openInGoogleMaps: string;

  // Live Weather Pill
  weatherNowLabel: string;
  windShortLabel: string;
  liveWeatherTag: string;
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    brandLogoLeft: 'ya',
    brandLogoMid: 't',
    brandLogoRight: 'ra',
    brandBadge: 'IN',
    tagline: 'Handcrafted India Travel Companion',
    currencyCode: 'INR',
    navExplore: 'Explore 36 Regions',
    navItinerary: 'Itinerary',
    navRoutes: 'Routes & Maps',
    navBudget: 'Budget',
    navChecklists: 'Checklists',
    planNewTrip: 'Plan Smart Trip',
    sosLabel: 'SOS',
    toggleThemeTitle: 'Toggle Midnight Glass / Warm Daylight',
    switchLangTitle: 'Switch Language',

    backdropLabel: 'Backdrop',
    stickyInView: 'In view',
    stickyPlanPrefix: 'Plan',
    clearLabel: 'Clear',

    heroEyebrow: 'Handcrafted Indian Routes • 28 States & 8 Union Territories',
    heroTitleLead: 'Journeys paced for',
    heroTitleHighlight: 'how people actually travel',
    heroSubtitleFriendly:
      'Explore iconic landmarks alongside quiet local corners, live weather shifts, honest daily budgets, and routes that adapt as you scroll.',
    whereToLabel: 'Where are you dreaming of?',
    datesLabel: 'Dates & Pace',
    travelersLabel: 'Travelers & Comfort',
    daysWord: 'Days',
    nightsWord: 'Nights',
    travelerSingular: 'Traveler',
    travelerPlural: 'Travelers',
    styleBudget: 'Backpacker',
    styleMid: 'Comfort',
    styleLuxury: 'Boutique',
    craftTrip: 'Craft My Trip',
    popularIdeasLabel: 'Popular ideas:',
    quickIdeas: [
      { label: '5 days Goa', query: '5 days Goa' },
      { label: 'Ladakh pass trail', query: 'Ladakh' },
      { label: 'Kerala backwaters', query: 'Kerala' },
      { label: 'Royal Rajasthan', query: 'Rajasthan' },
      { label: 'Meghalaya waterfalls', query: 'Meghalaya' },
    ],
    didYouMean: 'Did you mean',
    matchedLabel: 'Matched',
    buildDaysPlanPrefix: 'Build',
    buildDaysPlanSuffix: 'Plan',
    fineTuneBtn: 'Fine-tune Preferences',

    moodEvery: 'Every Mood',
    moodHeritage: 'Living Heritage',
    moodOffbeat: 'Quiet Escapes',
    moodHills: 'Misty Peaks',
    moodBeach: 'Coasts & Islands',
    moodSpiritual: 'Sacred Trails',

    allZones: 'All India (36)',
    north: 'North India',
    south: 'South India',
    east: 'East India',
    west: 'West India',
    central: 'Central India',
    northEast: 'North-East',
    islands: 'Islands & Coast',

    regionsReady: 'regions ready to explore',
    balancedMix: 'Balanced 60% Icons / 40% Quiet Corners',
    scrollHint: 'Scroll or hover any destination to shift the live backdrop',
    sortRecommended: 'Curated Order',
    sortRating: 'Traveler Rated',
    sortSeason: 'Best Right Now',
    listViewTitle: 'Editorial List View',
    gridViewTitle: 'Gallery Grid View',
    emptyTitlePrefix: 'No exact corner matched',
    emptyDesc:
      'Try clearing your zone or mood filter, or enter a state, city, or landmark like Hampi, Tawang, Coorg, or Diu.',
    showAllRegions: 'Show All 36 Regions',

    inBackdropBadge: 'In Backdrop',
    utBadge: 'UT',
    baseHubLabel: 'Base Hub',
    indiaWord: 'India',
    travelersChoice: "Travelers' Choice",
    reviewsWord: 'reviews',
    mustSeeLabel: 'Must-see:',
    quietEscapeLabel: 'Quiet escape:',
    permitPrefix: 'Permit',
    openEntryLabel: 'Open Entry',
    weatherPlanBBadge: 'Weather Plan B Included',
    routeMapReadyBadge: 'Route Map Ready',
    exploreTrailLabel: 'Explore Region Trail',
    typicalDailyPace: 'Typical Daily Pace',
    perDay: 'day',
    homestayLabel: 'Homestay',
    comfortHotelLabel: 'Comfort Hotel',
    boutiqueResortLabel: 'Boutique Resort',
    perNightSuffix: 'n',
    planThisJourney: 'Plan This Journey',
    previewSpotsSeason: 'Preview Spots & Season',
    fromLabel: 'From',
    planShortBtn: 'Plan',

    bestTravelWindow: 'Best Travel Window',
    seasonalSafetyNote: 'Seasonal Safety Note',
    permitsToArrange: 'Permits to Arrange Ahead',
    iconicHighlights60: 'Iconic Highlights (60%)',
    quietCorners40: 'Quiet Local Corners (40%)',
    closeBtn: 'Close',
    buildItineraryFor: 'Build Itinerary for',

    activeJourney: 'Active Journey',
    showRoutesMap: 'Show Routes & Map',
    exportTrip: 'Export / Print PDF',
    shareTrip: 'Share Yatra Plan',
    modifyPlan: 'Modify Plan',
    toastCraftedPrefix: 'Crafted',
    toastSwappedPrefix: 'Swapped activity for weather backup on Day',
    toastShared: 'Shareable trip link copied to clipboard!',
    footerCopyright: '© 2026 Yatra — Thoughtfully paced journeys across India.',
    footerCoverage: '28 States & 8 Union Territories',
    footerWeatherCrowd: 'Live Weather & Crowd Pacing',
    footerAtlasTag: 'Scroll-Reactive Scenic Atlas',
    searchPlaceholder: "Try '5 days Goa', 'Hampi', 'Spiti', 'Munnar'...",

    smartSchedule: 'Smart Schedule',
    fitScoreLabel: 'Fit Score',
    totalDuration: 'Total Duration',
    balanceMixLabel: 'Balance Mix',
    famousWord: 'Famous',
    offbeatWord: 'Offbeat',
    estTotalCost: 'Est. Total Cost',
    viewFullCircuit: 'View Full Circuit on Map',
    dayWord: 'Day',
    routePrefix: 'Route',
    kmUnit: 'km',
    hrsUnit: 'hrs',
    openDayRoute: 'Open Day Route in Google Maps',
    rainLabel: 'Rain',
    scoreLabel: 'Score',
    enlargePhoto: 'Enlarge Photo',
    hiddenGemLabel: 'Hidden Gem (Offbeat)',
    famousHighlightLabel: 'Famous Highlight',
    crowdPrefix: 'Crowd',
    crowdLow: 'LOW',
    crowdModerate: 'MODERATE',
    crowdHigh: 'HIGH',
    crowdVeryHigh: 'VERY HIGH',
    bestPrefix: 'Best',
    entryPrefix: 'Entry',
    hoursPrefix: 'Hours',
    permitLabel: 'Permit',
    googleMapsBtn: 'Google Maps',
    revertOutdoor: 'Revert to Outdoor',
    badWeatherSwap: 'Bad Weather Swap',
    lunchStop: 'Lunch Stop',
    dinnerStop: 'Dinner',
    perPersonShort: 'person',
    safetyBackupsTitle: 'Safety & Contingency Backups (Plan B / Plan C)',
    planBLabel: 'Plan B (Weather Disruption)',
    planCLabel: 'Plan C (Breakdown / Roadblock)',
    hospitalLabel: 'Hospital',
    networkLabel: 'Network',
    fuelLabel: 'Fuel',
    slotMorning: 'Morning (07:30 - 11:30 AM)',
    slotAfternoon: 'Afternoon (12:30 - 04:00 PM)',
    slotEvening: 'Evening (04:30 - 08:30 PM)',

    expenseEstimatorTitle: 'INR Expense Estimator',
    ratesVerified: 'Rates updated Oct 2026',
    perTravelerShort: 'per traveler',
    forTravelersPrefix: 'for',
    personSingular: 'person',
    personPlural: 'people',
    budgetLimitLabel: 'User Budget Limit',
    flexibleLabel: 'Flexible',
    overBudgetLabel: 'Over Budget',
    withinBudgetLabel: 'Within Budget',
    plannedZero: '₹0 Planned',
    currentEstimatedLabel: 'Current Estimated',
    ofTargetWord: 'of target',
    targetLabel: 'Target',
    savingsTitle: 'Automated Cost-Reduction Recommendations',
    ofTripTotal: 'of trip total',
    itemizedHeader: 'Itemized Expense Breakdown & Fuel Rates',
    fuelRatesInfo: 'Petrol: ₹101.50/L • Diesel: ₹89.20/L',
    colCategory: 'Expense Category',
    colDesc: 'Description & Calculation',
    colStatus: 'Status',
    colVerified: 'Last Updated',
    colAmount: 'Amount (INR)',
    totalWithBuffer: 'Total Estimated Cost (Including 12% Contingency Buffer)',
    catTransport: 'Transport',
    catAccommodation: 'Accommodation',
    catMeals: 'Meals & Dining',
    catSightseeing: 'Sightseeing & Permits',
    catContingency: 'Contingency Buffer',
    statusLive: 'Live',
    statusEstimated: 'Estimated',
    statusClimateAvg: 'Historical Climate Avg',

    permitsSectionEyebrow: 'Official Permits & Regulatory Clearances',
    permitsSectionTitle: 'Required Permits for Your Route',
    noPermitsMsg:
      'No special Inner Line Permit (ILP) or Protected Area Permit (PAP) required for your chosen route. Standard government photo ID (Aadhaar / Passport / Voter ID) is sufficient at check-in.',
    issuingAuthority: 'Issuing Authority',
    applicationGuideline: 'Application Guideline',
    estGovtFee: 'Estimated Govt Fee',
    packingEyebrow: 'Interactive Packing List',
    packingTitlePrefix: 'Essential Items for',
    packingTitleSuffix: 'Journey',
    itemsPackedLabel: 'items packed',

    routeHubEyebrow: 'Interactive Maps Route & Circuit Hub',
    routeHubTitle: 'All Visited Places & Driving Routes',
    routeHubSubtitle:
      'Every destination is connected with highway routes, driving hours, road conditions, and 1-tap GPS navigation links.',
    allStopsRoute: 'Open All Stops in Google Maps',
    visitedRouteLabel: 'Visited Route',
    stopsWord: 'Stops',
    allRegionalPlaces: 'All Regional Places',
    googleSatellite: 'Satellite View',
    googleMapsLabel: 'Map View',
    routesToAllOn: 'Routes to All Places: ON',
    routesToAllOff: 'All Places: OFF',
    offbeatGem: 'Offbeat Gem',
    famousSight: 'Famous Sight',
    navigateGoogleMaps: 'Navigate (Google Maps)',
    viewPhoto: 'View Photo',
    routeLegsEyebrow: 'Turn-by-Turn Route Legs & Travel Times',
    routeLegsTitle: 'Detailed Driving Segments Across All Visited Stops',
    segmentRoute: 'Segment Route',
    hoursDriving: 'hours driving',
    openLegMaps: 'Open Leg in Google Maps',
    startPointLabel: 'Start',
    returnPointLabel: 'Return',
    originSuffix: 'Point of Origin',
    returnPrefix: 'Return to',
    stopWord: 'Stop',
    morningShort: 'Morning',
    eveningShort: 'Evening',

    wizardTitle: 'Trip Planner',
    stepWord: 'Step',
    ofWord: 'of',
    wizardSubtitle: 'Customizing itinerary with 60% famous + 40% offbeat ratio',
    startCityLabel: 'Starting City / Point of Origin',
    startCityPlaceholder: 'e.g. Bengaluru, Delhi, Mumbai, Hyderabad',
    startDateLabel: 'Start Date',
    tripDurationLabel: 'Trip Duration',
    selectStatesLabel: 'Select Target Indian State(s) / UT (Max 3)',
    surpriseMeBtn: 'Surprise Me (Curated)',
    wizardSearchPlaceholder: 'Type state, city or place (e.g. Goa, Jaipur, Manali, Leh, Kerala...)',
    noMatchingWizard: 'No matching state or city found. Try another Indian state or city!',
    balanceRatioLabel: 'Destination Balance Ratio',
    tranquilMix: 'Tranquil & Hidden Gems (80% Offbeat)',
    balancedDefault: 'Balanced Default (60/40)',
    iconicMix: 'Iconic Wonders (80% Famous)',
    adultsLabel: 'Adults (18+)',
    childrenLabel: 'Children (<18)',
    seniorsLabel: 'Seniors (60+)',
    childrenAgesLabel: 'Children Ages (optional)',
    childrenAgesPlaceholder: 'e.g. 4 yrs and 9 yrs (helps suggest kid-friendly stops)',
    mobilityTitle: 'Mobility Needs / Assistance Required?',
    mobilityDesc: 'We will prioritize flat paths, buggy access, and skip steep hikes.',
    mobilityPlaceholder: 'e.g. Wheelchair user, walking stick, knee care',
    healthLabel: 'Health Considerations or Allergies (Optional)',
    healthPlaceholder: 'e.g. Asthma, motion sickness on ghat roads',
    totalBudgetLabel: 'Total Estimated Budget (INR ₹)',
    approxWord: 'Approx',
    stayStyleLabel: 'Travel & Stay Style',
    budgetStyleLabel: 'Budget',
    budgetDesc: 'Hostels & Homestays',
    midStyleLabel: 'Comfort',
    midDesc: '3-Star & Cabs',
    luxuryStyleLabel: 'Boutique',
    luxuryDesc: 'Heritage & Resorts',
    transportLabel: 'Primary Transport Mode',
    foodLabel: 'Food Preference & Dietary Needs',
    interestsLabel: 'Select Your Main Travel Interests (Pick at least 1)',
    avoidCrowdsTitle: 'Avoid Crowds & Rush Hours',
    avoidCrowdsDesc: 'Schedule famous sights at calm morning hours; favor tranquil hidden gems.',
    dontMindTitle: "Don't Mind / Popular Highlights",
    dontMindDesc: 'Prioritize major bucket-list tourist spots and vibrant markets.',
    mustVisitLabel: 'Must-Visit Places (Optional)',
    mustVisitPlaceholder: 'e.g. Amber Fort, Matanga Hill sunrise',
    avoidPlacesLabel: 'Places to Avoid (Optional)',
    avoidPlacesPlaceholder: 'e.g. Crowded beaches, very steep stairs',
    backBtn: 'Back',
    nextStepBtn: 'Next Step',
    generateBtn: 'Generate Itinerary',
    transOwnCar: 'Own Car (Roadtrip)',
    transRentedCar: 'Self-Drive SUV',
    transTrain: 'Train (Express / IRCTC)',
    transFlight: 'Flight + Chauffeur Cab',
    transRentedBike: 'Rented Motorbike',
    transBus: 'Intercity Bus',
    transMixed: 'Mixed Multimodal',
    foodAll: 'All / Regional Specialties',
    foodVeg: 'Pure Veg Only',
    foodJain: 'Jain (No Root Veg)',
    foodHalal: 'Halal Certified',
    foodVegan: 'Vegan Friendly',
    intHeritage: 'History & Forts',
    intNature: 'Nature & Hills',
    intSpiritual: 'Temples & Sacred',
    intTrekking: 'Trekking & Trails',
    intWildlife: 'Wildlife & Safari',
    intBeaches: 'Beaches & Islands',
    intFood: 'Culinary Trail',
    intAdventure: 'Adventure Sports',

    emergencyTitle: 'EMERGENCY ASSISTANCE MODE',
    offlineReadyBadge: 'OFFLINE READY',
    emergencySubtitle: 'High-priority medical hotlines, nearest trauma centres, and contingency protocols',
    hotlinesHeading: '1-Tap All-India Emergency Hotlines (Toll-Free)',
    nationalSos: 'National SOS',
    freeAmbulance: 'Free Ambulance',
    highwaySos: 'Highway SOS',
    touristHelpline: 'Tourist Helpline',
    medicalSupport: 'Primary Emergency Medical Support',
    nearestHospital: 'Nearest District Hospital',
    distanceLabel: 'Distance',
    directPhone: 'Direct Phone',
    nearestPharmacy: 'Nearest Pharmacy / First Aid',
    pharmacyStock: 'Stocked with ORS, bandages, altitude & pain meds',
    open24Hours: 'Open 24 Hours / Local Market Access',
    vitalCheckHeading: 'Route Vital Check (Network, Fuel & Cash)',
    mobileSignal: 'Mobile Signal',
    nextFuelPump: 'Next Fuel Pump',
    fromSightseeing: 'from sightseeing stops',
    cashAtmStatus: 'Cash / ATM Status',
    offlineChecklistHeading: 'Mandatory Offline Travel Checklist',
    altitudeTitle: 'Altitude & Wildlife Precaution',
    altitudeDesc:
      'If travelling above 9,000 ft, rest 48 hours to acclimatize, stay hydrated, and follow medical advice. In national parks, remain inside authorized vehicles and keep safe distance from wildlife.',
    closeEmergency: 'Close Emergency Panel',

    photoAttribution: 'Original photograph attribution',
    openInGoogleMaps: 'Open in Google Maps',

    weatherNowLabel: 'Weather',
    windShortLabel: 'Wind',
    liveWeatherTag: 'Live Weather',
  },

  hi: {
    brandLogoLeft: 'या',
    brandLogoMid: 'त्रा',
    brandLogoRight: '',
    brandBadge: 'भारत',
    tagline: 'भारत का आत्मीय यात्रा साथी',
    currencyCode: 'रुपया',
    navExplore: '36 राज्य व क्षेत्र',
    navItinerary: 'यात्रा कार्यक्रम',
    navRoutes: 'मार्ग और नक्शा',
    navBudget: 'बजट',
    navChecklists: 'चेकलिस्ट',
    planNewTrip: 'यात्रा योजना बनाएं',
    sosLabel: 'आपातकाल',
    toggleThemeTitle: 'डार्क / डेलाइट थीम बदलें',
    switchLangTitle: 'भाषा चुनें',

    backdropLabel: 'पृष्ठभूमि',
    stickyInView: 'दृश्य में',
    stickyPlanPrefix: 'योजना:',
    clearLabel: 'हटाएं',

    heroEyebrow: 'भारत की चुनिंदा यात्राएं • 28 राज्य और 8 केंद्र शासित प्रदेश',
    heroTitleLead: 'यात्राएं जो आपके',
    heroTitleHighlight: 'सफर करने के अंदाज के मुताबिक हों',
    heroSubtitleFriendly:
      'प्रसिद्ध धरोहरों के साथ शांत अनदेखे स्थल, लाइव मौसम बदलाव, सटीक दैनिक बजट और स्क्रॉल के साथ बदलती पृष्ठभूमि।',
    whereToLabel: 'कहाँ जाने का मन है?',
    datesLabel: 'तारीख और अवधि',
    travelersLabel: 'यात्री और आराम',
    daysWord: 'दिन',
    nightsWord: 'रातें',
    travelerSingular: 'यात्री',
    travelerPlural: 'यात्री',
    styleBudget: 'बजट',
    styleMid: 'आरामदायक',
    styleLuxury: 'बुटिक',
    craftTrip: 'मेरी यात्रा बनाएं',
    popularIdeasLabel: 'लोकप्रिय सुझाव:',
    quickIdeas: [
      { label: '5 दिन गोवा', query: '5 days गोवा' },
      { label: 'लद्दाख दर्रा यात्रा', query: 'लद्दाख' },
      { label: 'केरल बैकवाटर्स', query: 'केरल' },
      { label: 'शाही राजस्थान', query: 'राजस्थान' },
      { label: 'मेघालय झरने', query: 'मेघालय' },
    ],
    didYouMean: 'क्या आपका आशय यह था:',
    matchedLabel: 'चयनित स्थान',
    buildDaysPlanPrefix: '',
    buildDaysPlanSuffix: 'की योजना बनाएं',
    fineTuneBtn: 'पसंद और बदलें',

    moodEvery: 'हर मूड',
    moodHeritage: 'जीवंत विरासत',
    moodOffbeat: 'शांत ठिकाने',
    moodHills: 'पहाड़ और वादियाँ',
    moodBeach: 'समुद्र तट व द्वीप',
    moodSpiritual: 'आध्यात्मिक पथ',

    allZones: 'संपूर्ण भारत (36)',
    north: 'उत्तर भारत',
    south: 'दक्षिण भारत',
    east: 'पूर्वी भारत',
    west: 'पश्चिम भारत',
    central: 'मध्य भारत',
    northEast: 'पूर्वोत्तर भारत',
    islands: 'द्वीप एवं तटीय क्षेत्र',

    regionsReady: 'क्षेत्र घूमने के लिए तैयार हैं',
    balancedMix: 'संतुलित 60% प्रसिद्ध / 40% शांत स्थल',
    scrollHint: 'लाइव पृष्ठभूमि बदलने के लिए नीचे स्क्रॉल करें या किसी स्थान पर कर्सर ले जाएं',
    sortRecommended: 'सुझाया गया क्रम',
    sortRating: 'यात्री रेटिंग अनुसार',
    sortSeason: 'अभी के लिए श्रेष्ठ',
    listViewTitle: 'विस्तृत सूची दृश्य',
    gridViewTitle: 'गैलरी ग्रिड दृश्य',
    emptyTitlePrefix: 'कोई सटीक स्थान नहीं मिला:',
    emptyDesc:
      'कृपया क्षेत्र या श्रेणी फ़िल्टर साफ़ करें, या किसी राज्य, शहर या प्रसिद्ध स्थल का नाम लिखें।',
    showAllRegions: 'सभी 36 क्षेत्र दिखाएं',

    inBackdropBadge: 'पृष्ठभूमि में',
    utBadge: 'केंद्र शासित',
    baseHubLabel: 'मुख्य केंद्र',
    indiaWord: 'भारत',
    travelersChoice: 'यात्रियों की पसंद',
    reviewsWord: 'समीक्षाएं',
    mustSeeLabel: 'प्रमुख स्थल:',
    quietEscapeLabel: 'शांत कोना:',
    permitPrefix: 'परमिट',
    openEntryLabel: 'बिना परमिट प्रवेश',
    weatherPlanBBadge: 'मौसम बैकअप शामिल',
    routeMapReadyBadge: 'मार्ग नक्शा तैयार',
    exploreTrailLabel: 'क्षेत्र का मार्ग देखें',
    typicalDailyPace: 'अनुमानित दैनिक खर्च',
    perDay: 'दिन',
    homestayLabel: 'होमस्टे',
    comfortHotelLabel: 'आरामदायक होटल',
    boutiqueResortLabel: 'बुटिक रिसॉर्ट',
    perNightSuffix: 'रात',
    planThisJourney: 'इस यात्रा की योजना बनाएं',
    previewSpotsSeason: 'स्थल और मौसम देखें',
    fromLabel: 'शुरुआती खर्च',
    planShortBtn: 'योजना बनाएं',

    bestTravelWindow: 'भ्रमण का सर्वोत्तम समय',
    seasonalSafetyNote: 'मौसमी सुरक्षा सूचना',
    permitsToArrange: 'पहले से आवश्यक परमिट',
    iconicHighlights60: 'प्रसिद्ध आकर्षण (60%)',
    quietCorners40: 'शांत स्थानीय स्थल (40%)',
    closeBtn: 'बंद करें',
    buildItineraryFor: 'यात्रा कार्यक्रम बनाएं:',

    activeJourney: 'सक्रिय यात्रा',
    showRoutesMap: 'रूट और नक्शा देखें',
    exportTrip: 'पीडीएफ डाउनलोड / प्रिंट करें',
    shareTrip: 'यात्रा साझा करें',
    modifyPlan: 'प्लान बदलें',
    toastCraftedPrefix: 'तैयार हुई',
    toastSwappedPrefix: 'खराब मौसम के लिए गतिविधि बदली गई — दिन',
    toastShared: 'यात्रा का लिंक क्लिपबोर्ड पर कॉपी हो गया!',
    footerCopyright: '© 2026 यात्रा — पूरे भारत में सोच-समझकर बनाई गई यात्राएं।',
    footerCoverage: '28 राज्य और 8 केंद्र शासित प्रदेश',
    footerWeatherCrowd: 'लाइव मौसम और भीड़ प्रबंधन',
    footerAtlasTag: 'स्क्रॉल-आधारित दृश्य एटलस',
    searchPlaceholder: 'कोई भी राज्य, शहर, मंदिर या पहाड़ी स्थान खोजें...',

    smartSchedule: 'स्मार्ट समय-सारणी',
    fitScoreLabel: 'उपयुक्तता अंक',
    totalDuration: 'कुल अवधि',
    balanceMixLabel: 'संतुलन अनुपात',
    famousWord: 'प्रसिद्ध',
    offbeatWord: 'शांत',
    estTotalCost: 'कुल अनुमानित खर्च',
    viewFullCircuit: 'पूरा मार्ग नक्शे पर देखें',
    dayWord: 'दिन',
    routePrefix: 'मार्ग',
    kmUnit: 'किमी',
    hrsUnit: 'घंटे',
    openDayRoute: 'इस दिन का रूट मैप्स में खोलें',
    rainLabel: 'बारिश',
    scoreLabel: 'अंक',
    enlargePhoto: 'बड़ी तस्वीर देखें',
    hiddenGemLabel: 'शांत स्थल (ऑफबीट)',
    famousHighlightLabel: 'प्रसिद्ध आकर्षण',
    crowdPrefix: 'भीड़',
    crowdLow: 'कम',
    crowdModerate: 'मध्यम',
    crowdHigh: 'अधिक',
    crowdVeryHigh: 'बहुत अधिक',
    bestPrefix: 'श्रेष्ठ समय',
    entryPrefix: 'प्रवेश शुल्क',
    hoursPrefix: 'समय',
    permitLabel: 'परमिट',
    googleMapsBtn: 'नक्शा खोलें',
    revertOutdoor: 'बाहरी गतिविधि पर लौटें',
    badWeatherSwap: 'खराब मौसम विकल्प',
    lunchStop: 'दोपहर का भोजन',
    dinnerStop: 'रात्रि भोजन',
    perPersonShort: 'व्यक्ति',
    safetyBackupsTitle: 'सुरक्षा एवं आपात बैकअप योजना (प्लान B / प्लान C)',
    planBLabel: 'प्लान B (खराब मौसम)',
    planCLabel: 'प्लान C (वाहन खराबी / मार्ग अवरोध)',
    hospitalLabel: 'अस्पताल',
    networkLabel: 'नेटवर्क',
    fuelLabel: 'ईंधन',
    slotMorning: 'सुबह (07:30 - 11:30)',
    slotAfternoon: 'दोपहर (12:30 - 04:00)',
    slotEvening: 'शाम (04:30 - 08:30)',

    expenseEstimatorTitle: 'भारतीय रुपया खर्च आकलन',
    ratesVerified: 'अक्टूबर 2026 की दरें',
    perTravelerShort: 'प्रति यात्री',
    forTravelersPrefix: 'कुल',
    personSingular: 'व्यक्ति के लिए',
    personPlural: 'व्यक्तियों के लिए',
    budgetLimitLabel: 'आपकी बजट सीमा',
    flexibleLabel: 'लचीला',
    overBudgetLabel: 'बजट से अधिक',
    withinBudgetLabel: 'बजट के भीतर',
    plannedZero: '₹0 नियोजित',
    currentEstimatedLabel: 'वर्तमान अनुमानित खर्च',
    ofTargetWord: 'लक्ष्य का',
    targetLabel: 'लक्ष्य',
    savingsTitle: 'खर्च कम करने के सुझाव',
    ofTripTotal: 'कुल यात्रा का',
    itemizedHeader: 'मद-वार खर्च विवरण एवं ईंधन दरें',
    fuelRatesInfo: 'पेट्रोल: ₹101.50/ली • डीजल: ₹89.20/ली',
    colCategory: 'खर्च श्रेणी',
    colDesc: 'विवरण एवं गणना',
    colStatus: 'स्थिति',
    colVerified: 'अद्यतन तिथि',
    colAmount: 'राशि (रुपये)',
    totalWithBuffer: 'कुल अनुमानित खर्च (12% आपातकालीन बफर सहित)',
    catTransport: 'परिवहन',
    catAccommodation: 'ठहरने की व्यवस्था',
    catMeals: 'भोजन एवं खानपान',
    catSightseeing: 'दर्शनीय स्थल व परमिट',
    catContingency: 'आपातकालीन बफर',
    statusLive: 'लाइव',
    statusEstimated: 'अनुमानित',
    statusClimateAvg: 'ऐतिहासिक मौसम औसत',

    permitsSectionEyebrow: 'आधिकारिक परमिट एवं नियम',
    permitsSectionTitle: 'आपके मार्ग के लिए आवश्यक परमिट',
    noPermitsMsg:
      'इस मार्ग के लिए किसी विशेष इनर लाइन परमिट (ILP) या संरक्षित क्षेत्र परमिट की आवश्यकता नहीं है। सामान्य सरकारी पहचान पत्र (आधार / पासपोर्ट / मतदाता पहचान पत्र) पर्याप्त है।',
    issuingAuthority: 'जारी करने वाला प्राधिकरण',
    applicationGuideline: 'आवेदन निर्देश',
    estGovtFee: 'अनुमानित सरकारी शुल्क',
    packingEyebrow: 'इंटरैक्टिव पैकिंग सूची',
    packingTitlePrefix: 'आवश्यक सामान —',
    packingTitleSuffix: 'की यात्रा के लिए',
    itemsPackedLabel: 'सामान पैक हुआ',

    routeHubEyebrow: 'इंटरैक्टिव रूट और सर्किट केंद्र',
    routeHubTitle: 'सभी दर्शनीय स्थल और ड्राइविंग मार्ग',
    routeHubSubtitle:
      'प्रत्येक गंतव्य राजमार्ग दूरी, अनुमानित ड्राइविंग समय, सड़क स्थिति और सीधे नेविगेशन लिंक से जुड़ा है।',
    allStopsRoute: 'सभी पड़ावों का पूरा रूट मैप्स में खोलें',
    visitedRouteLabel: 'यात्रा मार्ग',
    stopsWord: 'पड़ाव',
    allRegionalPlaces: 'क्षेत्र के सभी स्थान',
    googleSatellite: 'सैटेलाइट दृश्य',
    googleMapsLabel: 'नक्शा दृश्य',
    routesToAllOn: 'सभी स्थलों के मार्ग: चालू',
    routesToAllOff: 'अन्य स्थल: बंद',
    offbeatGem: 'शांत स्थल',
    famousSight: 'प्रसिद्ध स्थल',
    navigateGoogleMaps: 'नेविगेशन शुरू करें',
    viewPhoto: 'तस्वीर देखें',
    routeLegsEyebrow: 'चरण-दर-चरण मार्ग और समय',
    routeLegsTitle: 'सभी पड़ावों के बीच विस्तृत ड्राइविंग विवरण',
    segmentRoute: 'खंड मार्ग',
    hoursDriving: 'घंटे ड्राइविंग',
    openLegMaps: 'यह मार्ग मैप्स में खोलें',
    startPointLabel: 'प्रारंभ',
    returnPointLabel: 'वापसी',
    originSuffix: 'प्रारंभिक स्थान',
    returnPrefix: 'वापसी:',
    stopWord: 'पड़ाव',
    morningShort: 'सुबह',
    eveningShort: 'शाम',

    wizardTitle: 'यात्रा योजनाकार',
    stepWord: 'चरण',
    ofWord: 'में से',
    wizardSubtitle: '60% प्रसिद्ध + 40% शांत स्थलों के साथ संतुलित योजना',
    startCityLabel: 'प्रारंभिक शहर',
    startCityPlaceholder: 'जैसे बेंगलुरु, दिल्ली, मुंबई, हैदराबाद',
    startDateLabel: 'प्रारंभ तिथि',
    tripDurationLabel: 'यात्रा अवधि',
    selectStatesLabel: 'लक्ष्य भारतीय राज्य / केंद्र शासित प्रदेश चुनें (अधिकतम 3)',
    surpriseMeBtn: 'सरप्राइज चुनें',
    wizardSearchPlaceholder: 'राज्य, शहर या स्थान लिखें...',
    noMatchingWizard: 'कोई मिलान नहीं मिला। कृपया कोई अन्य भारतीय राज्य या शहर चुनें।',
    balanceRatioLabel: 'स्थल संतुलन अनुपात',
    tranquilMix: 'शांत एवं अनदेखे स्थल (80% ऑफबीट)',
    balancedDefault: 'संतुलित डिफ़ॉल्ट (60/40)',
    iconicMix: 'प्रसिद्ध धरोहरें (80% प्रसिद्ध)',
    adultsLabel: 'वयस्क (18+)',
    childrenLabel: 'बच्चे (<18)',
    seniorsLabel: 'वरिष्ठ नागरिक (60+)',
    childrenAgesLabel: 'बच्चों की आयु (वैकल्पिक)',
    childrenAgesPlaceholder: 'जैसे 4 वर्ष और 9 वर्ष',
    mobilityTitle: 'चलने-फिरने में सहायता की आवश्यकता है?',
    mobilityDesc: 'हम समतल मार्गों और बैटरी कार सुविधाओं को प्राथमिकता देंगे और खड़ी सीढ़ियाँ टालेंगे।',
    mobilityPlaceholder: 'जैसे व्हीलचेयर, वॉकिंग स्टिक, घुटनों की देखभाल',
    healthLabel: 'स्वास्थ्य संबंधी ध्यान या एलर्जी (वैकल्पिक)',
    healthPlaceholder: 'जैसे अस्थमा, पहाड़ी रास्तों में चक्कर आना',
    totalBudgetLabel: 'कुल अनुमानित बजट (रुपये ₹)',
    approxWord: 'लगभग',
    stayStyleLabel: 'यात्रा और ठहरने की शैली',
    budgetStyleLabel: 'बजट',
    budgetDesc: 'हॉस्टल व होमस्टे',
    midStyleLabel: 'आरामदायक',
    midDesc: '3-स्टार और कैब',
    luxuryStyleLabel: 'लक्ज़री',
    luxuryDesc: 'हेरिटेज और रिसॉर्ट',
    transportLabel: 'यात्रा का मुख्य साधन',
    foodLabel: 'भोजन की प्राथमिकता',
    interestsLabel: 'अपनी मुख्य रुचियाँ चुनें (कम से कम 1)',
    avoidCrowdsTitle: 'भीड़भाड़ और व्यस्त समय से बचें',
    avoidCrowdsDesc: 'प्रमुख स्थलों को शांत सुबह में रखें और कम भीड़ वाले स्थल चुनें।',
    dontMindTitle: 'भीड़ से कोई समस्या नहीं / प्रसिद्ध स्थल',
    dontMindDesc: 'प्रमुख प्रसिद्ध पर्यटन स्थलों और बाजारों को प्राथमिकता दें।',
    mustVisitLabel: 'अवश्य देखने योग्य स्थान (वैकल्पिक)',
    mustVisitPlaceholder: 'जैसे आमेर किला, मातंग पहाड़ी सूर्योदय',
    avoidPlacesLabel: 'इन स्थानों से बचें (वैकल्पिक)',
    avoidPlacesPlaceholder: 'जैसे भीड़भाड़ वाले समुद्र तट, खड़ी सीढ़ियाँ',
    backBtn: 'पीछे',
    nextStepBtn: 'अगला चरण',
    generateBtn: 'यात्रा कार्यक्रम बनाएं',
    transOwnCar: 'अपनी कार (रोडट्रिप)',
    transRentedCar: 'किराए की सेल्फ-ड्राइव कार',
    transTrain: 'ट्रेन (एक्सप्रेस / रेलवे)',
    transFlight: 'उड़ान + निजी कैब',
    transRentedBike: 'किराए की मोटरबाइक',
    transBus: 'अंतरराज्यीय बस',
    transMixed: 'मिश्रित परिवहन',
    foodAll: 'सभी / क्षेत्रीय व्यंजन',
    foodVeg: 'केवल शुद्ध शाकाहारी',
    foodJain: 'जैन भोजन',
    foodHalal: 'हलाल प्रमाणित',
    foodVegan: 'वीगन (पूर्णतः वनस्पति आधारित)',
    intHeritage: 'इतिहास और किले',
    intNature: 'प्रकृति और पहाड़',
    intSpiritual: 'मंदिर और आध्यात्म',
    intTrekking: 'ट्रेकिंग और पगडंडी',
    intWildlife: 'वन्यजीव सफारी',
    intBeaches: 'समुद्र तट व द्वीप',
    intFood: 'स्थानीय व्यंजन',
    intAdventure: 'साहसिक खेल',

    emergencyTitle: 'आपातकालीन सहायता मोड',
    offlineReadyBadge: 'ऑफ़लाइन तैयार',
    emergencySubtitle: 'त्वरित चिकित्सा हेल्पलाइन, निकटतम अस्पताल और सुरक्षा प्रोटोकॉल',
    hotlinesHeading: 'अखिल भारतीय टोल-फ्री आपातकालीन नंबर',
    nationalSos: 'राष्ट्रीय आपातकाल',
    freeAmbulance: 'निःशुल्क एम्बुलेंस',
    highwaySos: 'राजमार्ग सहायता',
    touristHelpline: 'पर्यटक हेल्पलाइन',
    medicalSupport: 'प्राथमिक आपातकालीन चिकित्सा सहायता',
    nearestHospital: 'निकटतम जिला अस्पताल',
    distanceLabel: 'दूरी',
    directPhone: 'सीधा फ़ोन',
    nearestPharmacy: 'निकटतम दवाखाना / प्राथमिक उपचार',
    pharmacyStock: 'ओआरएस, पट्टियाँ, ऊँचाई व दर्द निवारक दवाएं उपलब्ध',
    open24Hours: '24 घंटे खुला / स्थानीय बाजार उपलब्ध',
    vitalCheckHeading: 'मार्ग आवश्यक जांच (नेटवर्क, ईंधन व नकद)',
    mobileSignal: 'मोबाइल नेटवर्क',
    nextFuelPump: 'अगला पेट्रोल पंप',
    fromSightseeing: 'दर्शनीय स्थलों से',
    cashAtmStatus: 'नकद / एटीएम स्थिति',
    offlineChecklistHeading: 'अनिवार्य ऑफ़लाइन यात्रा सूची',
    altitudeTitle: 'अधिक ऊँचाई व वन्यजीव सावधानी',
    altitudeDesc:
      '9,000 फीट से ऊपर यात्रा करते समय 48 घंटे आराम से अनुकूलन करें, पर्याप्त पानी पिएं और चिकित्सकीय सलाह मानें। राष्ट्रीय उद्यानों में अधिकृत वाहन से बाहर न निकलें।',
    closeEmergency: 'आपातकालीन पैनल बंद करें',

    photoAttribution: 'मूल फ़ोटो श्रेय',
    openInGoogleMaps: 'गूगल मैप्स में खोलें',

    weatherNowLabel: 'मौसम',
    windShortLabel: 'हवा',
    liveWeatherTag: 'लाइव मौसम',
  },

  kn: {
    brandLogoLeft: 'ಯಾ',
    brandLogoMid: 'ತ್ರಾ',
    brandLogoRight: '',
    brandBadge: 'ಭಾರತ',
    tagline: 'ಭಾರತದ ಆತ್ಮೀಯ ಪ್ರಯಾಣ ಸಂಗಾತಿ',
    currencyCode: 'ರೂಪಾಯಿ',
    navExplore: '36 ಪ್ರದೇಶಗಳು',
    navItinerary: 'ಪ್ರವಾಸ ವೇಳಾಪಟ್ಟಿ',
    navRoutes: 'ಮಾರ್ಗ ಮತ್ತು ನಕ್ಷೆ',
    navBudget: 'ಬಜೆಟ್',
    navChecklists: 'ಪಟ್ಟಿಗಳು',
    planNewTrip: 'ಪ್ರವಾಸ ಯೋಜಿಸಿ',
    sosLabel: 'ತುರ್ತು',
    toggleThemeTitle: 'ರಾತ್ರಿ / ಹಗಲು ಥೀಮ್ ಬದಲಿಸಿ',
    switchLangTitle: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',

    backdropLabel: 'ಹಿನ್ನೆಲೆ',
    stickyInView: 'ಕಾಣುತ್ತಿರುವುದು',
    stickyPlanPrefix: 'ಯೋಜನೆ:',
    clearLabel: 'ತೆರವು',

    heroEyebrow: 'ಭಾರತದ ವಿಶೇಷ ಪ್ರವಾಸಗಳು • 28 ರಾಜ್ಯಗಳು ಮತ್ತು 8 ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳು',
    heroTitleLead: 'ನಿಮ್ಮ ಪ್ರವಾಸದ ಶೈಲಿಗೆ',
    heroTitleHighlight: 'ತಕ್ಕಂತೆ ರೂಪಿಸಿದ ಪ್ರಯಾಣಗಳು',
    heroSubtitleFriendly:
      'ಪ್ರಸಿದ್ಧ ತಾಣಗಳೊಂದಿಗೆ ಶಾಂತ ಸ್ಥಳೀಯ ತಾಣಗಳು, ಲೈವ್ ಹವಾಮಾನ, ಸ್ಪಷ್ಟ ದೈನಂದಿನ ಬಜೆಟ್ ಮತ್ತು ಸ್ಕ್ರಾಲ್ ಮಾಡಿದಂತೆ ಬದಲಾಗುವ ಹಿನ್ನೆಲೆ.',
    whereToLabel: 'ಎಲ್ಲಿಗೆ ಹೋಗಲು ಬಯಸುತ್ತೀರಿ?',
    datesLabel: 'ದಿನಾಂಕ ಮತ್ತು ಅವಧಿ',
    travelersLabel: 'ಪ್ರಯಾಣಿಕರು ಮತ್ತು ಶೈಲಿ',
    daysWord: 'ದಿನಗಳು',
    nightsWord: 'ರಾತ್ರಿಗಳು',
    travelerSingular: 'ಪ್ರಯಾಣಿಕರು',
    travelerPlural: 'ಪ್ರಯಾಣಿಕರು',
    styleBudget: 'ಸರಳ',
    styleMid: 'ಆರಾಮದಾಯಕ',
    styleLuxury: 'ಬುಟೀಕ್',
    craftTrip: 'ಪ್ರವಾಸ ರೂಪಿಸಿ',
    popularIdeasLabel: 'ಜನಪ್ರಿಯ ಆಯ್ಕೆಗಳು:',
    quickIdeas: [
      { label: '5 ದಿನ ಗೋವಾ', query: '5 days ಗೋವಾ' },
      { label: 'ಲಡಾಖ್ ಕಣಿವೆ ಮಾರ್ಗ', query: 'ಲಡಾಖ್' },
      { label: 'ಕೇರಳ ಹಿನ್ನೀರು', query: 'ಕೇರಳ' },
      { label: 'ರಾಜಸ್ಥಾನ ಅರಮನೆಗಳು', query: 'ರಾಜಸ್ಥಾನ' },
      { label: 'ಮೇಘಾಲಯ ಜಲಪಾತಗಳು', query: 'ಮೇಘಾಲಯ' },
    ],
    didYouMean: 'ನೀವು ಹುಡುಕಿದ್ದು ಇದೇನಾ:',
    matchedLabel: 'ಹೊಂದಾಣಿಕೆಯಾದ ತಾಣ',
    buildDaysPlanPrefix: '',
    buildDaysPlanSuffix: 'ಪ್ರವಾಸ ರೂಪಿಸಿ',
    fineTuneBtn: 'ವಿವರಗಳನ್ನು ಬದಲಿಸಿ',

    moodEvery: 'ಎಲ್ಲಾ ಅಭಿರುಚಿ',
    moodHeritage: 'ಪಾರಂಪರಿಕ ತಾಣ',
    moodOffbeat: 'ಶಾಂತ ತಾಣಗಳು',
    moodHills: 'ಬೆಟ್ಟ ಗುಡ್ಡಗಳು',
    moodBeach: 'ಕಡಲತೀರ ಮತ್ತು ದ್ವೀಪ',
    moodSpiritual: 'ಆಧ್ಯಾತ್ಮಿಕ ಪಥ',

    allZones: 'ಸಂಪೂರ್ಣ ಭಾರತ (36)',
    north: 'ಉತ್ತರ ಭಾರತ',
    south: 'ದಕ್ಷಿಣ ಭಾರತ',
    east: 'ಪೂರ್ವ ಭಾರತ',
    west: 'ಪಶ್ಚಿಮ ಭಾರತ',
    central: 'ಮಧ್ಯ ಭಾರತ',
    northEast: 'ಈಶಾನ್ಯ ಭಾರತ',
    islands: 'ದ್ವೀಪ ಮತ್ತು ಕರಾವಳಿ',

    regionsReady: 'ಪ್ರದೇಶಗಳು ಅನ್ವೇಷಣೆಗೆ ಸಿದ್ಧವಾಗಿವೆ',
    balancedMix: 'ಸಮತೋಲಿತ 60% ಪ್ರಸಿದ್ಧ / 40% ಶಾಂತ ತಾಣಗಳು',
    scrollHint: 'ಲೈವ್ ಹಿನ್ನೆಲೆ ಬದಲಿಸಲು ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ ಅಥವಾ ತಾಣದ ಮೇಲೆ ಕರ್ಸರ್ ಇರಿಸಿ',
    sortRecommended: 'ಆಯ್ದ ಕ್ರಮ',
    sortRating: 'ಪ್ರಯಾಣಿಕರ ರೇಟಿಂಗ್',
    sortSeason: 'ಈಗ ಭೇಟಿಗೆ ಉತ್ತಮ',
    listViewTitle: 'ಪಟ್ಟಿ ನೋಟ',
    gridViewTitle: 'ಗ್ರಿಡ್ ನೋಟ',
    emptyTitlePrefix: 'ಯಾವುದೇ ನಿಖರ ತಾಣ ಸಿಗಲಿಲ್ಲ:',
    emptyDesc: 'ದಯವಿಟ್ಟು ವಲಯ ಅಥವಾ ಅಭಿರುಚಿ ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ ಅಥವಾ ಬೇರೆ ರಾಜ್ಯ ಅಥವಾ ನಗರದ ಹೆಸರನ್ನು ಹುಡುಕಿ.',
    showAllRegions: 'ಎಲ್ಲಾ 36 ಪ್ರದೇಶಗಳನ್ನು ತೋರಿಸಿ',

    inBackdropBadge: 'ಹಿನ್ನೆಲೆಯಲ್ಲಿ',
    utBadge: 'ಕೇಂದ್ರಾಡಳಿತ',
    baseHubLabel: 'ಮುಖ್ಯ ಕೇಂದ್ರ',
    indiaWord: 'ಭಾರತ',
    travelersChoice: 'ಪ್ರಯಾಣಿಕರ ಆಯ್ಕೆ',
    reviewsWord: 'ವಿಮರ್ಶೆಗಳು',
    mustSeeLabel: 'ನೋಡಲೇಬೇಕಾದ ತಾಣ:',
    quietEscapeLabel: 'ಶಾಂತ ತಾಣ:',
    permitPrefix: 'ಪರವಾನಗಿ',
    openEntryLabel: 'ಮುಕ್ತ ಪ್ರವೇಶ',
    weatherPlanBBadge: 'ಹವಾಮಾನ ಪರ್ಯಾಯ ಸಿದ್ಧ',
    routeMapReadyBadge: 'ಮಾರ್ಗ ನಕ್ಷೆ ಸಿದ್ಧ',
    exploreTrailLabel: 'ಪ್ರದೇಶದ ಮಾರ್ಗ ನೋಡಿ',
    typicalDailyPace: 'ಅಂದಾಜು ದೈನಂದಿನ ವೆಚ್ಚ',
    perDay: 'ದಿನ',
    homestayLabel: 'ಹೋಂಸ್ಟೇ',
    comfortHotelLabel: 'ಆರಾಮದಾಯಕ ಹೋಟೆಲ್',
    boutiqueResortLabel: 'ಬುಟೀಕ್ ರೆಸಾರ್ಟ್',
    perNightSuffix: 'ರಾತ್ರಿ',
    planThisJourney: 'ಈ ಪ್ರವಾಸ ಯೋಜಿಸಿ',
    previewSpotsSeason: 'ತಾಣಗಳು ಮತ್ತು ಋತು ನೋಡಿ',
    fromLabel: 'ಕನಿಷ್ಠ ವೆಚ್ಚ',
    planShortBtn: 'ಯೋಜಿಸಿ',

    bestTravelWindow: 'ಪ್ರವಾಸಕ್ಕೆ ಉತ್ತಮ ಸಮಯ',
    seasonalSafetyNote: 'ಋತುಮಾನದ ಸುರಕ್ಷತಾ ಸೂಚನೆ',
    permitsToArrange: 'ಮುಂಚಿತವಾಗಿ ಪಡೆಯಬೇಕಾದ ಪರವಾನಗಿಗಳು',
    iconicHighlights60: 'ಪ್ರಸಿದ್ಧ ಆಕರ್ಷಣೆಗಳು (60%)',
    quietCorners40: 'ಶಾಂತ ಸ್ಥಳೀಯ ತಾಣಗಳು (40%)',
    closeBtn: 'ಮುಚ್ಚಿ',
    buildItineraryFor: 'ಪ್ರವಾಸ ವೇಳಾಪಟ್ಟಿ ರಚಿಸಿ:',

    activeJourney: 'ಸಕ್ರಿಯ ಪ್ರವಾಸ',
    showRoutesMap: 'ಮಾರ್ಗ ಮತ್ತು ನಕ್ಷೆ ನೋಡಿ',
    exportTrip: 'PDF ಮುದ್ರಿಸಿ / ಡೌನ್‌ಲೋಡ್',
    shareTrip: 'ಯೋಜನೆ ಹಂಚಿಕೊಳ್ಳಿ',
    modifyPlan: 'ಯೋಜನೆ ಬದಲಿಸಿ',
    toastCraftedPrefix: 'ರಚಿಸಲಾಗಿದೆ:',
    toastSwappedPrefix: 'ಕೆಟ್ಟ ಹವಾಮಾನಕ್ಕಾಗಿ ಚಟುವಟಿಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ — ದಿನ',
    toastShared: 'ಪ್ರವಾಸದ ಲಿಂಕ್ ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಾಗಿದೆ!',
    footerCopyright: '© 2026 ಯಾತ್ರಾ — ಭಾರತದಾದ್ಯಂತ ಚಿಂತನಶೀಲವಾಗಿ ರೂಪಿಸಿದ ಪ್ರಯಾಣಗಳು.',
    footerCoverage: '28 ರಾಜ್ಯಗಳು ಮತ್ತು 8 ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳು',
    footerWeatherCrowd: 'ಲೈವ್ ಹವಾಮಾನ ಮತ್ತು ಜನಸಂದಣಿ ಮಾಹಿತಿ',
    footerAtlasTag: 'ಸ್ಕ್ರಾಲ್-ಆಧಾರಿತ ದೃಶ್ಯ ಅಟ್ಲಾಸ್',
    searchPlaceholder: 'ಯಾವುದೇ ರಾಜ್ಯ, ನಗರ, ದೇವಾಲಯ ಅಥವಾ ಗಿರಿಧಾಮವನ್ನು ಹುಡುಕಿ...',

    smartSchedule: 'ಸ್ಮಾರ್ಟ್ ವೇಳಾಪಟ್ಟಿ',
    fitScoreLabel: 'ಹೊಂದಾಣಿಕೆ ಅಂಕ',
    totalDuration: 'ಒಟ್ಟು ಅವಧಿ',
    balanceMixLabel: 'ಸಮತೋಲನ ಮಿಶ್ರಣ',
    famousWord: 'ಪ್ರಸಿದ್ಧ',
    offbeatWord: 'ಶಾಂತ',
    estTotalCost: 'ಒಟ್ಟು ಅಂದಾಜು ವೆಚ್ಚ',
    viewFullCircuit: 'ಸಂಪೂರ್ಣ ಮಾರ್ಗವನ್ನು ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ',
    dayWord: 'ದಿನ',
    routePrefix: 'ಮಾರ್ಗ',
    kmUnit: 'ಕಿ.ಮೀ',
    hrsUnit: 'ಗಂಟೆಗಳು',
    openDayRoute: 'ಈ ದಿನದ ಮಾರ್ಗವನ್ನು ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',
    rainLabel: 'ಮಳೆ',
    scoreLabel: 'ಅಂಕ',
    enlargePhoto: 'ದೊಡ್ಡ ಚಿತ್ರ ನೋಡಿ',
    hiddenGemLabel: 'ಶಾಂತ ರತ್ನ (ಆಫ್‌ಬೀಟ್)',
    famousHighlightLabel: 'ಪ್ರಸಿದ್ಧ ತಾಣ',
    crowdPrefix: 'ಜನಸಂದಣಿ',
    crowdLow: 'ಕಡಿಮೆ',
    crowdModerate: 'ಮಧ್ಯಮ',
    crowdHigh: 'ಹೆಚ್ಚು',
    crowdVeryHigh: 'ಅತಿ ಹೆಚ್ಚು',
    bestPrefix: 'ಉತ್ತಮ ಸಮಯ',
    entryPrefix: 'ಪ್ರವೇಶ ಶುಲ್ಕ',
    hoursPrefix: 'ಸಮಯ',
    permitLabel: 'ಪರವಾನಗಿ',
    googleMapsBtn: 'ನಕ್ಷೆ ತೆರೆಯಿರಿ',
    revertOutdoor: 'ಹೊರಾಂಗಣಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    badWeatherSwap: 'ಹವಾಮಾನ ಬದಲಾವಣೆ',
    lunchStop: 'ಮಧ್ಯಾಹ್ನದ ಊಟ',
    dinnerStop: 'ರಾತ್ರಿ ಊಟ',
    perPersonShort: 'ವ್ಯಕ್ತಿ',
    safetyBackupsTitle: 'ಸುರಕ್ಷತೆ ಮತ್ತು ಪರ್ಯಾಯ ಯೋಜನೆಗಳು (ಪ್ಲಾನ್ B / ಪ್ಲಾನ್ C)',
    planBLabel: 'ಪ್ಲಾನ್ B (ಹವಾಮಾನ ಅಡಚಣೆ)',
    planCLabel: 'ಪ್ಲಾನ್ C (ವಾಹನ ತೊಂದರೆ / ರಸ್ತೆ ತಡೆ)',
    hospitalLabel: 'ಆಸ್ಪತ್ರೆ',
    networkLabel: 'ನೆಟ್‌ವರ್ಕ್',
    fuelLabel: 'ಇಂಧನ',
    slotMorning: 'ಬೆಳಿಗ್ಗೆ (07:30 - 11:30)',
    slotAfternoon: 'ಮಧ್ಯಾಹ್ನ (12:30 - 04:00)',
    slotEvening: 'ಸಂಜೆ (04:30 - 08:30)',

    expenseEstimatorTitle: 'ರೂಪಾಯಿ ವೆಚ್ಚ ಅಂದಾಜುಗಾರ',
    ratesVerified: 'ಅಕ್ಟೋಬರ್ 2026 ದರಗಳು',
    perTravelerShort: 'ಪ್ರತಿ ಪ್ರಯಾಣಿಕರಿಗೆ',
    forTravelersPrefix: 'ಒಟ್ಟು',
    personSingular: 'ವ್ಯಕ್ತಿಗೆ',
    personPlural: 'ಜನರಿಗೆ',
    budgetLimitLabel: 'ನಿಮ್ಮ ಬಜೆಟ್ ಮಿತಿ',
    flexibleLabel: 'ಹೊಂದಿಕೊಳ್ಳುವ',
    overBudgetLabel: 'ಬಜೆಟ್ ಮೀರಿದೆ',
    withinBudgetLabel: 'ಬಜೆಟ್ ಒಳಗಿದೆ',
    plannedZero: '₹0 ಯೋಜಿತ',
    currentEstimatedLabel: 'ಪ್ರಸ್ತುತ ಅಂದಾಜು',
    ofTargetWord: 'ಗುರಿಯ',
    targetLabel: 'ಗುರಿ',
    savingsTitle: 'ವೆಚ್ಚ ಕಡಿತ ಸಲಹೆಗಳು',
    ofTripTotal: 'ಒಟ್ಟು ಪ್ರವಾಸದ',
    itemizedHeader: 'ವಿವರವಾದ ವೆಚ್ಚ ಪಟ್ಟಿ ಮತ್ತು ಇಂಧನ ದರಗಳು',
    fuelRatesInfo: 'ಪೆಟ್ರೋಲ್: ₹101.50/ಲೀ • ಡೀಸೆಲ್: ₹89.20/ಲೀ',
    colCategory: 'ವೆಚ್ಚದ ವರ್ಗ',
    colDesc: 'ವಿವರಣೆ ಮತ್ತು ಲೆಕ್ಕಾಚಾರ',
    colStatus: 'ಸ್ಥಿತಿ',
    colVerified: 'ಕೊನೆಯ ನವೀಕರಣ',
    colAmount: 'ಮೊತ್ತ (ರೂಪಾಯಿ)',
    totalWithBuffer: 'ಒಟ್ಟು ಅಂದಾಜು ವೆಚ್ಚ (12% ತುರ್ತು ಮೀಸಲು ಸೇರಿ)',
    catTransport: 'ಸಾರಿಗೆ',
    catAccommodation: 'ವಸತಿ',
    catMeals: 'ಊಟ ಮತ್ತು ತಿಂಡಿ',
    catSightseeing: 'ಪ್ರವಾಸಿ ತಾಣಗಳು ಮತ್ತು ಪರವಾನಗಿ',
    catContingency: 'ತುರ್ತು ಮೀಸಲು',
    statusLive: 'ಲೈವ್',
    statusEstimated: 'ಅಂದಾಜು',
    statusClimateAvg: 'ಐತಿಹಾಸಿಕ ಹವಾಮಾನ ಸರಾಸರಿ',

    permitsSectionEyebrow: 'ಅಧಿಕೃತ ಪರವಾನಗಿಗಳು ಮತ್ತು ಅನುಮತಿಗಳು',
    permitsSectionTitle: 'ನಿಮ್ಮ ಮಾರ್ಗಕ್ಕೆ ಅಗತ್ಯವಿರುವ ಪರವಾನಗಿಗಳು',
    noPermitsMsg:
      'ಈ ಮಾರ್ಗಕ್ಕೆ ವಿಶೇಷ ಇನ್ನರ್ ಲೈನ್ ಪರವಾನಗಿ (ILP) ಅಥವಾ ಸಂರಕ್ಷಿತ ಪ್ರದೇಶ ಪರವಾನಗಿ ಅಗತ್ಯವಿಲ್ಲ. ಸಾಮಾನ್ಯ ಸರ್ಕಾರಿ ಗುರುತಿನ ಚೀಟಿ (ಆಧಾರ್ / ಪಾಸ್‌ಪೋರ್ಟ್ / ಮತದಾರರ ಚೀಟಿ) ಸಾಕು.',
    issuingAuthority: 'ನೀಡುವ ಪ್ರಾಧಿಕಾರ',
    applicationGuideline: 'ಅರ್ಜಿ ಮಾರ್ಗಸೂಚಿ',
    estGovtFee: 'ಅಂದಾಜು ಸರ್ಕಾರಿ ಶುಲ್ಕ',
    packingEyebrow: 'ಇಂಟರಾಕ್ಟಿವ್ ಪ್ಯಾಕಿಂಗ್ ಪಟ್ಟಿ',
    packingTitlePrefix: 'ಅಗತ್ಯ ವಸ್ತುಗಳು —',
    packingTitleSuffix: 'ದಿನಗಳ ಪ್ರವಾಸಕ್ಕೆ',
    itemsPackedLabel: 'ವಸ್ತುಗಳು ಪ್ಯಾಕ್ ಆಗಿವೆ',

    routeHubEyebrow: 'ಇಂಟರಾಕ್ಟಿವ್ ಮಾರ್ಗ ಮತ್ತು ನಕ್ಷೆ ಕೇಂದ್ರ',
    routeHubTitle: 'ಎಲ್ಲಾ ಭೇಟಿ ತಾಣಗಳು ಮತ್ತು ಚಾಲನಾ ಮಾರ್ಗಗಳು',
    routeHubSubtitle:
      'ಪ್ರತಿ ತಾಣವೂ ಹೆದ್ದಾರಿ ದೂರ, ಅಂದಾಜು ಚಾಲನಾ ಸಮಯ, ರಸ್ತೆ ಸ್ಥಿತಿ ಮತ್ತು ನೇರ ನ್ಯಾವಿಗೇಷನ್ ಲಿಂಕ್‌ನೊಂದಿಗೆ ಸಂಪರ್ಕಗೊಂಡಿದೆ.',
    allStopsRoute: 'ಎಲ್ಲಾ ನಿಲ್ದಾಣಗಳ ಮಾರ್ಗವನ್ನು ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',
    visitedRouteLabel: 'ಪ್ರವಾಸ ಮಾರ್ಗ',
    stopsWord: 'ನಿಲ್ದಾಣಗಳು',
    allRegionalPlaces: 'ಪ್ರದೇಶದ ಎಲ್ಲಾ ತಾಣಗಳು',
    googleSatellite: 'ಉಪಗ್ರಹ ನೋಟ',
    googleMapsLabel: 'ನಕ್ಷೆ ನೋಟ',
    routesToAllOn: 'ಎಲ್ಲಾ ತಾಣಗಳ ಮಾರ್ಗ: ಚಾಲಿತ',
    routesToAllOff: 'ಇತರ ತಾಣಗಳು: ನಿಲ್ಲಿಸಿದ',
    offbeatGem: 'ಶಾಂತ ತಾಣ',
    famousSight: 'ಪ್ರಸಿದ್ಧ ತಾಣ',
    navigateGoogleMaps: 'ನ್ಯಾವಿಗೇಷನ್ ಆರಂಭಿಸಿ',
    viewPhoto: 'ಚಿತ್ರ ನೋಡಿ',
    routeLegsEyebrow: 'ಹಂತ-ಹಂತದ ಮಾರ್ಗಗಳು ಮತ್ತು ಸಮಯ',
    routeLegsTitle: 'ಎಲ್ಲಾ ನಿಲ್ದಾಣಗಳ ನಡುವಿನ ಚಾಲನಾ ವಿವರಗಳು',
    segmentRoute: 'ಮಾರ್ಗದ ಭಾಗ',
    hoursDriving: 'ಗಂಟೆಗಳ ಚಾಲನೆ',
    openLegMaps: 'ಈ ಹಂತವನ್ನು ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',
    startPointLabel: 'ಆರಂಭ',
    returnPointLabel: 'ವಾಪಸಾತಿ',
    originSuffix: 'ಆರಂಭಿಕ ಸ್ಥಳ',
    returnPrefix: 'ವಾಪಸಾತಿ:',
    stopWord: 'ನಿಲ್ದಾಣ',
    morningShort: 'ಬೆಳಿಗ್ಗೆ',
    eveningShort: 'ಸಂಜೆ',

    wizardTitle: 'ಪ್ರವಾಸ ಯೋಜಕ',
    stepWord: 'ಹಂತ',
    ofWord: 'ರಲ್ಲಿ',
    wizardSubtitle: '60% ಪ್ರಸಿದ್ಧ + 40% ಶಾಂತ ತಾಣಗಳ ಸಮತೋಲಿತ ಯೋಜನೆ',
    startCityLabel: 'ಆರಂಭಿಕ ನಗರ',
    startCityPlaceholder: 'ಉದಾ. ಬೆಂಗಳೂರು, ದೆಹಲಿ, ಮುಂಬೈ, ಹೈದರಾಬಾದ್',
    startDateLabel: 'ಆರಂಭ ದಿನಾಂಕ',
    tripDurationLabel: 'ಪ್ರವಾಸದ ಅವಧಿ',
    selectStatesLabel: 'ಭಾರತೀಯ ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ ಆಯ್ಕೆಮಾಡಿ (ಗರಿಷ್ಠ 3)',
    surpriseMeBtn: 'ಸರ್ಪ್ರೈಸ್ ಆಯ್ಕೆ',
    wizardSearchPlaceholder: 'ರಾಜ್ಯ, ನಗರ ಅಥವಾ ತಾಣವನ್ನು ಟೈಪ್ ಮಾಡಿ...',
    noMatchingWizard: 'ಯಾವುದೇ ಹೊಂದಾಣಿಕೆ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಬೇರೆ ರಾಜ್ಯ ಅಥವಾ ನಗರ ಪ್ರಯತ್ನಿಸಿ.',
    balanceRatioLabel: 'ತಾಣಗಳ ಸಮತೋಲನ ಅನುಪಾತ',
    tranquilMix: 'ಶಾಂತ ಮತ್ತು ಗುಪ್ತ ತಾಣಗಳು (80% ಆಫ್‌ಬೀಟ್)',
    balancedDefault: 'ಸಮತೋಲಿತ (60/40)',
    iconicMix: 'ಪ್ರಸಿದ್ಧ ತಾಣಗಳು (80% ಪ್ರಸಿದ್ಧ)',
    adultsLabel: 'ವಯಸ್ಕರು (18+)',
    childrenLabel: 'ಮಕ್ಕಳು (<18)',
    seniorsLabel: 'ಹಿರಿಯರು (60+)',
    childrenAgesLabel: 'ಮಕ್ಕಳ ವಯಸ್ಸು (ಐಚ್ಛಿಕ)',
    childrenAgesPlaceholder: 'ಉದಾ. 4 ವರ್ಷ ಮತ್ತು 9 ವರ್ಷ',
    mobilityTitle: 'ಚಲನವಲನ ಸಹಾಯ ಅಗತ್ಯವಿದೆಯೇ?',
    mobilityDesc: 'ಸಮತಟ್ಟಾದ ದಾರಿಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡಿ ಕಡಿದಾದ ಮೆಟ್ಟಿಲುಗಳನ್ನು ತಪ್ಪಿಸುತ್ತೇವೆ.',
    mobilityPlaceholder: 'ಉದಾ. ವೀಲ್‌ಚೇರ್, ವಾಕಿಂಗ್ ಸ್ಟಿಕ್, ಮಂಡಿ ಕಾಳಜಿ',
    healthLabel: 'ಆರೋಗ್ಯ ಸ್ಥಿತಿ ಅಥವಾ ಅಲರ್ಜಿ (ಐಚ್ಛಿಕ)',
    healthPlaceholder: 'ಉದಾ. ಆಸ್ತಮಾ, ಘಾಟ್ ರಸ್ತೆಗಳಲ್ಲಿ ವಾಕರಿಕೆ',
    totalBudgetLabel: 'ಒಟ್ಟು ಅಂದಾಜು ಬಜೆಟ್ (ರೂಪಾಯಿ ₹)',
    approxWord: 'ಅಂದಾಜು',
    stayStyleLabel: 'ಪ್ರವಾಸ ಮತ್ತು ವಸತಿ ಶೈಲಿ',
    budgetStyleLabel: 'ಬಜೆಟ್',
    budgetDesc: 'ಹಾಸ್ಟೆಲ್ ಮತ್ತು ಹೋಂಸ್ಟೇ',
    midStyleLabel: 'ಆರಾಮದಾಯಕ',
    midDesc: '3-ಸ್ಟಾರ್ ಮತ್ತು ಕ್ಯಾಬ್',
    luxuryStyleLabel: 'ಐಷಾರಾಮಿ',
    luxuryDesc: 'ಹೆರಿಟೇಜ್ ಮತ್ತು ರೆಸಾರ್ಟ್',
    transportLabel: 'ಪ್ರಮುಖ ಸಾರಿಗೆ ವಿಧಾನ',
    foodLabel: 'ಆಹಾರದ ಆದ್ಯತೆ',
    interestsLabel: 'ನಿಮ್ಮ ಮುಖ್ಯ ಆಸಕ್ತಿಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ (ಕನಿಷ್ಠ 1)',
    avoidCrowdsTitle: 'ಜನಸಂದಣಿ ಮತ್ತು ರಶ್ ಸಮಯವನ್ನು ತಪ್ಪಿಸಿ',
    avoidCrowdsDesc: 'ಪ್ರಸಿದ್ಧ ತಾಣಗಳನ್ನು ಶಾಂತ ಮುಂಜಾನೆ ನಿಗದಿಪಡಿಸಿ; ಶಾಂತ ತಾಣಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡಿ.',
    dontMindTitle: 'ಜನಸಂದಣಿ ಪರವಾಗಿಲ್ಲ / ಪ್ರಸಿದ್ಧ ತಾಣಗಳು',
    dontMindDesc: 'ಪ್ರಮುಖ ಪ್ರಸಿದ್ಧ ಪ್ರವಾಸಿ ತಾಣಗಳು ಮತ್ತು ಮಾರುಕಟ್ಟೆಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡಿ.',
    mustVisitLabel: 'ಖಂಡಿತ ಭೇಟಿ ನೀಡಬೇಕಾದ ತಾಣಗಳು (ಐಚ್ಛಿಕ)',
    mustVisitPlaceholder: 'ಉದಾ. ಹಂಪಿ ಕಲ್ಲಿನ ರಥ, ಮಾತಂಗ ಬೆಟ್ಟ ಸೂರ್ಯೋದಯ',
    avoidPlacesLabel: 'ತಪ್ಪಿಸಬೇಕಾದ ಸ್ಥಳಗಳು (ಐಚ್ಛಿಕ)',
    avoidPlacesPlaceholder: 'ಉದಾ. ಜನನಿಬಿಡ ಬೀಚ್‌ಗಳು, ಕಡಿದಾದ ಮೆಟ್ಟಿಲುಗಳು',
    backBtn: 'ಹಿಂದೆ',
    nextStepBtn: 'ಮುಂದಿನ ಹಂತ',
    generateBtn: 'ಪ್ರವಾಸ ವೇಳಾಪಟ್ಟಿ ರಚಿಸಿ',
    transOwnCar: 'ಸ್ವಂತ ಕಾರು (ರೋಡ್‌ಟ್ರಿಪ್)',
    transRentedCar: 'ಬಾಡಿಗೆ ಸೆಲ್ಫ್-ಡ್ರೈವ್ ಕಾರು',
    transTrain: 'ರೈಲು (ಎಕ್ಸ್‌ಪ್ರೆಸ್ / ರೈಲ್ವೆ)',
    transFlight: 'ವಿಮಾನ + ಖಾಸಗಿ ಕ್ಯಾಬ್',
    transRentedBike: 'ಬಾಡಿಗೆ ಬೈಕ್',
    transBus: 'ಅಂತರರಾಜ್ಯ ಬಸ್',
    transMixed: 'ಮಿಶ್ರ ಸಾರಿಗೆ',
    foodAll: 'ಎಲ್ಲಾ / ಸ್ಥಳೀಯ ಆಹಾರ',
    foodVeg: 'ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ ಮಾತ್ರ',
    foodJain: 'ಜೈನ ಆಹಾರ',
    foodHalal: 'ಹಲಾಲ್ ಪ್ರಮಾಣೀಕೃತ',
    foodVegan: 'ವೀಗನ್ ಆಹಾರ',
    intHeritage: 'ಇತಿಹಾಸ ಮತ್ತು ಕೋಟೆಗಳು',
    intNature: 'ಪ್ರಕೃತಿ ಮತ್ತು ಬೆಟ್ಟಗಳು',
    intSpiritual: 'ದೇವಾಲಯ ಮತ್ತು ಆಧ್ಯಾತ್ಮ',
    intTrekking: 'ಟ್ರೆಕ್ಕಿಂಗ್ ಮತ್ತು ಹಾದಿಗಳು',
    intWildlife: 'ವನ್ಯಜೀವಿ ಸಫಾರಿ',
    intBeaches: 'ಕಡಲತೀರ ಮತ್ತು ದ್ವೀಪಗಳು',
    intFood: 'ಸ್ಥಳೀಯ ಖಾದ್ಯ',
    intAdventure: 'ಸಾಹಸ ಕ್ರೀಡೆಗಳು',

    emergencyTitle: 'ತುರ್ತು ಸಹಾಯ ವಿಧಾನ',
    offlineReadyBadge: 'ಆಫ್‌ಲೈನ್ ಸಿದ್ಧ',
    emergencySubtitle: 'ತುರ್ತು ವೈದ್ಯಕೀಯ ಸಹಾಯವಾಣಿ, ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆ ಮತ್ತು ಸುರಕ್ಷತಾ ಕ್ರಮಗಳು',
    hotlinesHeading: 'ಅಖಿಲ ಭಾರತ ಉಚಿತ ತುರ್ತು ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳು',
    nationalSos: 'ರಾಷ್ಟ್ರೀಯ ತುರ್ತು',
    freeAmbulance: 'ಉಚಿತ ಆಂಬ್ಯುಲೆನ್ಸ್',
    highwaySos: 'ಹೆದ್ದಾರಿ ಸಹಾಯ',
    touristHelpline: 'ಪ್ರವಾಸಿ ಸಹಾಯವಾಣಿ',
    medicalSupport: 'ಪ್ರಾಥಮಿಕ ತುರ್ತು ವೈದ್ಯಕೀಯ ನೆರವು',
    nearestHospital: 'ಹತ್ತಿರದ ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆ',
    distanceLabel: 'ದೂರ',
    directPhone: 'ನೇರ ದೂರವಾಣಿ',
    nearestPharmacy: 'ಹತ್ತಿರದ ಔಷಧಾಲಯ / ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ',
    pharmacyStock: 'ಒಆರ್‌ಎಸ್, ಬ್ಯಾಂಡೇಜ್, ಎತ್ತರ ಹಾಗೂ ನೋವು ನಿವಾರಕ ಔಷಧಗಳು ಲಭ್ಯ',
    open24Hours: '24 ಗಂಟೆ ತೆರೆದಿದೆ / ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆ ಲಭ್ಯ',
    vitalCheckHeading: 'ಮಾರ್ಗದ ಅಗತ್ಯ ಪರಿಶೀಲನೆ (ನೆಟ್‌ವರ್ಕ್, ಇಂಧನ ಮತ್ತು ನಗದು)',
    mobileSignal: 'ಮೊಬೈಲ್ ಸಿಗ್ನಲ್',
    nextFuelPump: 'ಮುಂದಿನ ಪೆಟ್ರೋಲ್ ಬಂಕ್',
    fromSightseeing: 'ಪ್ರವಾಸಿ ತಾಣಗಳಿಂದ',
    cashAtmStatus: 'ನಗದು / ಎಟಿಎಂ ಸ್ಥಿತಿ',
    offlineChecklistHeading: 'ಕಡ್ಡಾಯ ಆಫ್‌ಲೈನ್ ಪ್ರವಾಸ ಪಟ್ಟಿ',
    altitudeTitle: 'ಎತ್ತರ ಪ್ರದೇಶ ಮತ್ತು ವನ್ಯಜೀವಿ ಎಚ್ಚರಿಕೆ',
    altitudeDesc:
      '9,000 ಅಡಿಗಿಂತ ಎತ್ತರದಲ್ಲಿ ಪ್ರಯಾಣಿಸುವಾಗ 48 ಗಂಟೆ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ, ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯಿರಿ ಮತ್ತು ವೈದ್ಯಕೀಯ ಸಲಹೆ ಅನುಸರಿಸಿ. ಅಭಯಾರಣ್ಯಗಳಲ್ಲಿ ವಾಹನದಿಂದ ಇಳಿಯಬೇಡಿ.',
    closeEmergency: 'ತುರ್ತು ಪ್ಯಾನಲ್ ಮುಚ್ಚಿ',

    photoAttribution: 'ಮೂಲ ಛಾಯಾಚಿತ್ರ ಕೃಪೆ',
    openInGoogleMaps: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',

    weatherNowLabel: 'ಹವಾಮಾನ',
    windShortLabel: 'ಗಾಳಿ',
    liveWeatherTag: 'ಲೈವ್ ಹವಾಮಾನ',
  },

  ta: {
    brandLogoLeft: 'யா',
    brandLogoMid: 'த்ரா',
    brandLogoRight: '',
    brandBadge: 'இந்தியா',
    tagline: 'இந்தியாவின் அன்பான பயணத் துணைவன்',
    currencyCode: 'ரூபாய்',
    navExplore: '36 பகுதிகள்',
    navItinerary: 'பயணத் திட்டம்',
    navRoutes: 'வழிகள் & வரைபடம்',
    navBudget: 'பட்ஜெட்',
    navChecklists: 'பட்டியல்கள்',
    planNewTrip: 'பயணம் திட்டமிடு',
    sosLabel: 'அவசரம்',
    toggleThemeTitle: 'இரவு / பகல் தீம் மாற்று',
    switchLangTitle: 'மொழியைத் தேர்ந்தெடு',

    backdropLabel: 'பின்னணி',
    stickyInView: 'தற்போது',
    stickyPlanPrefix: 'திட்டம்:',
    clearLabel: 'நீக்கு',

    heroEyebrow: 'கைவண்ண இந்தியப் பயணங்கள் • 28 மாநிலங்கள் & 8 யூனியன் பிரதேசங்கள்',
    heroTitleLead: 'நீங்கள் பயணிக்கும் விதத்திற்கு',
    heroTitleHighlight: 'ஏற்றவாறு வடிவமைத்த பயணங்கள்',
    heroSubtitleFriendly:
      'புகழ்பெற்ற இடங்களுடன் அமைதியான உள்ளூர் மூலைகள், நேரடி வானிலை மாற்றங்கள், தெளிவான தினசரி செலவுகள் மற்றும் ஸ்க்ரோல் செய்யும்போது மாறும் பின்னணி.',
    whereToLabel: 'எங்கே செல்ல விரும்புகிறீர்கள்?',
    datesLabel: 'தேதி & நாட்கள்',
    travelersLabel: 'பயணிகள் & வசதி',
    daysWord: 'நாட்கள்',
    nightsWord: 'இரவுகள்',
    travelerSingular: 'பயணி',
    travelerPlural: 'பயணிகள்',
    styleBudget: 'எளியது',
    styleMid: 'வசதியானது',
    styleLuxury: 'புடிக்',
    craftTrip: 'பயணத்தை உருவாக்கு',
    popularIdeasLabel: 'பிரபல யோசனைகள்:',
    quickIdeas: [
      { label: '5 நாட்கள் கோவா', query: '5 days கோவா' },
      { label: 'லடாக் மலைப்பாதை', query: 'லடாக்' },
      { label: 'கேரள காயல்கள்', query: 'கேரளா' },
      { label: 'ராஜஸ்தான் அரண்மனைகள்', query: 'ராஜஸ்தான்' },
      { label: 'மேகாலயா நீர்வீழ்ச்சிகள்', query: 'மேகாலயா' },
    ],
    didYouMean: 'நீங்கள் தேடியது இதுவா:',
    matchedLabel: 'பொருந்திய இடம்',
    buildDaysPlanPrefix: '',
    buildDaysPlanSuffix: 'திட்டம் உருவாக்கு',
    fineTuneBtn: 'விருப்பங்களை மாற்று',

    moodEvery: 'எல்லா ரசனைகளும்',
    moodHeritage: 'பாரம்பரியம்',
    moodOffbeat: 'அமைதியான இடங்கள்',
    moodHills: 'மலை வாசஸ்தலங்கள்',
    moodBeach: 'கடற்கரை & தீவுகள்',
    moodSpiritual: 'ஆன்மீகப் பாதைகள்',

    allZones: 'முழு இந்தியா (36)',
    north: 'வட இந்தியா',
    south: 'தென் இந்தியா',
    east: 'கிழக்கு இந்தியா',
    west: 'மேற்கு இந்தியா',
    central: 'மத்திய இந்தியா',
    northEast: 'வடகிழக்கு இந்தியா',
    islands: 'தீவுகள் & கடற்கரை',

    regionsReady: 'பகுதிகள் பயணத்திற்குத் தயார்',
    balancedMix: 'சமநிலையான 60% பிரபலம் / 40% அமைதியான இடங்கள்',
    scrollHint: 'பின்னணியை மாற்ற கீழே ஸ்க்ரோல் செய்யவும் அல்லது இடத்தின் மீது சுட்டியை நகர்த்தவும்',
    sortRecommended: 'பரிந்துரைக்கப்பட்ட வரிசை',
    sortRating: 'பயணிகள் மதிப்பீடு',
    sortSeason: 'இப்போது செல்ல சிறந்தது',
    listViewTitle: 'பட்டியல் காட்சி',
    gridViewTitle: 'கட்டக் காட்சி',
    emptyTitlePrefix: 'பொருத்தமான இடம் கிடைக்கவில்லை:',
    emptyDesc: 'மண்டலம் அல்லது ரசனை வடிப்பானை நீக்கிவிட்டு, வேறு மாநிலம் அல்லது நகரத்தைத் தேடுங்கள்.',
    showAllRegions: 'அனைத்து 36 பகுதிகளையும் காட்டு',

    inBackdropBadge: 'பின்னணியில்',
    utBadge: 'யூனியன் பிரதேசம்',
    baseHubLabel: 'தலைமை நகர்',
    indiaWord: 'இந்தியா',
    travelersChoice: 'பயணிகள் தேர்வு',
    reviewsWord: 'மதிப்புரைகள்',
    mustSeeLabel: 'கட்டாயம் காண:',
    quietEscapeLabel: 'அமைதியான இடம்:',
    permitPrefix: 'அனுமதி',
    openEntryLabel: 'திறந்த அனுமதி',
    weatherPlanBBadge: 'வானிலை மாற்றுத் திட்டம்',
    routeMapReadyBadge: 'வழி வரைபடம் தயார்',
    exploreTrailLabel: 'பகுதிப் பாதையைப் பார்',
    typicalDailyPace: 'தினசரி மதிப்பீட்டு செலவு',
    perDay: 'நாள்',
    homestayLabel: 'ஹோம்ஸ்டே',
    comfortHotelLabel: 'வசதி ஹோட்டல்',
    boutiqueResortLabel: 'புடிக் ரிசார்ட்',
    perNightSuffix: 'இரவு',
    planThisJourney: 'இந்தப் பயணத்தைத் திட்டமிடு',
    previewSpotsSeason: 'இடங்கள் & பருவம் பார்',
    fromLabel: 'தொடக்கம்',
    planShortBtn: 'திட்டமிடு',

    bestTravelWindow: 'செல்ல சிறந்த பருவம்',
    seasonalSafetyNote: 'பருவகால பாதுகாப்பு குறிப்பு',
    permitsToArrange: 'முன்கூட்டியே பெற வேண்டிய அனுமதிகள்',
    iconicHighlights60: 'முக்கிய இடங்கள் (60%)',
    quietCorners40: 'அமைதியான உள்ளூர் மூலைகள் (40%)',
    closeBtn: 'மூடு',
    buildItineraryFor: 'பயணத் திட்டம் உருவாக்கு:',

    activeJourney: 'செயலில் உள்ள பயணம்',
    showRoutesMap: 'வழி & வரைபடம் பார்',
    exportTrip: 'PDF அச்சிடு / பதிவிறக்கு',
    shareTrip: 'பயணத்தைப் பகிர்',
    modifyPlan: 'திட்டத்தை மாற்று',
    toastCraftedPrefix: 'உருவாக்கப்பட்டது:',
    toastSwappedPrefix: 'வானிலை மாற்று செயல்பாடு மாற்றப்பட்டது — நாள்',
    toastShared: 'பயண இணைப்பு நகலெடுக்கப்பட்டது!',
    footerCopyright: '© 2026 யாத்ரா — இந்தியா முழுவதும் அக்கறையுடன் வடிவமைத்த பயணங்கள்.',
    footerCoverage: '28 மாநிலங்கள் & 8 யூனியன் பிரதேசங்கள்',
    footerWeatherCrowd: 'நேரடி வானிலை & கூட்ட நெரிசல்',
    footerAtlasTag: 'ஸ்க்ரோல்-இணைந்த காட்சி அட்லஸ்',
    searchPlaceholder: 'மாநிலம், நகரம், கோவில் அல்லது மலைத்தளத்தைத் தேடுங்கள்...',

    smartSchedule: 'ஸ்மார்ட் அட்டவணை',
    fitScoreLabel: 'பொருத்த மதிப்பெண்',
    totalDuration: 'மொத்த நாட்கள்',
    balanceMixLabel: 'சமநிலை விகிதம்',
    famousWord: 'பிரபலம்',
    offbeatWord: 'அமைதி',
    estTotalCost: 'மொத்த மதிப்பீடு',
    viewFullCircuit: 'முழு பாதையை வரைபடத்தில் பார்',
    dayWord: 'நாள்',
    routePrefix: 'பாதை',
    kmUnit: 'கி.மீ',
    hrsUnit: 'மணி',
    openDayRoute: 'இந்த நாள் வழியை மேப்ஸில் திற',
    rainLabel: 'மழை',
    scoreLabel: 'மதிப்பெண்',
    enlargePhoto: 'பெரிய படம் பார்',
    hiddenGemLabel: 'அமைதியான இடம் (ஆஃப்பீட்)',
    famousHighlightLabel: 'பிரபல இடம்',
    crowdPrefix: 'கூட்டம்',
    crowdLow: 'குறைவு',
    crowdModerate: 'மிதமானது',
    crowdHigh: 'அதிகம்',
    crowdVeryHigh: 'மிக அதிகம்',
    bestPrefix: 'சிறந்த நேரம்',
    entryPrefix: 'நுழைவு கட்டணம்',
    hoursPrefix: 'நேரம்',
    permitLabel: 'அனுமதி',
    googleMapsBtn: 'மேப்ஸ் திற',
    revertOutdoor: 'வெளிப்புறத்திற்குத் திரும்பு',
    badWeatherSwap: 'வானிலை மாற்று',
    lunchStop: 'மதிய உணவு',
    dinnerStop: 'இரவு உணவு',
    perPersonShort: 'நபர்',
    safetyBackupsTitle: 'பாதுகாப்பு & மாற்றுத் திட்டங்கள் (திட்டம் B / திட்டம் C)',
    planBLabel: 'திட்டம் B (வானிலை இடையூறு)',
    planCLabel: 'திட்டம் C (வாகனப் பழுது / சாலைத் தடை)',
    hospitalLabel: 'மருத்துவமனை',
    networkLabel: 'நெட்வொர்க்',
    fuelLabel: 'எரிபொருள்',
    slotMorning: 'காலை (07:30 - 11:30)',
    slotAfternoon: 'மதியம் (12:30 - 04:00)',
    slotEvening: 'மாலை (04:30 - 08:30)',

    expenseEstimatorTitle: 'ரூபாய் செலவு மதிப்பீட்டாளர்',
    ratesVerified: 'அக்டோபர் 2026 விலைகள்',
    perTravelerShort: 'ஒரு பயணிக்கு',
    forTravelersPrefix: 'மொத்தம்',
    personSingular: 'நபருக்கு',
    personPlural: 'நபர்களுக்கு',
    budgetLimitLabel: 'உங்கள் பட்ஜெட் வரம்பு',
    flexibleLabel: 'நெகிழ்வானது',
    overBudgetLabel: 'பட்ஜெட்டை தாண்டியது',
    withinBudgetLabel: 'பட்ஜெட்டுக்குள் உள்ளது',
    plannedZero: '₹0 திட்டமிடப்பட்டது',
    currentEstimatedLabel: 'தற்போதைய மதிப்பீடு',
    ofTargetWord: 'இலக்கில்',
    targetLabel: 'இலக்கு',
    savingsTitle: 'செலவு குறைப்பு பரிந்துரைகள்',
    ofTripTotal: 'மொத்த பயணத்தில்',
    itemizedHeader: 'விரிவான செலவுப் பட்டியல் & எரிபொருள் விலைகள்',
    fuelRatesInfo: 'பெட்ரோல்: ₹101.50/லி • டீசல்: ₹89.20/லி',
    colCategory: 'செலவு வகை',
    colDesc: 'விவரம் & கணக்கீடு',
    colStatus: 'நிலை',
    colVerified: 'புதுப்பிப்பு',
    colAmount: 'தொகை (ரூபாய்)',
    totalWithBuffer: 'மொத்த மதிப்பீட்டு செலவு (12% அவசர இருப்பு உட்பட)',
    catTransport: 'போக்குவரத்து',
    catAccommodation: 'தங்குமிடம்',
    catMeals: 'உணவு',
    catSightseeing: 'சுற்றுலா இடங்கள் & அனுமதி',
    catContingency: 'அவசர இருப்பு',
    statusLive: 'நேரடி',
    statusEstimated: 'மதிப்பீடு',
    statusClimateAvg: 'வரலாற்று காலநிலை சராசரி',

    permitsSectionEyebrow: 'அதிகாரப்பூர்வ அனுமதிகள் & ஒழுங்குமுறைகள்',
    permitsSectionTitle: 'உங்கள் வழித்தடத்திற்கு தேவையான அனுமதிகள்',
    noPermitsMsg:
      'இந்தப் பயணத்திற்கு சிறப்பு உள் எல்லை அனுமதி (ILP) அல்லது பாதுகாக்கப்பட்ட பகுதி அனுமதி தேவையில்லை. சாதாரண அரசு அடையாள அட்டை (ஆதார் / பாஸ்போர்ட் / வாக்காளர் அட்டை) போதுமானது.',
    issuingAuthority: 'வழங்கும் அதிகாரி',
    applicationGuideline: 'விண்ணப்ப வழிமுறை',
    estGovtFee: 'மதிப்பீட்டு அரசு கட்டணம்',
    packingEyebrow: 'செயல்பாட்டு பேக்கிங் பட்டியல்',
    packingTitlePrefix: 'அத்தியாவசியப் பொருட்கள் —',
    packingTitleSuffix: 'பயணத்திற்கு',
    itemsPackedLabel: 'பொருட்கள் தயார்',

    routeHubEyebrow: 'வரைபட வழி & சுற்றுலா மையம்',
    routeHubTitle: 'அனைத்து இடங்கள் & பயண வழிகள்',
    routeHubSubtitle:
      'ஒவ்வொரு இடமும் நெடுஞ்சாலை தூரம், பயண நேரம், சாலை நிலை மற்றும் நேரடி வழிசெலுத்தல் இணைப்புடன் இணைக்கப்பட்டுள்ளது.',
    allStopsRoute: 'அனைத்து நிறுத்தங்களின் வழியை மேப்ஸில் திற',
    visitedRouteLabel: 'பயண வழி',
    stopsWord: 'நிறுத்தங்கள்',
    allRegionalPlaces: 'பகுதியின் அனைத்து இடங்கள்',
    googleSatellite: 'செயற்கைக்கோள் காட்சி',
    googleMapsLabel: 'வரைபடக் காட்சி',
    routesToAllOn: 'அனைத்து இடங்களின் வழிகள்: ஆன்',
    routesToAllOff: 'மற்ற இடங்கள்: ஆஃப்',
    offbeatGem: 'அமைதியான இடம்',
    famousSight: 'பிரபல இடம்',
    navigateGoogleMaps: 'வழிசெலுத்து',
    viewPhoto: 'படம் பார்',
    routeLegsEyebrow: 'படிப்படியான வழி & பயண நேரம்',
    routeLegsTitle: 'அனைத்து நிறுத்தங்களுக்கு இடையிலான பயண விவரம்',
    segmentRoute: 'பகுதி வழி',
    hoursDriving: 'மணி நேரப் பயணம்',
    openLegMaps: 'இந்தப் பகுதியை மேப்ஸில் திற',
    startPointLabel: 'தொடக்கம்',
    returnPointLabel: 'திரும்புதல்',
    originSuffix: 'தொடங்கும் இடம்',
    returnPrefix: 'திரும்பும் இடம்:',
    stopWord: 'நிறுத்தம்',
    morningShort: 'காலை',
    eveningShort: 'மாலை',

    wizardTitle: 'பயணத் திட்டமிடுபவர்',
    stepWord: 'படி',
    ofWord: '/',
    wizardSubtitle: '60% பிரபலம் + 40% அமைதியான இடங்களுடன் சமநிலையான திட்டம்',
    startCityLabel: 'புறப்படும் நகரம்',
    startCityPlaceholder: 'எ.கா. சென்னை, பெங்களூரு, மதுரை, டெல்லி',
    startDateLabel: 'தொடங்கும் தேதி',
    tripDurationLabel: 'பயண நாட்கள்',
    selectStatesLabel: 'இந்திய மாநிலம் / பிரதேசத்தைத் தேர்ந்தெடுக்கவும் (அதிகபட்சம் 3)',
    surpriseMeBtn: 'ஆச்சரியத் தேர்வு',
    wizardSearchPlaceholder: 'மாநிலம், நகரம் அல்லது இடத்தைத் தட்டச்சு செய்க...',
    noMatchingWizard: 'பொருந்தும் இடம் இல்லை. வேறு மாநிலம் அல்லது நகரத்தை முயற்சிக்கவும்.',
    balanceRatioLabel: 'இடங்களின் சமநிலை விகிதம்',
    tranquilMix: 'அமைதியான & மறைந்த இடங்கள் (80% ஆஃப்பீட்)',
    balancedDefault: 'சமநிலை (60/40)',
    iconicMix: 'பிரபல இடங்கள் (80% பிரபலம்)',
    adultsLabel: 'பெரியவர்கள் (18+)',
    childrenLabel: 'குழந்தைகள் (<18)',
    seniorsLabel: 'மூத்த குடிமக்கள் (60+)',
    childrenAgesLabel: 'குழந்தைகளின் வயது (விருப்பம்)',
    childrenAgesPlaceholder: 'எ.கா. 4 மற்றும் 9 வயது',
    mobilityTitle: 'நடமாட்ட உதவி தேவையா?',
    mobilityDesc: 'சமதளப் பாதைகளுக்கு முன்னுரிமை அளித்து செங்குத்தான படிகளைத் தவிர்ப்போம்.',
    mobilityPlaceholder: 'எ.கா. சக்கர நாற்காலி, ஊன்றுகோல், முழங்கால் கவனிப்பு',
    healthLabel: 'உடல்நலக் குறிப்புகள் அல்லது ஒவ்வாமை (விருப்பம்)',
    healthPlaceholder: 'எ.கா. ஆஸ்துமா, மலைப்பாதை குமட்டல்',
    totalBudgetLabel: 'மொத்த மதிப்பீட்டு பட்ஜெட் (ரூபாய் ₹)',
    approxWord: 'சுமார்',
    stayStyleLabel: 'பயணம் & தங்குமிட வகை',
    budgetStyleLabel: 'சிக்கனம்',
    budgetDesc: 'ஹோஸ்டல் & ஹோம்ஸ்டே',
    midStyleLabel: 'வசதி',
    midDesc: '3-நட்சத்திரம் & கார்',
    luxuryStyleLabel: 'உயர்தரம்',
    luxuryDesc: 'பாரம்பரியம் & ரிசார்ட்',
    transportLabel: 'முதன்மைப் போக்குவரத்து',
    foodLabel: 'உணவு விருப்பம்',
    interestsLabel: 'உங்கள் முக்கிய ஆர்வங்களைத் தேர்ந்தெடுக்கவும் (குறைந்தது 1)',
    avoidCrowdsTitle: 'கூட்ட நெரிசலைத் தவிர்க்கவும்',
    avoidCrowdsDesc: 'பிரபல இடங்களை அமைதியான காலை நேரத்தில் திட்டமிடுங்கள்.',
    dontMindTitle: 'கூட்டம் பரவாயில்லை / பிரபல இடங்கள்',
    dontMindDesc: 'முக்கிய சுற்றுலாத் தலங்கள் மற்றும் சந்தைகளுக்கு முன்னுரிமை கொடுங்கள்.',
    mustVisitLabel: 'கட்டாயம் பார்க்க வேண்டிய இடங்கள் (விருப்பம்)',
    mustVisitPlaceholder: 'எ.கா. மதுரை மீனாட்சி கோவில், சூரிய உதய மலை',
    avoidPlacesLabel: 'தவிர்க்க வேண்டிய இடங்கள் (விருப்பம்)',
    avoidPlacesPlaceholder: 'எ.கா. கூட்டமான கடற்கரை, செங்குத்தான படிகள்',
    backBtn: 'பின்செல்',
    nextStepBtn: 'அடுத்த படி',
    generateBtn: 'பயணத் திட்டம் உருவாக்கு',
    transOwnCar: 'சொந்த கார்',
    transRentedCar: 'வாடகை கார்',
    transTrain: 'ரயில் (எக்ஸ்பிரஸ்)',
    transFlight: 'விமானம் + கார்',
    transRentedBike: 'வாடகை பைக்',
    transBus: 'பேருந்து',
    transMixed: 'கலப்பு போக்குவரத்து',
    foodAll: 'அனைத்து / உள்ளூர் உணவுகள்',
    foodVeg: 'சுத்த சைவம் மட்டும்',
    foodJain: 'ஜைன உணவு',
    foodHalal: 'ஹலால் சான்றளிக்கப்பட்டது',
    foodVegan: 'வீகன் உணவு',
    intHeritage: 'வரலாறு & கோட்டைகள்',
    intNature: 'இயற்கை & மலைகள்',
    intSpiritual: 'கோவில்கள் & ஆன்மீகம்',
    intTrekking: 'மலையேற்றம்',
    intWildlife: 'வனவிலங்கு சஃபாரி',
    intBeaches: 'கடற்கரை & தீவுகள்',
    intFood: 'உணவுப் பயணம்',
    intAdventure: 'சாகச விளையாட்டு',

    emergencyTitle: 'அவசர உதவி முறை',
    offlineReadyBadge: 'ஆஃப்லைன் தயார்',
    emergencySubtitle: 'அவசர மருத்துவ எண்கள், அருகிலுள்ள மருத்துவமனை & பாதுகாப்பு விதிகள்',
    hotlinesHeading: 'அகில இந்திய கட்டணமில்லா அவசர எண்கள்',
    nationalSos: 'தேசிய அவசர எண்',
    freeAmbulance: 'இலவச ஆம்புலன்ஸ்',
    highwaySos: 'நெடுஞ்சாலை உதவி',
    touristHelpline: 'சுற்றுலா உதவி',
    medicalSupport: 'முதன்மை அவசர மருத்துவ உதவி',
    nearestHospital: 'அருகிலுள்ள மாவட்ட மருத்துவமனை',
    distanceLabel: 'தூரம்',
    directPhone: 'நேரடி தொலைபேசி',
    nearestPharmacy: 'அருகிலுள்ள மருந்தகம் / முதலுதவி',
    pharmacyStock: 'ஓஆர்எஸ், கட்டுத்துணி, உயர & வலி நிவாரணி மருந்துகள் உள்ளன',
    open24Hours: '24 மணி நேரம் திறந்திருக்கும் / உள்ளூர் சந்தை',
    vitalCheckHeading: 'பயண வழி முக்கிய சரிபார்ப்பு (நெட்வொர்க், எரிபொருள் & பணம்)',
    mobileSignal: 'மொபைல் சிக்னல்',
    nextFuelPump: 'அடுத்த பெட்ரோல் பங்க்',
    fromSightseeing: 'சுற்றுலா இடங்களிலிருந்து',
    cashAtmStatus: 'பணம் / ஏடிஎம் நிலை',
    offlineChecklistHeading: 'கட்டாய ஆஃப்லைன் பயணப் பட்டியல்',
    altitudeTitle: 'உயரப் பகுதி & வனவிலங்கு எச்சரிக்கை',
    altitudeDesc:
      '9,000 அடிக்கு மேல் பயணிக்கும்போது 48 மணி நேரம் ஓய்வெடுத்து பழகவும், போதிய தண்ணீர் குடிக்கவும். வனவிலங்கு பூங்காக்களில் வாகனத்தை விட்டு இறங்க வேண்டாம்.',
    closeEmergency: 'அவசரப் பலகையை மூடு',

    photoAttribution: 'அசல் புகைப்படக் குறிப்பு',
    openInGoogleMaps: 'கூகுள் மேப்ஸில் திற',

    weatherNowLabel: 'வானிலை',
    windShortLabel: 'காற்று',
    liveWeatherTag: 'நேரடி வானிலை',
  },

  te: {
    brandLogoLeft: 'యా',
    brandLogoMid: 'త్ర',
    brandLogoRight: '',
    brandBadge: 'భారత్',
    tagline: 'భారతదేశ ఆత్మీయ ప్రయాణ నేస్తం',
    currencyCode: 'రూపాయి',
    navExplore: '36 ప్రాంతాలు',
    navItinerary: 'ప్రయాణ ప్రణాళిక',
    navRoutes: 'మార్గాలు & మ్యాప్',
    navBudget: 'బడ్జెట్',
    navChecklists: 'జాబితాలు',
    planNewTrip: 'ట్రిప్ ప్లాన్ చేయి',
    sosLabel: 'అత్యవసరం',
    toggleThemeTitle: 'రాత్రి / పగలు థీమ్ మార్చు',
    switchLangTitle: 'భాషను ఎంచుకోండి',

    backdropLabel: 'నేపథ్యం',
    stickyInView: 'ప్రస్తుతం',
    stickyPlanPrefix: 'ప్లాన్:',
    clearLabel: 'తొలగించు',

    heroEyebrow: 'ప్రత్యేక భారతీయ యాత్రలు • 28 రాష్ట్రాలు & 8 కేంద్రపాలిత ప్రాంతాలు',
    heroTitleLead: 'మీరు ప్రయాణించే తీరుకు',
    heroTitleHighlight: 'తగినట్లు రూపొందించిన యాత్రలు',
    heroSubtitleFriendly:
      'ప్రసిద్ధ ప్రదేశాలతో పాటు ప్రశాంతమైన స్థానిక ప్రాంతాలు, లైవ్ వాతావరణం, స్పష్టమైన రోజువారీ ఖర్చులు మరియు స్క్రోల్‌తో మారే నేపథ్యం.',
    whereToLabel: 'ఎక్కడికి వెళ్లాలని ఉంది?',
    datesLabel: 'తేదీలు & రోజులు',
    travelersLabel: 'ప్రయాణికులు & శైలి',
    daysWord: 'రోజులు',
    nightsWord: 'రాత్రులు',
    travelerSingular: 'ప్రయాణికుడు',
    travelerPlural: 'ప్రయాణికులు',
    styleBudget: 'సాధారణ',
    styleMid: 'సౌకర్యవంతం',
    styleLuxury: 'బుటీక్',
    craftTrip: 'ట్రిప్ రూపొందించు',
    popularIdeasLabel: 'ప్రసిద్ధ సూచనలు:',
    quickIdeas: [
      { label: '5 రోజులు గోవా', query: '5 days గోవా' },
      { label: 'లడఖ్ కనుమ దారి', query: 'లడఖ్' },
      { label: 'కేరళ బ్యాక్‌వాటర్స్', query: 'కేరళ' },
      { label: 'రాజస్థాన్ కోటలు', query: 'రాజస్థాన్' },
      { label: 'మేఘాలయ జలపాతాలు', query: 'మేఘాలయ' },
    ],
    didYouMean: 'మీరు వెతికింది ఇదేనా:',
    matchedLabel: 'సరిపోలిన ప్రదేశం',
    buildDaysPlanPrefix: '',
    buildDaysPlanSuffix: 'ప్రణాళిక రూపొందించు',
    fineTuneBtn: 'వివరాలు మార్చు',

    moodEvery: 'అన్ని అభిరుచులు',
    moodHeritage: 'సజీవ వారసత్వం',
    moodOffbeat: 'ప్రశాంత ప్రాంతాలు',
    moodHills: 'కొండలు & లోయలు',
    moodBeach: 'తీరాలు & దీవులు',
    moodSpiritual: 'ఆధ్యాత్మిక మార్గాలు',

    allZones: 'మొత్తం భారత్ (36)',
    north: 'ఉత్తర భారత్',
    south: 'దక్షిణ భారత్',
    east: 'తూర్పు భారత్',
    west: 'పడమర భారత్',
    central: 'మధ్య భారత్',
    northEast: 'ఈశాన్య భారత్',
    islands: 'దీవులు & తీర ప్రాంతం',

    regionsReady: 'ప్రాంతాలు అన్వేషించడానికి సిద్ధంగా ఉన్నాయి',
    balancedMix: 'సమతుల్య 60% ప్రసిద్ధ / 40% ప్రశాంత ప్రదేశాలు',
    scrollHint: 'నేపథ్యాన్ని మార్చడానికి కిందకు స్క్రోల్ చేయండి లేదా ప్రదేశంపై కర్సర్ ఉంచండి',
    sortRecommended: 'ఎంచుకున్న క్రమం',
    sortRating: 'ప్రయాణికుల రేటింగ్',
    sortSeason: 'ఇప్పుడు వెళ్లడానికి ఉత్తమం',
    listViewTitle: 'జాబితా వీక్షణ',
    gridViewTitle: 'గ్రిడ్ వీక్షణ',
    emptyTitlePrefix: 'సరిపోలిన ప్రదేశం దొరకలేదు:',
    emptyDesc: 'దయచేసి ఫిల్టర్లను తొలగించి వేరే రాష్ట్రం, నగరం లేదా ప్రదేశం పేరుతో వెతకండి.',
    showAllRegions: 'అన్ని 36 ప్రాంతాలను చూపించు',

    inBackdropBadge: 'నేపథ్యంలో',
    utBadge: 'కేంద్రపాలిత',
    baseHubLabel: 'ప్రధాన కేంద్రం',
    indiaWord: 'భారత్',
    travelersChoice: 'ప్రయాణికుల ఎంపిక',
    reviewsWord: 'సమీక్షలు',
    mustSeeLabel: 'తప్పక చూడవలసినవి:',
    quietEscapeLabel: 'ప్రశాంత ప్రదేశం:',
    permitPrefix: 'అనుమతి',
    openEntryLabel: 'ఉచిత / సాధారణ ప్రవేశం',
    weatherPlanBBadge: 'వాతావరణ బ్యాకప్ ఉంది',
    routeMapReadyBadge: 'రూట్ మ్యాప్ సిద్ధం',
    exploreTrailLabel: 'ప్రాంత మార్గాన్ని చూడండి',
    typicalDailyPace: 'రోజువారీ అంచనా ఖర్చు',
    perDay: 'రోజు',
    homestayLabel: 'హోమ్‌స్టే',
    comfortHotelLabel: 'సౌకర్య హోటల్',
    boutiqueResortLabel: 'బుటీక్ రిసార్ట్',
    perNightSuffix: 'రాత్రి',
    planThisJourney: 'ఈ యాత్రను ప్లాన్ చేయి',
    previewSpotsSeason: 'ప్రదేశాలు & సీజన్ చూడండి',
    fromLabel: 'కనీస ఖర్చు',
    planShortBtn: 'ప్లాన్',

    bestTravelWindow: 'ప్రయాణానికి ఉత్తమ సమయం',
    seasonalSafetyNote: 'సీజనల్ భద్రతా సూచన',
    permitsToArrange: 'ముందుగా తీసుకోవాల్సిన అనుమతులు',
    iconicHighlights60: 'ప్రధాన ఆకర్షణలు (60%)',
    quietCorners40: 'ప్రశాంత స్థానిక ప్రదేశాలు (40%)',
    closeBtn: 'మూసివేయి',
    buildItineraryFor: 'యాత్ర ప్రణాళిక రూపొందించు:',

    activeJourney: 'ప్రస్తుత యాత్ర',
    showRoutesMap: 'రూట్ & మ్యాప్ చూడండి',
    exportTrip: 'PDF ప్రింట్ / డౌన్‌లోడ్',
    shareTrip: 'యాత్రను షేర్ చేయి',
    modifyPlan: 'ప్లాన్ మార్చు',
    toastCraftedPrefix: 'రూపొందించబడింది:',
    toastSwappedPrefix: 'ప్రతికూల వాతావరణానికి కార్యాచరణ మార్చబడింది — రోజు',
    toastShared: 'యాత్ర లింక్ క్లిప్‌బోర్డ్‌కు కాపీ చేయబడింది!',
    footerCopyright: '© 2026 యాత్ర — భారతదేశం అంతటా ఆలోచనాత్మకంగా రూపొందించిన ప్రయాణాలు.',
    footerCoverage: '28 రాష్ట్రాలు & 8 కేంద్రపాలిత ప్రాంతాలు',
    footerWeatherCrowd: 'లైవ్ వాతావరణం & రద్దీ నియంత్రణ',
    footerAtlasTag: 'స్క్రోల్-ఆధారిత దృశ్య అట్లాస్',
    searchPlaceholder: 'ఏదైనా రాష్ట్రం, నగరం, ఆలయం లేదా హిల్ స్టేషన్ వెతకండి...',

    smartSchedule: 'స్మార్ట్ షెడ్యూల్',
    fitScoreLabel: 'సరిపోలిక స్కోర్',
    totalDuration: 'మొత్తం వ్యవధి',
    balanceMixLabel: 'సమతుల్య నిష్పత్తి',
    famousWord: 'ప్రసిద్ధ',
    offbeatWord: 'ప్రశాంత',
    estTotalCost: 'మొత్తం అంచనా ఖర్చు',
    viewFullCircuit: 'పూర్తి మార్గాన్ని మ్యాప్‌లో చూడండి',
    dayWord: 'రోజు',
    routePrefix: 'మార్గం',
    kmUnit: 'కి.మీ',
    hrsUnit: 'గంటలు',
    openDayRoute: 'ఈ రోజు రూట్‌ను మ్యాప్స్‌లో తెరవండి',
    rainLabel: 'వర్షం',
    scoreLabel: 'స్కోర్',
    enlargePhoto: 'పెద్ద చిత్రం చూడండి',
    hiddenGemLabel: 'ప్రశాంత రత్నం (ఆఫ్‌బీట్)',
    famousHighlightLabel: 'ప్రసిద్ధ ప్రదేశం',
    crowdPrefix: 'రద్దీ',
    crowdLow: 'తక్కువ',
    crowdModerate: 'మధ్యస్థం',
    crowdHigh: 'ఎక్కువ',
    crowdVeryHigh: 'చాలా ఎక్కువ',
    bestPrefix: 'ఉత్తమ సమయం',
    entryPrefix: 'ప్రవేశ రుసుము',
    hoursPrefix: 'సమయం',
    permitLabel: 'అనుమతి',
    googleMapsBtn: 'మ్యాప్స్ తెరువు',
    revertOutdoor: 'బయటి కార్యక్రమానికి తిరిగి వెళ్ళు',
    badWeatherSwap: 'వాతావరణ మార్పు',
    lunchStop: 'మధ్యాహ్న భోజనం',
    dinnerStop: 'రాత్రి భోజనం',
    perPersonShort: 'వ్యక్తి',
    safetyBackupsTitle: 'భద్రత & ప్రత్యామ్నాయ ప్రణాళికలు (ప్లాన్ B / ప్లాన్ C)',
    planBLabel: 'ప్లాన్ B (వాతావరణ అంతరాయం)',
    planCLabel: 'ప్లాన్ C (వాహన లోపం / రోడ్డు మూసివేత)',
    hospitalLabel: 'ఆసుపత్రి',
    networkLabel: 'నెట్‌వర్క్',
    fuelLabel: 'ఇంధనం',
    slotMorning: 'ఉదయం (07:30 - 11:30)',
    slotAfternoon: 'మధ్యాహ్నం (12:30 - 04:00)',
    slotEvening: 'సాయంత్రం (04:30 - 08:30)',

    expenseEstimatorTitle: 'రూపాయి ఖర్చు అంచనా',
    ratesVerified: 'అక్టోబర్ 2026 ధరలు',
    perTravelerShort: 'ఒక ప్రయాణికుడికి',
    forTravelersPrefix: 'మొత్తం',
    personSingular: 'వ్యక్తికి',
    personPlural: 'మందికి',
    budgetLimitLabel: 'మీ బడ్జెట్ పరిమితి',
    flexibleLabel: 'సరళమైనది',
    overBudgetLabel: 'బడ్జెట్ మించింది',
    withinBudgetLabel: 'బడ్జెట్‌లో ఉంది',
    plannedZero: '₹0 ప్రణాళిక',
    currentEstimatedLabel: 'ప్రస్తుత అంచనా',
    ofTargetWord: 'లక్ష్యంలో',
    targetLabel: 'లక్ష్యం',
    savingsTitle: 'ఖర్చు తగ్గింపు సూచనలు',
    ofTripTotal: 'మొత్తం యాత్రలో',
    itemizedHeader: 'వివరమైన ఖర్చు జాబితా & ఇంధన ధరలు',
    fuelRatesInfo: 'పెట్రోల్: ₹101.50/లీ • డీజిల్: ₹89.20/లీ',
    colCategory: 'ఖర్చు వర్గం',
    colDesc: 'వివరణ & లెక్కింపు',
    colStatus: 'స్థితి',
    colVerified: 'తాజాది',
    colAmount: 'మొత్తం (రూపాయలు)',
    totalWithBuffer: 'మొత్తం అంచనా ఖర్చు (12% అత్యవసర నిధితో కలిపి)',
    catTransport: 'రవాణా',
    catAccommodation: 'వసతి',
    catMeals: 'భోజనం & ఆహారం',
    catSightseeing: 'సందర్శనలు & అనుమతులు',
    catContingency: 'అత్యవసర నిధి',
    statusLive: 'లైవ్',
    statusEstimated: 'అంచనా',
    statusClimateAvg: 'చారిత్రక వాతావరణ సగటు',

    permitsSectionEyebrow: 'అధికారిక అనుమతులు & నిబంధనలు',
    permitsSectionTitle: 'మీ మార్గానికి అవసరమైన అనుమతులు',
    noPermitsMsg:
      'ఈ మార్గానికి ప్రత్యేక ఇన్నర్ లైన్ అనుమతి (ILP) లేదా రక్షిత ప్రాంత అనుమతి అవసరం లేదు. సాధారణ ప్రభుత్వ గుర్తింపు కార్డు (ఆధార్ / పాస్‌పోర్ట్ / ఓటర్ కార్డు) సరిపోతుంది.',
    issuingAuthority: 'జారీ చేసే అధికారి',
    applicationGuideline: 'దరఖాస్తు మార్గదర్శి',
    estGovtFee: 'అంచనా ప్రభుత్వ రుసుము',
    packingEyebrow: 'ఇంటరాక్టివ్ ప్యాకింగ్ జాబితా',
    packingTitlePrefix: 'అవసరమైన వస్తువులు —',
    packingTitleSuffix: 'రోజుల యాత్రకు',
    itemsPackedLabel: 'వస్తువులు సిద్ధం',

    routeHubEyebrow: 'ఇంటరాక్టివ్ మ్యాప్స్ రూట్ కేంద్రం',
    routeHubTitle: 'సందర్శించే ప్రదేశాలు & డ్రైవింగ్ మార్గాలు',
    routeHubSubtitle:
      'ప్రతి ప్రదేశం హైవే దూరం, అంచనా డ్రైవింగ్ సమయం, రహదారి పరిస్థితి మరియు నేరుగా నావిగేషన్ లింక్‌తో అనుసంధానించబడింది.',
    allStopsRoute: 'అన్ని స్టాప్‌ల రూట్‌ను మ్యాప్స్‌లో తెరవండి',
    visitedRouteLabel: 'సందర్శన మార్గం',
    stopsWord: 'స్టాప్‌లు',
    allRegionalPlaces: 'ప్రాంతంలోని అన్ని ప్రదేశాలు',
    googleSatellite: 'శాటిలైట్ వీక్షణ',
    googleMapsLabel: 'మ్యాప్ వీక్షణ',
    routesToAllOn: 'అన్ని ప్రదేశాల దారులు: ఆన్',
    routesToAllOff: 'ఇతర ప్రదేశాలు: ఆఫ్',
    offbeatGem: 'ప్రశాంత ప్రదేశం',
    famousSight: 'ప్రసిద్ధ ప్రదేశం',
    navigateGoogleMaps: 'నావిగేషన్ ప్రారంభించు',
    viewPhoto: 'ఫోటో చూడు',
    routeLegsEyebrow: 'దశలవారీ మార్గాలు & ప్రయాణ సమయం',
    routeLegsTitle: 'అన్ని స్టాప్‌ల మధ్య డ్రైవింగ్ వివరాలు',
    segmentRoute: 'విభాగ మార్గం',
    hoursDriving: 'గంటల డ్రైవింగ్',
    openLegMaps: 'ఈ భాగాన్ని మ్యాప్స్‌లో తెరవండి',
    startPointLabel: 'ప్రారంభం',
    returnPointLabel: 'తిరుగు ప్రయాణం',
    originSuffix: 'ప్రారంభ స్థలం',
    returnPrefix: 'తిరిగి రావడం:',
    stopWord: 'స్టాప్',
    morningShort: 'ఉదయం',
    eveningShort: 'సాయంత్రం',

    wizardTitle: 'ట్రిప్ ప్లానర్',
    stepWord: 'దశ',
    ofWord: '/',
    wizardSubtitle: '60% ప్రసిద్ధ + 40% ప్రశాంత ప్రదేశాలతో సమతుల్య ప్రణాళిక',
    startCityLabel: 'బయలుదేరే నగరం',
    startCityPlaceholder: 'ఉదా. హైదరాబాద్, విజయవాడ, బెంగళూరు, ఢిల్లీ',
    startDateLabel: 'ప్రారంభ తేదీ',
    tripDurationLabel: 'ప్రయాణ వ్యవధి',
    selectStatesLabel: 'భారతీయ రాష్ట్రం / ప్రాంతాన్ని ఎంచుకోండి (గరిష్టంగా 3)',
    surpriseMeBtn: 'సర్‌ప్రైజ్ ఎంపిక',
    wizardSearchPlaceholder: 'రాష్ట్రం, నగరం లేదా ప్రదేశం టైప్ చేయండి...',
    noMatchingWizard: 'సరిపోలిన ప్రదేశం దొరకలేదు. దయచేసి వేరే రాష్ట్రం లేదా నగరాన్ని ప్రయత్నించండి.',
    balanceRatioLabel: 'ప్రదేశాల సమతుల్య నిష్పత్తి',
    tranquilMix: 'ప్రశాంత & దాగి ఉన్న రత్నాలు (80% ఆఫ్‌బీట్)',
    balancedDefault: 'సమతుల్యం (60/40)',
    iconicMix: 'ప్రసిద్ధ ప్రదేశాలు (80% ప్రసిద్ధ)',
    adultsLabel: 'పెద్దలు (18+)',
    childrenLabel: 'పిల్లలు (<18)',
    seniorsLabel: 'సీనియర్లు (60+)',
    childrenAgesLabel: 'పిల్లల వయస్సు (ఐచ్ఛికం)',
    childrenAgesPlaceholder: 'ఉదా. 4 ఏళ్ళు మరియు 9 ఏళ్ళు',
    mobilityTitle: 'నడక సహాయం అవసరమా?',
    mobilityDesc: 'సమతల మార్గాలకు ప్రాధాన్యత ఇచ్చి కఠినమైన మెట్లను నివారిస్తాము.',
    mobilityPlaceholder: 'ఉదా. వీల్‌చెయిర్, వాకింగ్ స్టిక్, మోకాలి జాగ్రత్త',
    healthLabel: 'ఆరోగ్య వివరాలు లేదా అలెర్జీలు (ఐచ్ఛికం)',
    healthPlaceholder: 'ఉదా. ఆస్తమా, ఘాట్ రోడ్లలో వాంతులు',
    totalBudgetLabel: 'మొత్తం అంచనా బడ్జెట్ (రూపాయలు ₹)',
    approxWord: 'సుమారు',
    stayStyleLabel: 'ప్రయాణ & వసతి శైలి',
    budgetStyleLabel: 'బడ్జెట్',
    budgetDesc: 'హాస్టల్ & హోమ్‌స్టే',
    midStyleLabel: 'సౌకర్యం',
    midDesc: '3-స్టార్ & క్యాబ్',
    luxuryStyleLabel: 'లగ్జరీ',
    luxuryDesc: 'హెరిటేజ్ & రిసార్ట్',
    transportLabel: 'ప్రధాన రవాణా విధానం',
    foodLabel: 'ఆహార ప్రాధాన్యత',
    interestsLabel: 'మీ ప్రధాన ఆసక్తులను ఎంచుకోండి (కనీసం 1)',
    avoidCrowdsTitle: 'రద్దీ & బిజీ సమయాలను నివారించండి',
    avoidCrowdsDesc: 'ప్రసిద్ధ ప్రదేశాలను ప్రశాంత ఉదయం వేళల్లో ఉంచి తక్కువ రద్దీ స్థలాలకు ప్రాధాన్యత ఇస్తాము.',
    dontMindTitle: 'రద్దీ పర్వాలేదు / ప్రసిద్ధ స్థలాలు',
    dontMindDesc: 'ప్రధాన పర్యాటక ఆకర్షణలు మరియు మార్కెట్లకు ప్రాధాన్యత ఇస్తాము.',
    mustVisitLabel: 'తప్పక చూడాల్సిన ప్రదేశాలు (ఐచ్ఛికం)',
    mustVisitPlaceholder: 'ఉదా. అరకు లోయ, హంపి రథం',
    avoidPlacesLabel: 'నివారించాల్సిన ప్రదేశాలు (ఐచ్ఛికం)',
    avoidPlacesPlaceholder: 'ఉదా. రద్దీ బీచ్‌లు, ఎత్తైన మెట్లు',
    backBtn: 'వెనుకకు',
    nextStepBtn: 'తదుపరి దశ',
    generateBtn: 'ప్రణాళిక రూపొందించు',
    transOwnCar: 'స్వంత కారు',
    transRentedCar: 'అద్దె సెల్ఫ్-డ్రైవ్ కారు',
    transTrain: 'రైలు (ఎక్స్‌ప్రెస్)',
    transFlight: 'విమానం + ప్రైవేట్ క్యాబ్',
    transRentedBike: 'అద్దె బైక్',
    transBus: 'బస్సు',
    transMixed: 'మిశ్రమ రవాణా',
    foodAll: 'అన్ని / స్థానిక వంటకాలు',
    foodVeg: 'కేవలం శాకాహారం',
    foodJain: 'జైన ఆహారం',
    foodHalal: 'హలాల్ సర్టిఫైడ్',
    foodVegan: 'వీగన్ ఆహారం',
    intHeritage: 'చరిత్ర & కోటలు',
    intNature: 'ప్రకృతి & కొండలు',
    intSpiritual: 'ఆలయాలు & ఆధ్యాత్మికం',
    intTrekking: 'ట్రెక్కింగ్',
    intWildlife: 'వన్యప్రాణి సఫారీ',
    intBeaches: 'తీరాలు & దీవులు',
    intFood: 'ఆహార యాత్ర',
    intAdventure: 'సాహస క్రీడలు',

    emergencyTitle: 'అత్యవసర సహాయ మోడ్',
    offlineReadyBadge: 'ఆఫ్‌లైన్ సిద్ధం',
    emergencySubtitle: 'అత్యవసర వైద్య నంబర్లు, సమీప ఆసుపత్రి & భద్రతా సూచనలు',
    hotlinesHeading: 'అఖిల భారత టోల్-ఫ్రీ అత్యవసర నంబర్లు',
    nationalSos: 'జాతీయ అత్యవసరం',
    freeAmbulance: 'ఉచిత అంబులెన్స్',
    highwaySos: 'హైవే సహాయం',
    touristHelpline: 'పర్యాటక సహాయం',
    medicalSupport: 'ప్రాథమిక అత్యవసర వైద్య సహాయం',
    nearestHospital: 'సమీప జిల్లా ఆసుపత్రి',
    distanceLabel: 'దూరం',
    directPhone: 'నేరుగా ఫోన్',
    nearestPharmacy: 'సమీప ఫార్మసీ / ప్రథమ చికిత్స',
    pharmacyStock: 'ఓఆర్ఎస్, బ్యాండేజీలు, ఎత్తు & నొప్పి మందులు అందుబాటులో ఉన్నాయి',
    open24Hours: '24 గంటలు తెరిచి ఉంటుంది / స్థానిక మార్కెట్',
    vitalCheckHeading: 'మార్గ ముఖ్య తనిఖీ (నెట్‌వర్క్, ఇంధనం & నగదు)',
    mobileSignal: 'మొబైల్ సిగ్నల్',
    nextFuelPump: 'తదుపరి పెట్రోల్ బంక్',
    fromSightseeing: 'సందర్శన స్థలాల నుండి',
    cashAtmStatus: 'నగదు / ఏటీఎం స్థితి',
    offlineChecklistHeading: 'తప్పనిసరి ఆఫ్‌లైన్ ప్రయాణ జాబితా',
    altitudeTitle: 'ఎత్తైన ప్రాంతం & వన్యప్రాణి జాగ్రత్త',
    altitudeDesc:
      '9,000 అడుగుల కంటే ఎత్తుకు వెళ్ళినప్పుడు 48 గంటలు విశ్రాంతి తీసుకోండి, తగినంత నీరు త్రాగండి. అభయారణ్యాలలో వాహనం దిగవద్దు.',
    closeEmergency: 'అత్యవసర ప్యానెల్ మూసివేయి',

    photoAttribution: 'అసలు ఫోటో క్రెడిట్',
    openInGoogleMaps: 'గూగుల్ మ్యాప్స్‌లో తెరవండి',

    weatherNowLabel: 'వాతావరణం',
    windShortLabel: 'గాలి',
    liveWeatherTag: 'లైవ్ వాతావరణం',
  },
};
