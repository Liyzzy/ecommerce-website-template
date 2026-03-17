const { createClient } = require('@sanity/client');
const fs = require('fs');

const client = createClient({
  projectId: 'wpso0hct',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: 'skVETxnsmDzz3l3SnGEJrEuLow6AS6fL8BUa4DJ1sPXAO1KxjrhudZbAYmGS8M27f17TbDOCYASidGgazfB6aQXohkAbClgZe6r4kLVConayYtHBjc6maaCqjOlFVDYT0djmrQlrbjE5Bymgd5uUHNC5frsEbkS1MrmXLlm0Xni1BJ087kLz'
});

async function debug() {
  let output = '';
  
  const allReviews = await client.fetch('*[_type == "review"] { _id, rating, comment, status, "productRef": product._ref, "userRef": user._ref, createdAt }');
  output += 'ALL reviews in DB:\n' + JSON.stringify(allReviews, null, 2) + '\n\n';

  const products = await client.fetch('*[_type == "product"] { _id, name }');
  output += 'Products:\n' + JSON.stringify(products, null, 2) + '\n\n';

  const productId = 'prod-1';
  const reviews = await client.fetch(
    `*[_type == "review" && product._ref == $productId && status == "approved"] | order(createdAt desc) {
      _id, rating, comment, createdAt, "userName": user->firstName + " " + user->lastName
    }`,
    { productId }
  );
  output += 'Query result for prod-1:\n' + JSON.stringify(reviews, null, 2) + '\n';

  fs.writeFileSync('tmp/debug_output.txt', output);
  console.log('Done - check tmp/debug_output.txt');
}

debug().catch(console.error);
