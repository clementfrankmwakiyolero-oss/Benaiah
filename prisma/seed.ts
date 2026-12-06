<<<<<<< HEAD
import { PrismaClient, type Category } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const products: {
  slug: string;
  name: string;
  summary: string;
  description: string;
  details: string[];
  priceCents: number;
  category: Category;
  material: string;
  gemstone?: string;
  stock: number;
  images: string[];
  featured: boolean;
}[] = [
  {
    slug: "aurelia-signet-ring",
    name: "Aurelia Signet Ring",
    summary: "A softened signet in solid 18k gold, set with a square cushion emerald.",
    description:
      "The Aurelia began as a wax carving of a 1920s signet, softened until the shoulders sat flat against the finger. It is cast in solid 18k recycled gold and finished by hand, with a 0.42ct cushion emerald set in a closed bezel so nothing catches on a pocket or a sleeve.",
    details: [
      "0.42ct cushion-cut emerald, traceable to a single Colombian parcel",
      "Solid 18k recycled gold, 9.4g in a size N",
      "Face measures 11 × 9mm; band tapers from 3.6mm to 2.2mm",
      "Hand-finished with a soft matte face and polished bezel",
      "Complimentary engraving inside the band",
    ],
    priceCents: 245000,
    category: "RINGS",
    material: "18k recycled gold",
    gemstone: "Emerald",
    stock: 3,
    images: ["/images/products/aurelia-signet-ring.jpg"],
    featured: true,
  },
  {
    slug: "lumen-diamond-band",
    name: "Lumen Diamond Band",
    summary: "A slim band of brilliant-cut diamonds, set low enough to wear every day.",
    description:
      "Eleven brilliant-cut diamonds, each 1.6mm, are grain-set into a 2.4mm band so the stones sit almost flush with the gold. It stacks with a signet or a plain wedding band without catching, and the closed gallery keeps lint and soap out of the settings.",
    details: [
      "11 brilliant-cut diamonds, 0.33ct total, G/VS",
      "Solid 18k recycled gold, 3.1g in a size N",
      "Band width 2.4mm, depth 1.8mm",
      "Grain-set by hand under a loupe",
      "Made to order in sizes F–Q",
    ],
    priceCents: 318000,
    category: "RINGS",
    material: "18k recycled gold",
    gemstone: "Diamond",
    stock: 2,
    images: ["/images/products/lumen-diamond-band.jpg"],
    featured: true,
  },
  {
    slug: "nocturne-pearl-pendant",
    name: "Nocturne Pearl Pendant",
    summary: "A single freshwater pearl on a fine cable chain — quiet, and endlessly wearable.",
    description:
      "One 9mm freshwater pearl with a deep, slightly cool lustre, hung from a 1.1mm cable chain. The bail is a closed loop of gold wire, hand-formed, so the pearl hangs true rather than twisting. It is the piece customers tell us they never take off.",
    details: [
      "9–9.5mm freshwater pearl, hand-selected for lustre",
      "Solid 18k recycled gold chain, 1.1mm cable",
      "45cm with an adjustable 42cm link",
      "Closed wire bail, hand-formed",
      "Pearl matched and knotted in the atelier",
    ],
    priceCents: 164000,
    category: "NECKLACES",
    material: "18k recycled gold",
    gemstone: "Freshwater pearl",
    stock: 5,
    images: ["/images/products/nocturne-pearl-pendant.jpg"],
    featured: true,
  },
  {
    slug: "orbit-locket",
    name: "Orbit Locket",
    summary: "A small round locket with an engraved edge, sized to sit at the collarbone.",
    description:
      "Sixteen millimetres across, with a hand-turned edge and a hinge that closes with a soft click. Inside there is room for two photographs, or one and a lock of hair — we fit them for you if you send them on.",
    details: [
      "16mm round locket in solid 18k recycled gold",
      "Hand-turned edge, friction-fit hinge",
      "Two photograph recesses, 12mm each",
      "45cm fine cable chain with a 42cm link",
      "Photograph fitting included",
    ],
    priceCents: 128000,
    category: "NECKLACES",
    material: "18k recycled gold",
    stock: 4,
    images: ["/images/products/orbit-locket.jpg"],
    featured: false,
  },
  {
    slug: "solstice-hoops",
    name: "Solstice Hoops",
    summary: "Sculptural gold hoops with an organic curve and a hollow, weightless feel.",
    description:
      "Drawn as a single line, then formed over a wooden mandrel. The section is hollowed so a 22mm hoop weighs less than four grams, which means they can be worn all day without the earlobe remembering them. The closure is a hinged post with a secure click.",
    details: [
      "22mm outer diameter, 3.8mm at the widest point",
      "Hollow-formed solid 18k recycled gold, 3.7g the pair",
      "Hinged post with a secure click closure",
      "Sold as a pair",
      "Also made in 28mm on request",
    ],
    priceCents: 98000,
    category: "EARRINGS",
    material: "18k recycled gold",
    stock: 6,
    images: ["/images/products/solstice-hoops.jpg"],
    featured: true,
  },
  {
    slug: "cassis-drop-earrings",
    name: "Cassis Drop Earrings",
    summary: "Two garnets the colour of old wine, hung from a hand-forged bar.",
    description:
      "A pair of 6mm round garnets, matched for tone, suspended from a hand-forged gold bar. The stones are open-backed so light passes through and the colour deepens rather than flattening. Fitted with an alpha post and a large butterfly for security.",
    details: [
      "2 × 6mm round garnets, 1.6ct total, matched for colour",
      "Solid 18k recycled gold, 2.9g the pair",
      "Drop length 19mm from the earlobe",
      "Open-back setting for transmitted light",
      "Alpha posts with large butterflies",
    ],
    priceCents: 142000,
    category: "EARRINGS",
    material: "18k recycled gold",
    gemstone: "Garnet",
    stock: 3,
    images: ["/images/products/cassis-drop-earrings.jpg"],
    featured: false,
  },
  {
    slug: "meridian-cuff",
    name: "Meridian Cuff",
    summary: "A wide brushed cuff, hammered by hand so no two are quite the same.",
    description:
      "Formed from a single strip of 18k gold, then worked with a planishing hammer over a steel stake. The surface is brushed back just enough to keep the marks of the hammer, and the opening is sprung so it holds without a clasp.",
    details: [
      "14mm wide, 2mm thick, sprung opening",
      "Solid 18k recycled gold, 21g",
      "Hand-planished and brushed finish",
      "Adjustable by one size in-house",
      "Made to order — allow three weeks",
    ],
    priceCents: 289000,
    category: "BRACELETS",
    material: "18k recycled gold",
    stock: 1,
    images: ["/images/products/meridian-cuff.jpg"],
    featured: true,
  },
  {
    slug: "serein-chain-bracelet",
    name: "Serein Chain Bracelet",
    summary: "A fine cable chain with a hand-finished clasp — the everyday bracelet.",
    description:
      "A 1.6mm cable chain, soldered link by link in the atelier rather than bought in, with a hand-finished lobster clasp and a small engraved tag. It sits close to the wrist and can be worn next to a watch without marking it.",
    details: [
      "1.6mm solid 18k recycled gold cable chain",
      "17cm with an adjustable 15cm link",
      "Hand-soldered links and clasp",
      "Engraved tag inside the clasp",
      "Also available in 19cm",
    ],
    priceCents: 115000,
    category: "BRACELETS",
    material: "18k recycled gold",
    stock: 4,
    images: ["/images/products/serein-chain-bracelet.jpg"],
    featured: false,
  },
];

