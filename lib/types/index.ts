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

export interface MenuItem {
  id:          string
  name:        string
  description: string
  price:       number
  category:    MenuCategory
  filter?:     EntreeFilter       // only used for entrees
  calories?:   number
  allergens:   AllergenType[]
  spicy?:      boolean
  popular?:    boolean
  imageUrl?:   string
  // locations where this item may not be available
  unavailableAt?: string[]
}

export interface Sauce {
  id:          string
  name:        string
  description: string
  heatLevel:   1 | 2 | 3 | 4 | 5
  flavor:      SauceFlavor[]
  imageUrl?:   string
  isNew?:      boolean
  // for sauce recommendation quiz
  tags:        string[]
  unavailableAt?: string[]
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

export type MembershipTier = 'member' | 'elite' | 'legend'

export interface TierBenefit {
  tier:        MembershipTier
  label:       string
  description: string
  icon:        string
}

export interface SavingsInput {
  visitsPerMonth:  number
  avgCheckSize:    number
  partySize:       number
  hasBirthday:     boolean
  hasKids:         number        // number of children
  hasPartner:      boolean
}

export interface SavingsResult {
  pointsPerYear:   number
  dollarSavings:   number
  freeMeals:       number
  birthdayValue:   number
  totalValue:      number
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
