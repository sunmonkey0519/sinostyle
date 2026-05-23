import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client.js";
import path from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcryptjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const adapter = new PrismaBetterSqlite3({ url: `file:${path.join(__dirname, "..", "dev.db")}` });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  // Create admin user
  const adminPassword = await bcrypt.hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@sinostyle.com" },
    update: {},
    create: {
      email: "admin@sinostyle.com",
      passwordHash: adminPassword,
      firstName: "Admin",
      lastName: "User",
      role: "admin",
    },
  });
  console.log("Created admin user: admin@sinostyle.com / admin123");

  // Create categories
  const latin = await prisma.category.upsert({
    where: { slug: "latin" },
    update: {},
    create: {
      slug: "latin",
      name: "Latin Dancewear",
      description: "Competition and practice Latin dance costumes",
      image: "/images/categories/latin.jpg",
    },
  });

  const ballroom = await prisma.category.upsert({
    where: { slug: "ballroom" },
    update: {},
    create: {
      slug: "ballroom",
      name: "Ballroom Gowns",
      description: "Elegant ballroom and standard dance gowns",
      image: "/images/categories/ballroom.jpg",
    },
  });

  // Create sample products
  const products = [
    {
      slug: "crimson-flame-latin-dress",
      name: "Crimson Flame Latin Dress",
      description: "Stunning red Latin competition dress with crystal embellishments and flowing fringe. Perfect for cha-cha and samba competitions.",
      price: 599,
      categoryId: latin.id,
      images: JSON.stringify([
        "/images/products/crimson-flame-1.jpg",
        "/images/products/crimson-flame-2.jpg",
      ]),
      details: JSON.stringify({
        material: "Premium spandex with Swarovski crystals",
        includes: "Dress, matching briefs, headpiece",
      }),
      featured: true,
      productType: "standard",
    },
    {
      slug: "midnight-elegance-ballroom-gown",
      name: "Midnight Elegance Ballroom Gown",
      description: "Classic black ballroom gown with subtle gold accents. Features a graceful train and hand-sewn embroidery.",
      price: 899,
      categoryId: ballroom.id,
      images: JSON.stringify([
        "/images/products/midnight-elegance-1.jpg",
        "/images/products/midnight-elegance-2.jpg",
      ]),
      details: JSON.stringify({
        material: "Silk chiffon with satin underlay",
        includes: "Gown, removable train",
      }),
      featured: true,
      productType: "standard",
    },
    {
      slug: "ocean-wave-latin-costume",
      name: "Ocean Wave Latin Costume",
      description: "Blue shimmer Latin costume inspired by ocean waves. Light-catching fabric for maximum stage presence.",
      price: 549,
      categoryId: latin.id,
      images: JSON.stringify(["/images/products/ocean-wave-1.jpg"]),
      details: JSON.stringify({
        material: "Holographic spandex blend",
        includes: "Dress, briefs",
      }),
      featured: false,
      productType: "standard",
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }

  // Create product variants
  const colors = [
    { color: "Crimson", colorHex: "#DC143C" },
    { color: "Royal Blue", colorHex: "#4169E1" },
    { color: "Emerald", colorHex: "#50C878" },
  ];

  const sizes = ["XS", "S", "M", "L", "XL"];

  const createdProducts = await prisma.product.findMany();
  for (const product of createdProducts) {
    for (const { color, colorHex } of colors) {
      for (const size of sizes) {
        const sku = `${product.slug.split("-")[0]}-${color.toLowerCase()}-${size.toLowerCase()}`;
        await prisma.productVariant.upsert({
          where: { sku },
          update: {},
          create: {
            productId: product.id,
            sku,
            color,
            colorHex,
            size,
            inventory: Math.floor(Math.random() * 10) + 1,
          },
        });
      }
    }
  }

  // Create sample coupon
  await prisma.coupon.upsert({
    where: { code: "SINOSTYLE20" },
    update: {},
    create: {
      code: "SINOSTYLE20",
      type: "percentage",
      value: 20,
      minPurchase: 200,
      maxUses: 100,
      active: true,
    },
  });

  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });