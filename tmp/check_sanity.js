const { createClient } = require('@sanity/client');

const client = createClient({
  projectId: 'wpso0hct',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: 'skVETxnsmDzz3l3SnGEJrEuLow6AS6fL8BUa4DJ1sPXAO1KxjrhudZbAYmGS8M27f17TbDOCYASidGgazfB6aQXohkAbClgZe6r4kLVConayYtHBjc6maaCqjOlFVDYT0djmrQlrbjE5Bymgd5uUHNC5frsEbkS1MrmXLlm0Xni1BJ087kLz'
});

async function check() {
  try {
    const products = await client.fetch('*[_type == "product"] { _id, name, "slug": slug.current }');
    console.log('Products found:', products);
    const users = await client.fetch('*[_type == "user"] { _id, email, firstName, lastName }');
    console.log('Users found:', users);
  } catch (err) {
    console.error('Error fetching from Sanity:', err);
  }
}

check();
