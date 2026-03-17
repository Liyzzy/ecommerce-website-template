const { createClient } = require('@sanity/client');

// Using the write-enabled client configuration
const client = createClient({
  projectId: 'wpso0hct',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: 'skVETxnsmDzz3l3SnGEJrEuLow6AS6fL8BUa4DJ1sPXAO1KxjrhudZbAYmGS8M27f17TbDOCYASidGgazfB6aQXohkAbClgZe6r4kLVConayYtHBjc6maaCqjOlFVDYT0djmrQlrbjE5Bymgd5uUHNC5frsEbkS1MrmXLlm0Xni1BJ087kLz'
});

const demoCategories = [
  { _id: 'cat-1', name: 'Handicrafts', slug: 'handicrafts' },
  { _id: 'cat-2', name: 'Textiles', slug: 'textiles' },
  { _id: 'cat-3', name: 'local-delicacies', slug: 'local-delicacies' },
  { _id: 'cat-4', name: 'Jewelry', slug: 'jewelry' },
  { _id: 'cat-5', name: 'Home & Living', slug: 'home-living' },
];

const demoProducts = [
  { _id: 'prod-1', name: 'Kadazan Beaded Necklace', slug: 'kadazan-beaded-necklace', categoryId: 'cat-4' },
  { _id: 'prod-2', name: 'Rungus Longhouse Basket', slug: 'rungus-longhouse-basket', categoryId: 'cat-1' },
  { _id: 'prod-3', name: 'Sabah Batik Sarong', slug: 'sabah-batik-sarong', categoryId: 'cat-2' },
  { _id: 'prod-4', name: 'Tenom Coffee Gift Set', slug: 'tenom-coffee-gift-set', categoryId: 'cat-3' },
  { _id: 'prod-5', name: 'Mount Kinabalu Art Print', slug: 'mount-kinabalu-art-print', categoryId: 'cat-5' },
  { _id: 'prod-6', name: 'Bajau Pearl Earrings', slug: 'bajau-pearl-earrings', categoryId: 'cat-4' },
];

async function seed() {
  console.log('Starting seed...');
  
  // Seed categories
  for (const cat of demoCategories) {
    await client.createOrReplace({
      _id: cat._id,
      _type: 'category',
      name: cat.name,
      slug: { _type: 'slug', current: cat.slug }
    });
    console.log(`Seeded category: ${cat.name}`);
  }

  // Seed products
  for (const prod of demoProducts) {
    await client.createOrReplace({
      _id: prod._id,
      _type: 'product',
      name: prod.name,
      slug: { _type: 'slug', current: prod.slug },
      category: {
        _type: 'reference',
        _ref: prod.categoryId
      },
      price: 100, // Minimal for now
      inStock: true,
      featured: true,
      tags: []
    });
    console.log(`Seeded product: ${prod.name}`);
  }
}

seed().catch(console.error);
