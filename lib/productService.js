const JsonProductRepository = require('./repositories/jsonProductRepository');

class ProductService {
  constructor(repository) {
    this.repository = repository || new JsonProductRepository();
  }

  async getAllProducts() {
    return await this.repository.getAllProducts();
  }

  async getAvailableProducts() {
    return await this.repository.getAvailableProducts();
  }

  async getProductById(id) {
    if (!id) return null;
    return await this.repository.getProductById(id);
  }

  async getProductBySlug(slug) {
    if (!slug) return null;
    return await this.repository.getProductBySlug(slug);
  }

  async getProductsByCategory(category) {
    if (!category) return await this.getAvailableProducts();
    return await this.repository.getProductsByCategory(category);
  }

  async getProductsByGender(gender) {
    if (!gender) return await this.getAvailableProducts();
    return await this.repository.getProductsByGender(gender);
  }

  async getFeaturedProducts() {
    return await this.repository.getFeaturedProducts();
  }

  /**
   * Returns related products based on category and gender matching,
   * excluding the current product, sorted by relevance.
   */
  async getRelatedProducts(product, limit = 4) {
    if (!product) return [];
    const available = await this.getAvailableProducts();

    // Exclude current product
    const candidates = available.filter(p => p.id !== product.id && p.slug !== product.slug);

    // Score candidates based on matching category and gender
    const scored = candidates.map(p => {
      let score = 0;
      if (p.category === product.category) score += 2;
      if (p.gender === product.gender || p.gender === 'unisex') score += 1;
      return { product: p, score };
    });

    // Sort by highest score, then fallback to candidates
    scored.sort((a, b) => b.score - a.score);

    return scored.slice(0, limit).map(item => item.product);
  }

  /**
   * Filters available products by optional category and gender criteria.
   */
  async filterProducts({ category, gender }) {
    let products = await this.getAvailableProducts();

    if (category && category !== 'all') {
      const targetCat = String(category).toLowerCase().trim();
      products = products.filter(p => p.category === targetCat);
    }

    if (gender && gender !== 'all') {
      const targetGender = String(gender).toLowerCase().trim();
      products = products.filter(p => p.gender === targetGender || p.gender === 'unisex');
    }

    return products;
  }
}

// Export singleton instance by default, along with Class for testing/dependency injection
const defaultService = new ProductService();
defaultService.ProductService = ProductService;

module.exports = defaultService;
