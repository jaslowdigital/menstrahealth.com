import { useQuery } from "@tanstack/react-query";
import { ShoppingCart, ExternalLink, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import type { Product } from "@shared/schema";

export default function Products() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const affiliateProducts = products.filter(p => p.category === 'affiliate');
  const digitalProducts = products.filter(p => p.category === 'digital');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-12 bg-gray-300 rounded mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-light-pink to-light-green py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="text-products-title">
            Menstrual Health Products & Resources
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-products-description">
            Discover quality menstrual products and educational guides to support your health journey.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Affiliate Products Section */}
        {affiliateProducts.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center mb-8">
              <ShoppingCart className="w-8 h-8 text-primary-pink mr-3" />
              <div>
                <h2 className="text-3xl font-bold text-gray-900" data-testid="text-affiliate-title">
                  Recommended Products
                </h2>
                <p className="text-gray-600 mt-2" data-testid="text-affiliate-description">
                  Carefully selected menstrual health products from trusted brands
                </p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {affiliateProducts.map((product) => (
                <Card key={product.id} className="hover:shadow-lg transition-shadow" data-testid={`card-affiliate-${product.id}`}>
                  <CardHeader className="p-0">
                    <img 
                      src={product.imageUrl} 
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                      data-testid={`img-product-${product.id}`}
                    />
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <CardTitle className="text-lg text-gray-900" data-testid={`text-product-name-${product.id}`}>
                        {product.name}
                      </CardTitle>
                      <Badge variant="secondary" className="bg-light-green text-accent-green" data-testid={`badge-type-${product.id}`}>
                        {product.type.replace('_', ' ')}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-600 mb-4" data-testid={`text-product-description-${product.id}`}>
                      {product.description}
                    </CardDescription>
                    <div className="text-2xl font-bold text-primary-pink" data-testid={`text-product-price-${product.id}`}>
                      ${product.price}
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <Button 
                      className="w-full bg-primary-pink hover:bg-pink-600 text-white"
                      onClick={() => window.open(product.affiliateUrl!, '_blank')}
                      data-testid={`button-buy-${product.id}`}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Shop Now
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Separator */}
        {affiliateProducts.length > 0 && digitalProducts.length > 0 && (
          <Separator className="my-16" />
        )}

        {/* Digital Products Section */}
        {digitalProducts.length > 0 && (
          <section>
            <div className="flex items-center mb-8">
              <Download className="w-8 h-8 text-accent-green mr-3" />
              <div>
                <h2 className="text-3xl font-bold text-gray-900" data-testid="text-digital-title">
                  Educational Resources
                </h2>
                <p className="text-gray-600 mt-2" data-testid="text-digital-description">
                  Comprehensive guides and educational materials for menstrual health
                </p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {digitalProducts.map((product) => (
                <Card key={product.id} className="hover:shadow-lg transition-shadow" data-testid={`card-digital-${product.id}`}>
                  <CardHeader className="p-0">
                    <img 
                      src={product.imageUrl} 
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                      data-testid={`img-resource-${product.id}`}
                    />
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <CardTitle className="text-lg text-gray-900" data-testid={`text-resource-name-${product.id}`}>
                        {product.name}
                      </CardTitle>
                      <Badge variant="secondary" className="bg-light-pink text-primary-pink" data-testid={`badge-resource-type-${product.id}`}>
                        {product.type.replace('_', ' ')}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-600 mb-4" data-testid={`text-resource-description-${product.id}`}>
                      {product.description}
                    </CardDescription>
                    <div className="text-2xl font-bold text-accent-green" data-testid={`text-resource-price-${product.id}`}>
                      ${product.price}
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <Button 
                      className="w-full bg-accent-green hover:bg-green-600 text-white"
                      onClick={() => window.open(product.downloadUrl!, '_blank')}
                      data-testid={`button-download-${product.id}`}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Now
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {products.length === 0 && (
          <div className="text-center py-16" data-testid="empty-products">
            <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-6 flex items-center justify-center">
              <ShoppingCart className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Coming Soon!</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              We're working hard to bring you the best menstrual health products and educational resources. 
              Check back soon for our curated selection.
            </p>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
}