/**
 * Product Repository Contract / Interface
 * Defines standard product query operations required by ProductService.
 * Any concrete repository (JsonProductRepository, GoogleSheetsProductRepository)
 * must implement these methods.
 */
class ProductRepositoryInterface {
  async getAllProducts() {
    throw new Error('Method getAllProducts() must be implemented.');
  }

  async getAvailableProducts() {
    throw new Error('Method getAvailableProducts() must be implemented.');
  }

  async getProductById(id) {
    throw new Error('Method getProductById(id) must be implemented.');
  }

  async getProductBySlug(slug) {
    throw new Error('Method getProductBySlug(slug) must be implemented.');
  }

  async getProductsByCategory(category) {
    throw new Error('Method getProductsByCategory(category) must be implemented.');
  }

  async getProductsByGender(gender) {
    throw new Error('Method getProductsByGender(gender) must be implemented.');
  }

  async getFeaturedProducts() {
    throw new Error('Method getFeaturedProducts() must be implemented.');
  }
}

module.exports = ProductRepositoryInterface;
