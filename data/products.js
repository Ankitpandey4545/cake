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
  { name: "Cupcakes", image: "/cakes/cake-13.jpg" }
];

const imageIds = [
  "1578985545062-69928b1d9587","1606313564200-e75d5e30476c","1562777717-dc6984f65a63","1576618148400-f54bed99fcfd","1557308536-ee471ef2c390","1586788680434-30d324b2d46f","1464349095431-e9a21285b5f3","1535254973040-607bceebb3e7","1525257834813-ebe9d8e9a7e6","1563729784474-d77dbb933a9e","1571115177098-24ec42ed204d","1579954115563-e7c5c1a4b3d1","1542826438-bd32f43d626f","1519915028121-7d3463d20b13","1621303837174-89787a7d4729","1488477304112-4944851de6d9","1560180474-e8563fd75bab","1562440499-64c9a10f3ec6","1495147334217-fcb3445babd5","1519869325930-281384150729","1565958011703-44f9829ba187","1588195538326-c5b1e9f80a1b","1547592180-85f173990554","1517433670267-08bbd4be890f"
];

const names = [
  "Chocolate Truffle Dream","Royal Red Velvet Cake","Butterscotch Bliss","Black Forest Classic","Personalised Photo Cake","Designer Floral Cake","Fresh Fruit Delight","Golden Anniversary Cake","Dreamy Wedding Cake","Pink Strawberry Swirl","Belgian Chocolate Fantasy","Rainbow Celebration Cake","Caramel Crunch Delight","Nutella Brownie Cake","Blueberry Cheese Cake","Mango Sunshine Cake","Vanilla Rose Garden","Coffee Walnut Cake","Pineapple Cream Cake","Midnight Chocolate Cake","Unicorn Birthday Cake","Fondant Celebration Cake","Chocolate Cupcake Box","Blackforest Jar Cake"
];

export const products = names.map((name, i) => {
  const base = 549 + (i % 8) * 150;
  const category = i < 8 ? categories[i].name : categories[i % categories.length].name;
  const flavour = ["Chocolate","Red Velvet","Butterscotch","Vanilla","Strawberry","Black Forest","Fruit","Coffee"][i % 8];
  return {
    id: i + 1,
    name,
    category,
    flavour,
    price: base,
    originalPrice: Math.round(base * 1.22),
    rating: (4 + ((i % 9) / 10)).toFixed(1),
    bestseller: i < 10,
    eggless: i % 3 !== 0,
    image: `/cakes/cake-${String(i % 24 + 1).padStart(2, "0")}.jpg`,
    images: [
      `/cakes/cake-${String(i % 24 + 1).padStart(2, "0")}.jpg`,
      `/cakes/cake-${String((i + 3) % 24 + 1).padStart(2, "0")}.jpg`,
      `/cakes/cake-${String((i + 7) % 24 + 1).padStart(2, "0")}.jpg`
    ],
    description: `A handcrafted ${flavour.toLowerCase()} cake made fresh with premium ingredients, silky cream and elegant finishing—perfect for making every celebration memorable.`,
    ingredients: "Premium flour, fresh cream, butter, cocoa, milk, sugar and selected flavour ingredients",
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