async function main() {
  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? "admin@benaiah.example";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? "Atelier2026!";
  const customerEmail = "amara@example.com";

  const [adminHash, customerHash] = await Promise.all([
    bcrypt.hash(adminPassword, 12),
    bcrypt.hash("Customer2026!", 12),
  ]);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "ADMIN", emailVerifiedAt: new Date() },
    create: {
      email: adminEmail,
      name: "Mara Ellison",
      passwordHash: adminHash,
      role: "ADMIN",
      emailVerifiedAt: new Date(),
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: customerEmail },
    update: {},
    create: {
      email: customerEmail,
      name: "Amara Osei",
      passwordHash: customerHash,
      emailVerifiedAt: new Date(),
      marketingOptIn: true,
    },
  });

  const seeded = [];
  for (const product of products) {
    const record = await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        summary: product.summary,
        description: product.description,
        details: product.details,
        priceCents: product.priceCents,
        category: product.category,
        material: product.material,
        gemstone: product.gemstone ?? null,
        stock: product.stock,
        images: product.images,
        featured: product.featured,
        status: "PUBLISHED",
      },
      create: { ...product, status: "PUBLISHED" },
    });
    seeded.push(record);
  }

  // A demo order so the dashboard and order history have content.
  const existingOrder = await prisma.order.findFirst({ where: { userId: customer.id } });
  if (!existingOrder) {
    const first = seeded[0]!;
    const third = seeded[2]!;
    const subtotal = first.priceCents + third.priceCents;
    await prisma.order.create({
      data: {
        orderNumber: "BN-2026-DEMO01",
        userId: customer.id,
        status: "CONFIRMED",
        subtotalCents: subtotal,
        totalCents: subtotal,
        customerName: customer.name,
        customerEmail: customer.email,
        addressLine1: "42 Wilmington Square",
        city: "London",
        postalCode: "WC1X 9EH",
        country: "United Kingdom",
        notes: "Please size the signet to an N if possible.",
        items: {
          create: [
            {
              productId: first.id,
              name: first.name,
              slug: first.slug,
              unitPriceCents: first.priceCents,
              quantity: 1,
              imageUrl: first.images[0],
            },
            {
              productId: third.id,
              name: third.name,
              slug: third.slug,
              unitPriceCents: third.priceCents,
              quantity: 1,
              imageUrl: third.images[0],
            },
          ],
        },
      },
    });

    await prisma.notification.createMany({
      data: [
        {
          userId: customer.id,
          type: "ORDER",
          title: "Order BN-2026-DEMO01 confirmed",
          body: "Your signet and pendant are scheduled for finishing. We will write again when they are boxed.",
          href: "/account/orders/BN-2026-DEMO01",
        },
        {
          userId: customer.id,
          type: "ACCOUNT",
          title: "Your account is ready",
          body: "Confirm your e-mail to receive care reminders and atelier notes.",
          href: "/account/profile",
        },
      ],
    });

    await prisma.wishlistItem.createMany({
      data: [seeded[4]!, seeded[6]!].map((product) => ({
        userId: customer.id,
        productId: product.id,
      })),
      skipDuplicates: true,
    });
  }

  await prisma.commission.upsert({
    where: { id: "seed-commission-1" },
    update: {},
    create: {
      id: "seed-commission-1",
      name: "Eleanor Whitfield",
      email: "eleanor@example.com",
      phone: "+44 7700 900123",
      budgetRange: "$5,000 – $10,000",
      message:
        "I have my grandmother's three-stone diamond ring, which I never wear. I would like the stones re-set into a modern band — something I can wear daily. Happy to visit the atelier with the ring.",
      status: "NEW",
    },
  });

  await prisma.commission.upsert({
    where: { id: "seed-commission-2" },
    update: {},
    create: {
      id: "seed-commission-2",
      name: "Jonas Meyer",
      email: "jonas@example.com",
      budgetRange: "$1,000 – $2,500",
      message:
        "Looking for a signet for my son's 21st, with his initials engraved. Ideally in yellow gold, ready by the end of next month.",
      status: "IN_REVIEW",
      internalNote: "Quoted 8 Nov — waiting on initials confirmation.",
    },
  });

  await prisma.newsletterSubscriber.upsert({
    where: { email: "collector@example.com" },
    update: {},
    create: { email: "collector@example.com", source: "seed" },
  });

  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      actorEmail: admin.email,
      action: "seed.completed",
      entityType: "System",
      metadata: { products: seeded.length },
    },
  });

  console.log(
    `Seeded ${seeded.length} products, 1 admin, 1 customer, 2 commissions, 1 demo order.`,
  );
  console.log(`Admin: ${adminEmail} / ${adminPassword}`);
  console.log(`Customer: ${customerEmail} / Customer2026!`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
=======
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin123!', 12)
  
  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@benaiahjewelry.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@benaiahjewelry.com',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN',
    },
  })

  console.log('✅ Admin user created:', admin.email)

  const categories = [
    { name: 'Rings', description: 'Beautiful handcrafted rings', image: '/images/categories/rings.png' },
    { name: 'Earrings', description: 'Elegant earrings for every occasion', image: '/images/categories/earrings.png' },
    { name: 'Necklaces', description: 'Stunning necklaces and pendants', image: '/images/categories/necklaces.png' },
    { name: 'Bracelets', description: 'Delicate bracelets and bangles', image: '/images/categories/bracelets.png' },
    { name: 'Watches', description: 'Luxury timepieces', image: '/images/categories/watches.png' },
    { name: 'Crowns', description: 'Regal crowns and tiaras', image: '/images/categories/crowns.png' },
  ]

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { name: cat.name },
      update: {},
      create: cat,
    })
  }

  console.log('✅ Categories created')

  const ringsCategory = await prisma.category.findUniqueOrThrow({ where: { name: 'Rings' } })
  const earringsCategory = await prisma.category.findUniqueOrThrow({ where: { name: 'Earrings' } })
  const necklacesCategory = await prisma.category.findUniqueOrThrow({ where: { name: 'Necklaces' } })
  const braceletsCategory = await prisma.category.findUniqueOrThrow({ where: { name: 'Bracelets' } })

  const products = [
    {
      name: 'Single-layer Circular Bar Bracelet',
      description: 'Elegant minimalist bracelet with circular bar design. Perfect for everyday wear.',
      price: 295.00,
      oldPrice: 390.00,
      image: '/images/products/bracelet-1.jpg',
      categoryId: braceletsCategory.id,
      badge: 'Sale',
      featured: true,
      stock: 15,
    },
    {
      name: 'Ball Dangle Earrings, Model 647',
      description: 'Sophisticated ball dangle earrings with premium finish.',
      price: 295.00,
      image: '/images/products/earrings-1.jpg',
      categoryId: earringsCategory.id,
      featured: true,
      stock: 20,
    },
    {
      name: 'Gemstone Ring',
      description: 'Beautiful gemstone ring with intricate setting. Handcrafted with precision.',
      price: 295.00,
      image: '/images/products/ring-1.jpg',
      categoryId: ringsCategory.id,
      badge: 'New',
      featured: true,
      stock: 8,
    },
    {
      name: 'Gold Stack Bracelet',
      description: 'Luxurious gold stack bracelet. Perfect for layering or standalone wear.',
      price: 295.00,
      image: '/images/products/bracelet-2.jpg',
      categoryId: braceletsCategory.id,
      featured: true,
      stock: 12,
    },
    {
      name: 'Heart Pendant Necklace',
      description: 'Delicate heart pendant necklace. A perfect gift for someone special.',
      price: 295.00,
      image: '/images/products/necklace-1.jpg',
      categoryId: necklacesCategory.id,
      badge: 'Sale',
      featured: true,
      stock: 18,
    },
    {
      name: 'Star Charm Necklace',
      description: 'Whimsical star charm necklace with adjustable chain.',
      price: 295.00,
      image: '/images/products/necklace-2.jpg',
      categoryId: necklacesCategory.id,
      featured: true,
      stock: 25,
    },
    {
      name: 'Pearl & Gold Ring',
      description: 'Classic pearl and gold ring. Timeless elegance for any occasion.',
      price: 295.00,
      image: '/images/products/ring-2.jpg',
      categoryId: ringsCategory.id,
      featured: true,
      stock: 10,
    },
    {
      name: 'Statement Earrings',
      description: 'Bold statement earrings for special occasions.',
      price: 350.00,
      image: '/images/products/earrings-2.jpg',
      categoryId: earringsCategory.id,
      featured: true,
      stock: 14,
    },
  ]

  for (const product of products) {
    await prisma.product.create({ data: product })
  }

  console.log('✅ Products created')

  const services = [
    {
      title: 'Jewelry Consultancy',
      description: 'Expert advice on jewelry selection, care, and investment.',
      icon: 'Gem',
      features: ['Jewelry Polishing & Cleaning', 'Jewelry Literacy', 'Jewelry and Watch Selection', 'Jewelry Studio Setup'],
    },
    {
      title: 'Jewelry Designing',
      description: 'Custom jewelry design services tailored to your vision.',
      icon: 'Palette',
      features: ['Fine Jewelry', 'Costume Jewelry', 'Traditional Jewelry'],
    },
    {
      title: 'Jewelry Creation',
      description: 'Handcrafted jewelry made with precision and care.',
      icon: 'Hammer',
      features: ['Rings', 'Earrings', 'Necklaces', 'Bracelets', 'Pendants'],
    },
    {
      title: 'Jewelry Accessories',
      description: 'Premium accessories to complement your collection.',
      icon: 'Watch',
      features: ['Watches', 'Anklets', 'Cufflinks'],
    },
  ]

  for (const service of services) {
    await prisma.service.create({ data: service })
  }

  console.log('✅ Services created')

  const courses = [
    {
      title: 'Beginner Jewelry Making',
      description: 'Learn the fundamentals of jewelry making including basic techniques and tools.',
      duration: '2 weeks',
      price: 1500.00,
      maxStudents: 8,
    },
    {
      title: 'Advanced Gemstone Cutting',
      description: 'Master the art of gemstone cutting and polishing.',
      duration: '1 month',
      price: 3500.00,
      maxStudents: 6,
    },
    {
      title: 'Jewelry Design Fundamentals',
      description: 'Learn design principles and create your own jewelry line.',
      duration: '3 weeks',
      price: 2500.00,
      maxStudents: 10,
    },
  ]

  for (const course of courses) {
    await prisma.course.create({ data: course })
  }

  console.log('✅ Courses created')

  const testimonials = [
    {
      name: 'Naomi',
      location: 'Lilongwe',
      content: 'Beautiful craftsmanship and friendly instructors. Bought a custom ring and I\'m thrilled.',
      rating: 5,
      approved: true,
    },
    {
      name: 'Joseph',
      location: 'Blantyre',
      content: 'Great workshop — learned a lot in a single session. Highly recommend the beginner course.',
      rating: 5,
      approved: true,
    },
    {
      name: 'Grace',
      location: 'Mzuzu',
      content: 'Fast shipping and the pieces look even better in person. Excellent customer service.',
      rating: 5,
      approved: true,
    },
  ]

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({ data: testimonial })
  }

  console.log('✅ Testimonials created')
  console.log('🎉 Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
>>>>>>> 269a5ad (Update Benaiah website)
