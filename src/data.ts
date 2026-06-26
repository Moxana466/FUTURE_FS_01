import { MenuItem, Review } from './types';

export const BUSINESS_INFO = {
  name: "Savor Artisan Bakery & Cafe",
  tagline: "Handcrafted Sourdough & Heirloom Coffee",
  storyTitle: "Patience, Flour & Wild Fermentation",
  storySubtitle: "Our story begins with just three ingredients: organic stone-ground heritage flour, purified water, and wild-cultured yeast.",
  storyBody1: "At Savor, we believe that great bread cannot be rushed. Every single loaf of our signature sourdough undergoes a careful, slow-temperature 48-hour cold fermentation process. This slow rise allows the wild yeasts and lactic acid bacteria to unlock dense nutrients, reduce gluten-complexity, and yield a deeply blistered, caramelized mahogany crust cradling a custard-like, tender, airy interior.",
  storyBody2: "We source our grains from local, family-owned heritage farms that practice regenerative soil agriculture. Our specialty coffee program features single-origin beans roasted lightly to preserve regional characteristics, sourced through direct-trade partnerships that pay farmers 40% above fair-trade standards. We invite you to sit down, slow down, and savor the craft.",
  phone: "(415) 555-0182",
  phoneFormatted: "+14155550182",
  whatsappFormatted: "14155550182",
  email: "hello@savorbakerycafe.com",
  address: "104 Walnut Street, Suite B, San Francisco, CA 94118",
  googleMapsUrl: "https://maps.google.com/?q=104+Walnut+St+San+Francisco+CA+94118",
  socials: {
    instagram: "https://instagram.com/savorartisan",
    facebook: "https://facebook.com/savorartisan",
    yelp: "https://yelp.com/biz/savorartisan",
  },
  hours: {
    weekdays: "7:00 AM - 3:00 PM",
    weekends: "8:00 AM - 4:00 PM",
    closedOn: "Mondays"
  }
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "m1",
    name: "Signature Heritage Sourdough",
    category: "bread",
    price: 9.50,
    description: "Our flagship 48-hour cold fermented boule. Deep blistered crust with a soft, custard-like crumb. Wild sourdough culture.",
    rating: 4.9,
    reviewsCount: 124,
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=800",
    tags: ["Organic", "Vegan", "House Special"],
    ingredients: ["Organic Heritage White Flour", "Whole Wheat Flour", "Spring Water", "Sea Salt", "Wild Culture"],
    calories: 140
  },
  {
    id: "m2",
    name: "Kalamata Olive & Rosemary Boule",
    category: "bread",
    price: 11.00,
    description: "Our traditional heritage sourdough crumb loaded with organic Kalamata olives, fresh rosemary needles, and cold-pressed extra virgin olive oil.",
    rating: 4.8,
    reviewsCount: 89,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
    tags: ["Organic", "Vegan"],
    ingredients: ["Heritage Wheat Flour", "Kalamata Olives", "Fresh Rosemary", "Extra Virgin Olive Oil", "Sea Salt"],
    calories: 165
  },
  {
    id: "m3",
    name: "Toasted Pecan & Golden Raisin Loaf",
    category: "bread",
    price: 12.00,
    description: "Slightly sweet and nutty. Loaded with dry-roasted pecans and organic golden sultanas. Perfect for morning French toasts.",
    rating: 4.9,
    reviewsCount: 64,
    image: "https://images.unsplash.com/photo-1589415490088-e82136bc551f?auto=format&fit=crop&q=80&w=800",
    tags: ["Organic", "Vegetarian"],
    ingredients: ["Heritage Wheat Flour", "Whole Rye Flour", "Roasted Pecans", "Golden Raisins", "Local Honey", "Sea Salt"],
    calories: 190
  },
  {
    id: "m4",
    name: "Sicilian Pistachio Twice-Baked Croissant",
    category: "pastry",
    price: 7.25,
    description: "Buttery laminated pastry filled with a generous ribbon of roasted Sicilian pistachio frangipane, topped with toasted chopped pistachios and powdered sugar.",
    rating: 5.0,
    reviewsCount: 145,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800",
    tags: ["Vegetarian", "House Special"],
    ingredients: ["French Butter AOP", "Wheat Flour", "Roasted Pistachios", "Almond Flour", "Organic Eggs", "Organic Sugar"],
    calories: 420
  },
  {
    id: "m5",
    name: "Cardamom & Rose Cinnamon Scroll",
    category: "pastry",
    price: 6.50,
    description: "Swedish-style twisted bun infused with fresh green cardamom pod powder, brown sugar, organic butter, finished with rosewater glaze and pearl sugar.",
    rating: 4.7,
    reviewsCount: 93,
    image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&q=80&w=800",
    tags: ["Vegetarian"],
    ingredients: ["Wheat Flour", "Organic Milk", "Unsalted Butter", "Cardamom Pods", "Rosewater Extract", "Cinnamon", "Pearl Sugar"],
    calories: 310
  },
  {
    id: "m6",
    name: "Lavender Honey Oat Latte",
    category: "coffee",
    price: 6.75,
    description: "Double shot of single-origin Sidama espresso, steamed organic oat milk, infused with organic French lavender buds and Sonoma raw wildflower honey.",
    rating: 4.9,
    reviewsCount: 112,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
    tags: ["House Special", "Gluten-Free", "Vegetarian"],
    ingredients: ["Ethiopian Sidama Espresso", "Organic Oat Milk", "Culinary Lavender Bud Infusion", "Raw Wildflower Honey"],
    calories: 150
  },
  {
    id: "m7",
    name: "Pure Cortado",
    category: "coffee",
    price: 4.50,
    description: "Equal parts single-origin washed Colombian espresso and perfectly textured, silky micro-foamed milk. Highly balanced and rich.",
    rating: 4.8,
    reviewsCount: 76,
    image: "https://images.unsplash.com/photo-151097252790b-af4f42df8e4a?auto=format&fit=crop&q=80&w=800",
    tags: ["Gluten-Free", "Vegetarian"],
    ingredients: ["Colombian Pink Bourbon Espresso", "Steamed Whole Milk (Organic)"],
    calories: 60
  },
  {
    id: "m8",
    name: "Wild Salmon & Whipped Herb Ricotta Toast",
    category: "brunch",
    price: 18.50,
    description: "Sourdough slice toasted with olive oil, layered with cold-smoked Pacific wild salmon, house-whipped organic lemon-herb ricotta, pickled red onions, dill, and capers.",
    rating: 4.9,
    reviewsCount: 97,
    image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=800",
    tags: ["Organic", "House Special"],
    ingredients: ["Signature Sourdough Bread", "Pacific Smoked Salmon", "Fresh Ricotta", "Organic Lemon Zest", "Fresh Dill", "Pickled Red Onions", "Capers"],
    calories: 380
  },
  {
    id: "m9",
    name: "Smashed Hass Avocado & Organic Seed Toast",
    category: "brunch",
    price: 15.00,
    description: "Thick rustic sourdough toast, loaded with chunky Hass avocado mash, heirloom cherry tomatoes, organic microgreens, cold-pressed olive oil, and toasted hemp, sesame & pumpkin seeds.",
    rating: 4.8,
    reviewsCount: 119,
    image: "https://images.unsplash.com/photo-1603046891744-1f76eb10aec1?auto=format&fit=crop&q=80&w=800",
    tags: ["Organic", "Vegan"],
    ingredients: ["Signature Sourdough Bread", "Hass Avocado", "Heirloom Cherry Tomatoes", "Microgreens", "Toasted Pumpkin & Hemp Seeds", "Chili Flakes"],
    calories: 340
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Helena Jenkins",
    rating: 5,
    comment: "This is hands-down the best sourdough bread in San Francisco. The crust is beautifully dark and has a deep caramelized crunch. The inside is amazingly soft and springy. The pistachio croissant is out of this world as well!",
    date: "2026-06-12",
    tag: "Regular Customer"
  },
  {
    id: "r2",
    name: "Marcus Sterling",
    rating: 5,
    comment: "A magnificent cozy spot. The lavender honey latte is perfectly balanced—not overly sweet, and the floral notes are light. Excellent spot to work in the morning or read a book. The staff are incredibly passionate about baking.",
    date: "2026-06-20",
    tag: "Local Guide"
  },
  {
    id: "r3",
    name: "Soraya Varma",
    rating: 4,
    comment: "Excellent toasted salmon toast. The pickled red onions and herbed ricotta cut through the smoky salmon perfectly. The coffee is wonderful. It does get quite busy on weekends, so coming early or booking a morning spot is highly recommended!",
    date: "2026-06-24",
    tag: "Food Reviewer"
  }
];

