import { Place, District, Category } from '../types';

export interface FilterCriteria {
  query: string;
  selectedDistricts: District[];
  selectedCategories: Category[];
  budget: 'all' | 'under25' | '25to50' | 'above50';
  selectedFacilities: string[];
  selectedPurposes: string[];
  sortBy: 'relevance' | 'price-asc' | 'newest';
}

/**
 * Pure function to filter places based on multi-criteria filter state
 */
export const filterPlaces = (places: Place[], criteria: FilterCriteria): Place[] => {
  return places.filter((place) => {
    // 1. Keyword search (Name, Description, District, Category, Address, Menu items)
    if (criteria.query.trim()) {
      const q = criteria.query.toLowerCase().trim();
      const matchName = place.name.toLowerCase().includes(q);
      const matchDesc = place.description.toLowerCase().includes(q);
      const matchDist = place.district.toLowerCase().includes(q);
      const matchCat = place.category.toLowerCase().includes(q);
      const matchAddr = place.address.toLowerCase().includes(q);
      const matchMenu = place.menu.some((m) => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q));

      if (!matchName && !matchDesc && !matchDist && !matchCat && !matchAddr && !matchMenu) {
        return false;
      }
    }

    // 2. Districts filter (If any district is selected)
    if (criteria.selectedDistricts.length > 0) {
      if (!criteria.selectedDistricts.includes(place.district)) {
        return false;
      }
    }

    // 3. Categories filter (If any category is selected)
    if (criteria.selectedCategories.length > 0) {
      if (!criteria.selectedCategories.includes(place.category)) {
        return false;
      }
    }

    // 4. Budget range filter
    if (criteria.budget === 'under25') {
      if (place.priceRange.min > 25000) return false;
    } else if (criteria.budget === '25to50') {
      if (place.priceRange.max < 25000 || place.priceRange.min > 50000) return false;
    } else if (criteria.budget === 'above50') {
      if (place.priceRange.max <= 50000) return false;
    }

    // 5. Facilities filter (ALL selected facilities must be present)
    if (criteria.selectedFacilities.length > 0) {
      const hasAllFacilities = criteria.selectedFacilities.every((fac) =>
        place.facilities.includes(fac)
      );
      if (!hasAllFacilities) return false;
    }

    // 6. Purposes filter (At least ONE selected purpose must match)
    if (criteria.selectedPurposes.length > 0) {
      const hasAnyPurpose = criteria.selectedPurposes.some((purp) =>
        place.purposes.includes(purp)
      );
      if (!hasAnyPurpose) return false;
    }

    return true;
  });
};

/**
 * Pure function to sort places based on selected sort option
 */
export const sortPlaces = (places: Place[], sortBy: 'relevance' | 'price-asc' | 'newest'): Place[] => {
  return [...places].sort((a, b) => {
    if (sortBy === 'price-asc') {
      return a.priceRange.min - b.priceRange.min;
    }

    if (sortBy === 'newest') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }

    // Default: 'relevance' (Sponsored placement first, then verified, then alphabetical)
    if (a.isSponsored && !b.isSponsored) return -1;
    if (!a.isSponsored && b.isSponsored) return 1;
    if (a.isVerified && !b.isVerified) return -1;
    if (!a.isVerified && b.isVerified) return 1;
    return a.name.localeCompare(b.name);
  });
};
