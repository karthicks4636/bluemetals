import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { productsAPI, cartAPI } from '@/services/api';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

interface Product {
  id: string;
  name: string;
  description: string;
  unit: string;
  category: string;
  supplierProducts: Array<{
    id: string;
    price: number;
    availability: number;
    supplier: {
      id: string;
      businessName: string;
      address: string;
      latitude: number;
      longitude: number;
    };
  }>;
}

export function Products() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const { setCart } = useCartStore();

  const { data: products, isLoading } = useQuery({
    queryKey: ['products', location],
    queryFn: () => productsAPI.getAll(location?.lat, location?.lng),
  });

  useEffect(() => {
    // Get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.log('Location access denied:', error);
        }
      );
    }
  }, []);

  const handleAddToCart = async (product: Product, supplierProduct: any, quantity: number) => {
    try {
      await cartAPI.addItem({
        productId: product.id,
        quantity,
        price: supplierProduct.price,
      });

      // Refresh cart
      const cartResponse = await cartAPI.get();
      setCart(cartResponse.data);

      toast.success(`Added ${quantity} ${product.unit} of ${product.name} to cart`);
    } catch (error) {
      toast.error('Failed to add item to cart');
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <div className="h-48 bg-gray-200 rounded-t-lg"></div>
              <CardHeader>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Sand Products</h1>
        <p className="text-gray-600">
          High-quality M-Sand and P-Sand from verified suppliers near you
        </p>
        {location && (
          <div className="flex items-center mt-2 text-sm text-gray-500">
            <MapPin className="h-4 w-4 mr-1" />
            Showing products near your location
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products?.data?.map((product: Product) => (
          <Card key={product.id} className="overflow-hidden">
            <div className={`h-48 ${
              product.category === 'M_SAND' 
                ? 'bg-gradient-to-r from-yellow-400 to-orange-500' 
                : 'bg-gradient-to-r from-amber-400 to-yellow-600'
            }`}>
              <div className="h-full flex items-center justify-center">
                <h3 className="text-white text-2xl font-bold">{product.category}</h3>
              </div>
            </div>
            
            <CardHeader>
              <CardTitle>{product.name}</CardTitle>
              <CardDescription>{product.description}</CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                {product.supplierProducts?.map((supplierProduct) => (
                  <div key={supplierProduct.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{supplierProduct.supplier.businessName}</h4>
                        <p className="text-sm text-gray-500">{supplierProduct.supplier.address}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">
                          {formatCurrency(supplierProduct.price)}
                        </div>
                        <div className="text-sm text-gray-500">per {product.unit}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Available: {supplierProduct.availability} {product.unit}
                      </span>
                      
                      <div className="flex items-center space-x-2">
                        <Input
                          type="number"
                          min="1"
                          max={supplierProduct.availability}
                          defaultValue="1"
                          className="w-20"
                          id={`quantity-${supplierProduct.id}`}
                        />
                        <Button
                          size="sm"
                          onClick={() => {
                            const quantityInput = document.getElementById(`quantity-${supplierProduct.id}`) as HTMLInputElement;
                            const quantity = parseInt(quantityInput.value) || 1;
                            handleAddToCart(product, supplierProduct, quantity);
                          }}
                          disabled={supplierProduct.availability === 0}
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                
                {(!product.supplierProducts || product.supplierProducts.length === 0) && (
                  <div className="text-center py-4 text-gray-500">
                    No suppliers available in your area
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {(!products?.data || products.data.length === 0) && !isLoading && (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No products available</h3>
          <p className="text-gray-500">Check back later for new products in your area.</p>
        </div>
      )}
    </div>
  );
}