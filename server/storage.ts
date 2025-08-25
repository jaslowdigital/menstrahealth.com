import { type User, type InsertUser, type Product, type InsertProduct } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Product operations
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    
    // Initialize with sample products for the ecommerce store
    this.initializeSampleProducts();
  }

  private async initializeSampleProducts() {
    const sampleProducts: InsertProduct[] = [
      {
        name: "Organic Cotton Menstrual Pads",
        description: "Ultra-soft, breathable organic cotton pads for comfortable protection. Biodegradable and chemical-free for sensitive skin.",
        price: "24.99",
        category: "affiliate",
        type: "menstrual_products",
        imageUrl: "https://images.unsplash.com/photo-1585345788224-c7da49df3795?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        affiliateUrl: "https://example.com/organic-pads",
        downloadUrl: null,
        isActive: true,
      },
      {
        name: "Menstrual Cup - Size A",
        description: "Medical-grade silicone menstrual cup providing up to 12 hours of comfortable protection. Eco-friendly and cost-effective.",
        price: "34.99", 
        category: "affiliate",
        type: "menstrual_products",
        imageUrl: "https://images.unsplash.com/photo-1576671081837-49000212a370?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        affiliateUrl: "https://example.com/menstrual-cup",
        downloadUrl: null,
        isActive: true,
      },
      {
        name: "Complete Menstrual Health Guide",
        description: "Comprehensive 50-page guide covering everything from menstrual cycle basics to managing symptoms and choosing the right products.",
        price: "19.99",
        category: "digital",
        type: "health_guides", 
        imageUrl: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        affiliateUrl: null,
        downloadUrl: "https://example.com/download/menstrual-guide.pdf",
        isActive: true,
      },
      {
        name: "Period Tracking Worksheet Pack",
        description: "Printable worksheets and templates for tracking your menstrual cycle, symptoms, and mood patterns. Includes 12 months of trackers.",
        price: "9.99",
        category: "digital", 
        type: "educational_materials",
        imageUrl: "https://images.unsplash.com/photo-1586282023692-6d6ec048cb84?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        affiliateUrl: null,
        downloadUrl: "https://example.com/download/tracking-pack.pdf",
        isActive: true,
      }
    ];

    for (const product of sampleProducts) {
      await this.createProduct(product);
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Product operations
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(product => product.isActive);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const now = new Date();
    const product: Product = { 
      ...insertProduct,
      affiliateUrl: insertProduct.affiliateUrl || null,
      downloadUrl: insertProduct.downloadUrl || null,
      isActive: insertProduct.isActive ?? true,
      id, 
      createdAt: now,
      updatedAt: now 
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updateData: Partial<InsertProduct>): Promise<Product | undefined> {
    const existingProduct = this.products.get(id);
    if (!existingProduct) {
      return undefined;
    }
    
    const updatedProduct: Product = {
      ...existingProduct,
      ...updateData,
      updatedAt: new Date(),
    };
    
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }
}

export const storage = new MemStorage();
