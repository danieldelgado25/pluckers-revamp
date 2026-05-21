// ─── Menu Types ──────────────────────────────────────────────────────────────

export type AllergenType =
  | 'gluten'
  | 'dairy'
  | 'eggs'
  | 'soy'
  | 'peanuts'
  | 'tree-nuts'
  | 'shellfish'
  | 'fish'

export type MenuCategory =
  | 'sauces'
  | 'appetizers'
  | 'entrees'
  | 'sides'
  | 'desserts'
  | 'drinks'

export type EntreeFilter =
  | 'all'
  | 'wings'
  | 'boneless'
  | 'sandwiches'
  | 'burgers'
  | 'salads'

export type SauceCategory =
  | 'founders-favorites'
  | 'buffalo'
  | 'bbq'
  | 'asian'
  | 'dry-rubs'

export interface MenuItem {
  id:          string
  name:        string
  description: string
  price:       number
  category:    MenuCategory
  filter?:     EntreeFilter       // only used for entrees
  calories?:   number
  // TODO: allergen data needs to be sourced from an up-to-date official source.
  // The Pluckers allergen PDF is outdated (flags items no longer on the menu).
  // Do NOT populate from the existing PDF.
  allergens:   AllergenType[]
  spicy?:      boolean
  popular?:    boolean
  imageUrl?:   string
  unavailableAt?: string[]
}

export interface Sauce {
  id:                 string
  name:               string
  description:        string
  heatLevel:          1 | 2 | 3 | 4 | 5
  flavor:             SauceFlavor[]
  sauceCategory:      SauceCategory
  // Founder's Favorites and some others vary by location
  selectLocationsOnly?: boolean
  imageUrl?:          string
  isNew?:             boolean
  // for sauce recommendation quiz
  tags:               string[]
  // specific location IDs where this sauce is NOT available
  unavailableAt?:     string[]
}

export type SauceFlavor =
  | 'sweet'
  | 'savory'
  | 'tangy'
  | 'smoky'
  | 'buttery'
  | 'garlicky'
  | 'citrus'
  | 'herby'
  | 'spicy'

// ─── News Types ───────────────────────────────────────────────────────────────

export interface NewsItem {
  id:          string
  title:       string
  summary:     string
  date:        string            // ISO date string
  imageUrl?:   string
  category:    NewsCategory
  link?:       string
  featured?:   boolean
}

export type NewsCategory =
  | 'promotion'
  | 'event'
  | 'new-item'
  | 'giving-back'
  | 'announcement'

// ─── Pluckers Club / Rewards Types ───────────────────────────────────────────

// Real tier names as of 2026: Lite → Legacy (legacy, unattainable) → Gold → Platinum → Diamond
export type MembershipTier = 'lite' | 'legacy' | 'gold' | 'platinum' | 'diamond'

export interface TierInfo {
  tier:             MembershipTier
  displayName:      string
  /** null = free */
  costPerSixMonths: number | null
  /** false = this tier no longer accepts new members (Legacy) */
  attainable:       boolean
  tagline:          string
  benefits:         string[]
  /** additional context shown as a footnote */
  note?:            string
}

export interface SavingsInput {
  visitsPerMonth:  number
  avgCheckSize:    number
  partySize:       number
  hasBirthday:     boolean
  hasKids:         number        // number of children
  hasPartner:      boolean
  /** defaults to 'gold' for the primary savings calculator */
  tier:            MembershipTier
}

export interface SavingsResult {
  pointsPerYear:   number
  dollarSavings:   number
  freeMeals:       number
  birthdayValue:   number
  /** annual membership cost (0 for Lite, $20 for Gold, etc.) */
  membershipCost:  number
  /** total gross value minus membership cost */
  netValue:        number
}

// ─── Location Types ───────────────────────────────────────────────────────────

export interface Location {
  id:       string
  name:     string
  address:  string
  city:     string
  state:    string
  zip:      string
  region:   Region
  lat:      number
  lng:      number
  phone?:   string
  hours?:   WeeklyHours
  hasPickleball?: boolean
  addressVerified?: boolean    // false = address needs confirmation against live site
}

export type Region =
  | 'austin'
  | 'dfw'
  | 'houston'
  | 'san-antonio'
  | 'college-station'
  | 'san-marcos'
  | 'killeen'
  | 'baton-rouge'

export interface WeeklyHours {
  monday:    string
  tuesday:   string
  wednesday: string
  thursday:  string
  friday:    string
  saturday:  string
  sunday:    string
}

// ─── Sauce Quiz Types ─────────────────────────────────────────────────────────

export interface QuizQuestion {
  id:       string
  question: string
  options:  QuizOption[]
}

export interface QuizOption {
  label: string
  value: string
  tags:  string[]              // maps to Sauce tags for scoring
}

export interface QuizResult {
  sauce:          Sauce
  matchScore:     number
  reason:         string
}

// ─── i18n ─────────────────────────────────────────────────────────────────────

export type Locale = 'en' | 'es'