export const PITCH_PROPOSAL_TEXT = {
  problemDescription: "Local businesses face critical bottlenecks that drain potential revenue daily: high commission fees on online platforms (Yelp/UberEats charge up to 30%), a total lack of distinct brand control on crowded social feeds, missed table reservations due to busy phone lines, and virtually zero visibility on Google's search algorithms because of slow, outdated, or non-existent websites.",
  solutionDescription: "A custom, bespoke website optimized for direct-to-consumer reservations, transparent interactive pricing calculators for lucrative events/catering, mobile-first layouts, and lightning-fast speed. By moving reservations and inquiries online, the business bypasses third-party booking commissions and frees up staff from taking phone reservations.",
  valuePillars: [
    {
      title: "Direct Commission-Free Booking",
      desc: "Stop giving up 15-30% on OpenTable or Yelp. Customers book directly on your site, driving 100% margin capture."
    },
    {
      title: "Instant Event Catering Quotes",
      desc: "Automated cost estimation calculator captures lucrative corporate events and office catering inquiries on autopilot, removing friction from complex inquiries."
    },
    {
      title: "Elevated Brand Credibility",
      desc: "Premium, gorgeous photography, farm sourcing stories, and clean menus prove to high-paying customers that your craft is worth premium pricing."
    },
    {
      title: "Dominating Local Search (SEO)",
      desc: "Search engine optimization targeted specifically at terms like 'artisanal sourdough bread San Francisco' and 'best brunch near Walnut Street' to siphon foot traffic away from competitors."
    }
  ]
};
