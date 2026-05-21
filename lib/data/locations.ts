import type { Location } from '@/lib/types'

export const LOCATIONS: Location[] = [
  {
    id: 'san-marcos',
    name: 'San Marcos',
    address: '105 Purple Heart Trl I-35',
    city: 'San Marcos',
    state: 'TX',
    zip: '78666',
    region: 'san-marcos',
    lat: 29.883,
    lng: -97.941,
    phone: '(512) 754-9464',
    hours: { monday: '11am–12am', tuesday: '11am–12am', wednesday: '11am–12am', thursday: '11am–12am', friday: '11am–12am', saturday: '11am–12am', sunday: '11am–12am' },
  },
  {
    id: 'college-station',
    name: 'College Station',
    address: '980 University Dr E',
    city: 'College Station',
    state: 'TX',
    zip: '77840',
    region: 'college-station',
    lat: 30.618,
    lng: -96.335,
    phone: '(979) 703-9464',
    hasPickleball: true,
  },
  {
    id: 'austin-south-lamar',
    name: 'South Lamar',
    address: '801 S Lamar Blvd',
    city: 'Austin',
    state: 'TX',
    zip: '78704',
    region: 'austin',
    lat: 30.258,
    lng: -97.763,
    phone: '(512) 236-9464',
  },
  {
    id: 'austin-arboretum',
    name: 'Arboretum',
    address: '9828 Great Hills Trl',
    city: 'Austin',
    state: 'TX',
    zip: '78759',
    region: 'austin',
    lat: 30.399,
    lng: -97.748,
    phone: '(512) 502-9464',
  },
  {
    id: 'dallas-addison',
    name: 'Addison',
    address: '4901 Belt Line Rd',
    city: 'Addison',
    state: 'TX',
    zip: '75254',
    region: 'dfw',
    lat: 32.953,
    lng: -96.834,
    phone: '(972) 788-9464',
  },
  {
    id: 'houston-memorial',
    name: 'Memorial',
    address: '12730 Memorial Dr',
    city: 'Houston',
    state: 'TX',
    zip: '77024',
    region: 'houston',
    lat: 29.777,
    lng: -95.561,
    phone: '(713) 464-9464',
  },
]

/** Case-insensitive search by city or location name. */
export function searchLocations(query: string): Location[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return LOCATIONS

  return LOCATIONS.filter(
    (loc) =>
      loc.city.toLowerCase().includes(normalized) ||
      loc.name.toLowerCase().includes(normalized) ||
      loc.region.includes(normalized),
  )
}

export function getLocationById(id: string): Location | undefined {
  return LOCATIONS.find((loc) => loc.id === id)
}
