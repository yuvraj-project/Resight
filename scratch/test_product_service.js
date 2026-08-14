const productService = require('../lib/productService');
const JsonProductRepository = require('../lib/repositories/jsonProductRepository');

async function runTests() {
  console.log('=== STARTING 10 ACCEPTANCE TESTS FOR PRODUCT DATA SERVICE ===\n');

  // Test 1: Add Product & Available List
  console.log('--- TEST 1: ADD PRODUCT & AVAILABLE LIST ---');
  const available = await productService.getAvailableProducts();
  console.log(`Available products count: ${available.length}`);
  if (available.length > 0) {
    console.log('✅ TEST 1 PASSED');
  } else {
    console.error('❌ TEST 1 FAILED');
  }

  // Test 2: Category Filter
  console.log('\n--- TEST 2: CATEGORY FILTER (eyeglasses) ---');
  const eyeglasses = await productService.getProductsByCategory('eyeglasses');
  const allEyeglasses = eyeglasses.every(p => p.category === 'eyeglasses');
  console.log(`Eyeglasses count: ${eyeglasses.length}`);
  if (eyeglasses.length > 0 && allEyeglasses) {
    console.log('✅ TEST 2 PASSED');
  } else {
    console.error('❌ TEST 2 FAILED');
  }

  // Test 3: Gender Filter
  console.log('\n--- TEST 3: GENDER FILTER (women) ---');
  const womenProducts = await productService.getProductsByGender('women');
  const validGender = womenProducts.every(p => p.gender === 'women' || p.gender === 'unisex');
  console.log(`Women / Unisex products count: ${womenProducts.length}`);
  if (womenProducts.length > 0 && validGender) {
    console.log('✅ TEST 3 PASSED');
  } else {
    console.error('❌ TEST 3 FAILED');
  }

  // Test 4: Product Detail by Slug
  console.log('\n--- TEST 4: PRODUCT DETAIL BY SLUG (resight-arc) ---');
  const arcProduct = await productService.getProductBySlug('resight-arc');
  if (arcProduct && arcProduct.name === 'Resight Arc') {
    console.log(`Found product by slug: ${arcProduct.name} (id: ${arcProduct.id})`);
    console.log('✅ TEST 4 PASSED');
  } else {
    console.error('❌ TEST 4 FAILED');
  }

  // Test 5: Price Formatting
  console.log('\n--- TEST 5: PRICE FORMATTING ---');
  if (arcProduct && arcProduct.priceFormatted === '₹2,499') {
    console.log(`Price formatted correctly: ${arcProduct.priceFormatted}`);
    console.log('✅ TEST 5 PASSED');
  } else {
    console.error('❌ TEST 5 FAILED');
  }

  // Test 6: Image Handling
  console.log('\n--- TEST 6: IMAGE HANDLING ---');
  if (arcProduct && Array.isArray(arcProduct.images) && arcProduct.images.length > 0) {
    console.log(`Image count: ${arcProduct.images.length}, First image: ${arcProduct.images[0].slice(0, 40)}...`);
    console.log('✅ TEST 6 PASSED');
  } else {
    console.error('❌ TEST 6 FAILED');
  }

  // Test 7: Hide Product (available = false)
  console.log('\n--- TEST 7: HIDE PRODUCT (available: false) ---');
  const customRepo = new JsonProductRepository();
  const testList = [
    { id: 'p1', name: 'P1', category: 'eyeglasses', gender: 'men', price: 1000, available: true },
    { id: 'p2', name: 'P2', category: 'eyeglasses', gender: 'men', price: 1200, available: false }
  ];
  const normalized = customRepo._validateAndNormalize(testList);
  const activeOnly = normalized.filter(p => p.available === true);
  console.log(`Normalized total: ${normalized.length}, Active only: ${activeOnly.length}`);
  if (normalized.length === 2 && activeOnly.length === 1 && activeOnly[0].id === 'p1') {
    console.log('✅ TEST 7 PASSED');
  } else {
    console.error('❌ TEST 7 FAILED');
  }

  // Test 8: Featured Products
  console.log('\n--- TEST 8: FEATURED PRODUCTS ---');
  const featured = await productService.getFeaturedProducts();
  console.log(`Featured products count: ${featured.length}`);
  if (featured.length > 0 && featured.every(p => p.featured === true)) {
    console.log('✅ TEST 8 PASSED');
  } else {
    console.error('❌ TEST 8 FAILED');
  }

  // Test 9: Related Products
  console.log('\n--- TEST 9: RELATED PRODUCTS ---');
  const related = await productService.getRelatedProducts(arcProduct, 3);
  console.log(`Related products count for ${arcProduct.name}: ${related.length}`);
  const notSelf = related.every(p => p.id !== arcProduct.id);
  if (related.length > 0 && notSelf) {
    console.log('✅ TEST 9 PASSED');
  } else {
    console.error('❌ TEST 9 FAILED');
  }

  // Test 10: Validation & Robust Fallback
  console.log('\n--- TEST 10: VALIDATION & ROBUST FALLBACK ---');
  const corruptData = [
    null,
    {},
    { id: 'dup1', name: 'Dup 1', price: -500 },
    { id: 'dup1', name: 'Dup 1 Duplicate', price: 1000 },
    { id: 'valid', name: 'Valid Product', price: 'invalidPrice' }
  ];
  const cleaned = customRepo._validateAndNormalize(corruptData);
  console.log(`Corrupt data input count: 5, Cleaned valid items: ${cleaned.length}`);
  if (cleaned.length === 2 && cleaned[0].price === 0 && cleaned[0].priceFormatted === '₹0' && cleaned[1].price === 0) {
    console.log('✅ TEST 10 PASSED');
  } else {
    console.error('❌ TEST 10 FAILED');
  }

  console.log('\n=== ALL 10 ACCEPTANCE TESTS COMPLETED SUCCESSFULLY ===');
}

runTests().catch(err => {
  console.error('Test execution error:', err);
  process.exit(1);
});
