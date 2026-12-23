const mongoose = require("mongoose");
const dns = require("dns");
const path = require("path");

require("dotenv").config({ path: path.join(__dirname, ".env") });

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const ProductSchema1 = new mongoose.Schema({
  productname: String,
  category: String,
  price: String,
  pricediscounted: String,
  offerpercentage: String,
  Ratings: Number,
  Ratingusers: Number,
  image: String,
  description: String,
  stock: String
});

const Prod = mongoose.model("Prod", ProductSchema1);

const products = [
  // Category 1: Electronics
  {
    productname: "Apple MacBook Pro 14 Inch",
    category: "Electronics",
    price: "169900",
    pricediscounted: "152900",
    offerpercentage: "10% OFF",
    Ratings: 4.8,
    Ratingusers: 342,
    image: "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp",
    description: "Powerful and sleek laptop featuring the M1 Pro chip, Liquid Retina XDR display, and all-day battery life.",
    stock: "24"
  },
  {
    productname: "Apple AirPods Max Silver",
    category: "Electronics",
    price: "59900",
    pricediscounted: "50900",
    offerpercentage: "15% OFF",
    Ratings: 4.7,
    Ratingusers: 215,
    image: "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/thumbnail.webp",
    description: "Premium over-ear wireless headphones with high-fidelity audio, adaptive EQ, and active noise cancellation.",
    stock: "35"
  },
  {
    productname: "Apple Watch Series 4 Gold",
    category: "Electronics",
    price: "34999",
    pricediscounted: "27999",
    offerpercentage: "20% OFF",
    Ratings: 4.6,
    Ratingusers: 189,
    image: "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/thumbnail.webp",
    description: "Stylish smartwatch with heart rate monitoring, fitness tracking, GPS, and a crisp Retina display.",
    stock: "40"
  },
  {
    productname: "Amazon Echo Plus",
    category: "Electronics",
    price: "14999",
    pricediscounted: "11249",
    offerpercentage: "25% OFF",
    Ratings: 4.4,
    Ratingusers: 410,
    image: "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/thumbnail.webp",
    description: "Smart speaker with built-in Alexa voice control, rich 360-degree audio, and smart home hub support.",
    stock: "50"
  },

  // Category 2: Fashion
  {
    productname: "Nike Air Jordan 1 Red & Black",
    category: "Fashion",
    price: "14999",
    pricediscounted: "12749",
    offerpercentage: "15% OFF",
    Ratings: 4.8,
    Ratingusers: 520,
    image: "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/thumbnail.webp",
    description: "Iconic high-top basketball sneakers crafted with premium leather overlays and cushioned Air sole comfort.",
    stock: "18"
  },
  {
    productname: "Puma Future Rider Trainers",
    category: "Fashion",
    price: "7999",
    pricediscounted: "5999",
    offerpercentage: "25% OFF",
    Ratings: 4.7,
    Ratingusers: 274,
    image: "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/thumbnail.webp",
    description: "Retro-inspired everyday trainers combining lightweight mesh, suede accents, and shock-absorbing midsole.",
    stock: "60"
  },
  {
    productname: "Classic Men Plaid Shirt",
    category: "Fashion",
    price: "2499",
    pricediscounted: "1749",
    offerpercentage: "30% OFF",
    Ratings: 4.3,
    Ratingusers: 165,
    image: "https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/thumbnail.webp",
    description: "Timeless cotton plaid casual shirt with a comfortable tailored fit suitable for work and weekend wear.",
    stock: "82"
  },
  {
    productname: "Brown Leather Belt Watch",
    category: "Fashion",
    price: "4999",
    pricediscounted: "3999",
    offerpercentage: "20% OFF",
    Ratings: 4.5,
    Ratingusers: 148,
    image: "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/thumbnail.webp",
    description: "Classic analog timepiece featuring a genuine brown leather strap, stainless steel case, and clean dial.",
    stock: "42"
  },

  // Category 3: Home & Kitchen
  {
    productname: "Boxed Countertop Blender",
    category: "Home & Kitchen",
    price: "4499",
    pricediscounted: "3599",
    offerpercentage: "20% OFF",
    Ratings: 4.6,
    Ratingusers: 312,
    image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/thumbnail.webp",
    description: "Compact high-speed kitchen blender ideal for smoothies, shakes, sauces, and everyday food prep.",
    stock: "29"
  },
  {
    productname: "Eco Bamboo Spatula",
    category: "Home & Kitchen",
    price: "699",
    pricediscounted: "499",
    offerpercentage: "29% OFF",
    Ratings: 4.2,
    Ratingusers: 98,
    image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/bamboo-spatula/thumbnail.webp",
    description: "Durable eco-friendly bamboo cooking spatula gentle on non-stick cookware for flipping and stirring.",
    stock: "75"
  },
  {
    productname: "African Cherry Bedside Table",
    category: "Home & Kitchen",
    price: "18999",
    pricediscounted: "15199",
    offerpercentage: "20% OFF",
    Ratings: 4.4,
    Ratingusers: 84,
    image: "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp",
    description: "Elegant wooden bedside table in rich cherry finish with spacious drawers for organized bedroom storage.",
    stock: "15"
  },
  {
    productname: "Annibale Colombo Sofa",
    category: "Home & Kitchen",
    price: "64999",
    pricediscounted: "54999",
    offerpercentage: "15% OFF",
    Ratings: 4.7,
    Ratingusers: 63,
    image: "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp",
    description: "Sophisticated three-seater living room sofa upholstered in soft fabric with supportive plush cushions.",
    stock: "10"
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    let insertedCount = 0;

    for (const item of products) {
      const existing = await Prod.findOne({ productname: item.productname });
      if (!existing) {
        await Prod.create(item);
        insertedCount++;
      }
    }

    const total = await Prod.countDocuments();
    console.log(`Seed complete. Newly inserted: ${insertedCount}, Total products in DB: ${total}`);
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
