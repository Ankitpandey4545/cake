export const categories = [
  { name: "Birthday Cakes", image: "/cakes/cake-01.jpg" },
  { name: "Anniversary Cakes", image: "/cakes/cake-02.jpg" },
  { name: "Chocolate Cakes", image: "/cakes/cake-03.jpg" },
  { name: "Photo Cakes", image: "/cakes/cake-04.jpg" },
  { name: "Designer Cakes", image: "/cakes/cake-05.jpg" },
  { name: "Black Forest", image: "/cakes/cake-06.jpg" },
  { name: "Red Velvet", image: "/cakes/cake-07.jpg" },
  { name: "Fruit Cakes", image: "/cakes/cake-10.jpg" },
  { name: "Wedding Cakes", image: "/cakes/cake-11.jpg" },
  { name: "Cupcakes", image: "/cakes/cake-13.jpg" },
  { name: "Premium Cakes", image: "/cakes/cake-14.jpg" },
  { name: "Kids Cakes", image: "/cakes/cake-16.jpg" },
  { name: "Cheesecakes", image: "/cakes/cake-15.jpg" },
  { name: "Jar Cakes", image: "/cakes/cake-20.jpg" },
  { name: "Theme Cakes", image: "/cakes/cake-21.jpg" }
];

const names = [
  "Chocolate Truffle Dream","Royal Red Velvet Cake","Butterscotch Bliss","Black Forest Classic","Personalised Photo Cake","Designer Floral Cake","Fresh Fruit Delight","Golden Anniversary Cake","Dreamy Wedding Cake","Pink Strawberry Swirl","Belgian Chocolate Fantasy","Rainbow Celebration Cake","Caramel Crunch Delight","Nutella Brownie Cake","Blueberry Cheese Cake","Mango Sunshine Cake","Vanilla Rose Garden","Coffee Walnut Cake","Pineapple Cream Cake","Midnight Chocolate Cake","Unicorn Birthday Cake","Fondant Celebration Cake","Chocolate Cupcake Box","Blackforest Jar Cake",
  "Luxury Gold Drip Cake","Berry Blush Cheesecake","Parisian Macaron Cake","Rose Pistachio Celebration","Tropical Coconut Delight","Cookies & Cream Premium","Hazelnut Praline Cake","Strawberry Chocolate Elegance","Royal Fondant Wedding Cake","Kids Superhero Cake","Buttercream Galaxy Cake","Exotic Fruit Royal Cake"
];

const getCakeImage = (index) => {
  let imageNumber = index % 24 + 1;
  if (imageNumber === 19) imageNumber = 23;
  return `/cakes/cake-${String(imageNumber).padStart(2, "0")}.jpg`;
};

export const products = names.map((name, i) => {
  const base = 549 + (i % 8) * 150;
  const category = i < categories.length ? categories[i].name : categories[i % categories.length].name;
  const flavour = ["Chocolate","Red Velvet","Butterscotch","Vanilla","Strawberry","Black Forest","Fruit","Coffee"][i % 8];
  return {
    id: i + 1,
    name,
    category,
    flavour,
    premium: true,
    price: base,
    originalPrice: Math.round(base * 1.22),
    rating: (4.2 + ((i % 8) / 10)).toFixed(1),
    bestseller: i < 12,
    eggless: i % 3 !== 0,
    image: getCakeImage(i),
    images: [
      getCakeImage(i),
      getCakeImage(i + 3),
      getCakeImage(i + 7)
    ],
    description: `A handcrafted ${flavour.toLowerCase()} premium cake made fresh with finest ingredients, silky cream and elegant finishing—perfect for making every celebration memorable.`,
    ingredients: "Premium flour, fresh cream, butter, imported cocoa, milk, sugar and selected premium flavour ingredients",
    storage: "Store refrigerated at 2–5°C. Consume within 24 hours for the best taste and freshness.",
    weightPrices: { "0.5 kg": base, "1 kg": base + 350, "1.5 kg": base + 650, "2 kg": base + 900, "3 kg": base + 1500 }
  };
});

export const offers = [
  { title: "Birthday Special", subtitle: "Up to 20% Off", image: "/cakes/cake-01.jpg", tone: "pink" },
  { title: "Anniversary Special", subtitle: "Make memories sweeter", image: "/cakes/cake-02.jpg", tone: "cream" },
  { title: "Midnight Delivery", subtitle: "Surprise loved ones", image: "/cakes/cake-05.jpg", tone: "brown" },
  { title: "Celebration Combos", subtitle: "Cake + Flowers + Chocolates", image: "/cakes/cake-11.jpg", tone: "gold" }
];