const fs = require('fs');
const path = require('path');
const ProductRepositoryInterface = require('./productRepositoryInterface');

class JsonProductRepository extends ProductRepositoryInterface {
  constructor(filePath) {
    super();
    this.filePath = filePath || path.join(__dirname, '../../data/products.json');
  }

  _loadProducts() {
    try {
      if (!fs.existsSync(this.filePath)) {
        console.warn(`[JsonProductRepository] Data file not found at ${this.filePath}`);
        return [];
      }
      const rawData = fs.readFileSync(this.filePath, 'utf8');
      const parsed = JSON.parse(rawData);
      if (!Array.isArray(parsed)) {
        console.warn('[JsonProductRepository] Expected JSON array in products.json');
        return [];
      }
      return this._validateAndNormalize(parsed);
    } catch (err) {
      console.error('[JsonProductRepository] Error loading products:', err.message);
      return [];
    }
  }

  _validateAndNormalize(rawProducts) {
    const validProducts = [];
    const seenIds = new Set();
    const seenSlugs = new Set();

    const allowedCategories = ['eyeglasses', 'sunglasses', 'contact-lenses', 'accessories'];
    const allowedGenders = ['men', 'women', 'kids', 'unisex'];

    for (let item of rawProducts) {
      if (!item || typeof item !== 'object') continue;

      // Required fields check
      const id = String(item.id || '').trim();
      const name = String(item.name || '').trim();
      if (!id || !name) continue;

      // Duplicate check
      if (seenIds.has(id)) {
        console.warn(`[JsonProductRepository] Duplicate product ID found: ${id}`);
        continue;
      }
      seenIds.add(id);

      const slug = String(item.slug || id).trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
      if (seenSlugs.has(slug)) {
        console.warn(`[JsonProductRepository] Duplicate product slug found: ${slug}`);
        continue;
      }
      seenSlugs.add(slug);

      // Normalize category & gender
      let category = String(item.category || 'eyeglasses').toLowerCase().trim();
      if (!allowedCategories.includes(category)) {
        category = 'eyeglasses';
      }

      let gender = String(item.gender || 'unisex').toLowerCase().trim();
      if (!allowedGenders.includes(gender)) {
        gender = 'unisex';
      }

      // Price normalization
      let price = Number(item.price);
      if (isNaN(price) || price < 0) {
        price = 0;
      }

      const currency = item.currency || 'INR';
      const priceFormatted = item.priceFormatted || `₹${price.toLocaleString('en-IN')}`;

      // Images normalization
      let images = Array.isArray(item.images) ? item.images.filter(img => typeof img === 'string' && img.length > 0) : [];
      if (images.length === 0 && item.image) {
        images = [item.image];
      }
      if (images.length === 0) {
        images = ['/images/resight-logo.png'];
      }

      validProducts.push({
        id,
        slug,
        name,
        category,
        gender,
        frameShape: item.frameShape || null,
        color: item.color || null,
        material: item.material || null,
        price,
        currency,
        priceFormatted,
        shortDescription: item.shortDescription || item.description || '',
        description: item.description || item.shortDescription || '',
        images,
        badge: item.badge || null,
        specs: item.specs || null,
        colors: Array.isArray(item.colors) ? item.colors : (item.colors ? [item.colors] : null),
        featured: Boolean(item.featured),
        available: item.available !== undefined ? Boolean(item.available) : true
      });
    }

    return validProducts;
  }

  async getAllProducts() {
    return this._loadProducts();
  }

  async getAvailableProducts() {
    const all = await this.getAllProducts();
    return all.filter(p => p.available === true);
  }

  async getProductById(id) {
    const all = await this.getAllProducts();
    return all.find(p => p.id === id) || null;
  }

  async getProductBySlug(slug) {
    const all = await this.getAllProducts();
    return all.find(p => p.slug === slug || p.id === slug) || null;
  }

  async getProductsByCategory(category) {
    const available = await this.getAvailableProducts();
    const targetCat = String(category).toLowerCase().trim();
    return available.filter(p => p.category === targetCat);
  }

  async getProductsByGender(gender) {
    const available = await this.getAvailableProducts();
    const targetGender = String(gender).toLowerCase().trim();
    return available.filter(p => p.gender === targetGender || p.gender === 'unisex');
  }

  async getFeaturedProducts() {
    const available = await this.getAvailableProducts();
    return available.filter(p => p.featured === true);
  }
}

module.exports = JsonProductRepository;
