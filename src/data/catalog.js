const u = (id, w = 500) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const blurb =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.";

export const catalog = [
  {
    id: 1,
    name: "Large Majesty Palm (M)",
    category: "House Plants",
    description: blurb,
    priceNow: 159,
    priceWas: 200,
    img: u("photo-1501004318641-b39e6451bec6", 700),
    rating: 4.5,
    reviews: 18,
    sale: true,
  },
  {
    id: 2,
    name: "Monstera Deliciosa",
    category: "Tropical",
    description: blurb,
    priceNow: 89,
    priceWas: 110,
    img: u("photo-1614594975525-e45190c55d0b", 700),
    rating: 5,
    reviews: 42,
    sale: true,
  },
  {
    id: 3,
    name: "Snake Plant Laurentii",
    category: "Low Maintenance",
    description: blurb,
    priceNow: 45,
    priceWas: 55,
    img: u("photo-1593691509543-55c546402934", 700),
    rating: 4,
    reviews: 31,
    sale: true,
  },
  {
    id: 4,
    name: "Fiddle Leaf Fig",
    category: "House Plants",
    description: blurb,
    priceNow: 124,
    priceWas: 149,
    img: u("photo-1597055181321-9e1c5f872e6e", 700),
    rating: 4.5,
    reviews: 27,
    sale: true,
  },
  {
    id: 5,
    name: "Golden Pothos",
    category: "Trailing Plants",
    description: blurb,
    priceNow: 32,
    priceWas: null,
    img: u("photo-1596724857861-9b534657c93a", 700),
    rating: 5,
    reviews: 56,
    sale: false,
  },
  {
    id: 6,
    name: "Rubber Plant",
    category: "House Plants",
    description: blurb,
    priceNow: 72,
    priceWas: 89,
    img: u("photo-1598887142487-a3c4f5ca5c2a", 700),
    rating: 4,
    reviews: 14,
    sale: true,
  },
  {
    id: 7,
    name: "ZZ Plant",
    category: "Low Maintenance",
    description: blurb,
    priceNow: 54,
    priceWas: null,
    img: u("photo-1459156212016-c812468e2115", 700),
    rating: 4.5,
    reviews: 22,
    sale: false,
  },
  {
    id: 8,
    name: "Calathea Orbifolia",
    category: "Indoor Living",
    description: blurb,
    priceNow: 68,
    priceWas: 79,
    img: u("photo-1604762524889-3e9fd245e98e", 700),
    rating: 4,
    reviews: 9,
    sale: true,
  },
  {
    id: 9,
    name: "Bird of Paradise",
    category: "Tropical",
    description: blurb,
    priceNow: 139,
    priceWas: 169,
    img: u("photo-1459156212016-c812468e2115", 700),
    rating: 5,
    reviews: 33,
    sale: true,
  },
  {
    id: 10,
    name: "Peace Lily",
    category: "Air Purifying",
    description: blurb,
    priceNow: 41,
    priceWas: 48,
    img: u("photo-1592150621744-aca64f48394a", 700),
    rating: 4.5,
    reviews: 41,
    sale: true,
  },
  {
    id: 11,
    name: "Boston Fern",
    category: "House Plants",
    description: blurb,
    priceNow: 38,
    priceWas: 45,
    img: u("photo-1466692476869-aef1dfb1e735", 700),
    rating: 4,
    reviews: 12,
    sale: true,
  },
  {
    id: 12,
    name: "Chinese Money Plant",
    category: "Indoor Living",
    description: blurb,
    priceNow: 49,
    priceWas: 59,
    img: u("photo-1512428559087-560fa0db07f6", 700),
    rating: 5,
    reviews: 28,
    sale: true,
  },
];

/**
 * @param {string | undefined} rawId
 * @returns {(typeof catalog)[number] | null}
 */
export function getProductById(rawId) {
  const id = Number(rawId);
  if (Number.isNaN(id)) return null;
  return catalog.find((p) => p.id === id) ?? null;
}

export function formatMoney(n) {
  return `$${Number(n).toFixed(2)}`;
}

/** First n products for shop grid */
export function shopGridProducts(n = 9) {
  return catalog.slice(0, n);
}
