import { useQuery } from '@tanstack/react-query';
import { Package, MapPin, Clock, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ordersAPI } from '@/services/api';
import { formatCurrency, formatDate } from '@/lib/utils';

interface Order {
  id: string;
  status: string;
  totalAmount: number;
  deliveryAddress: string;
  createdAt: string;
  items: Array<{
    id: string;
    quantity: number;
    price: number;
    product: {
      name: string;
      unit: string;
    };
  }>;
  supplier: {
    businessName: string;
    address: string;
  };
  payment?: {
    status: string;
  };
}

const statusConfig = {
  PLACED: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Order Placed' },
  CONFIRMED: { icon: CheckCircle, color: 'text-blue-600', bg: 'bg-blue-100', label: 'Confirmed' },
  IN_TRANSIT: { icon: Package, color: 'text-purple-600', bg: 'bg-purple-100', label: 'In Transit' },
  DELIVERED: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', label: 'Delivered' },
  CANCELLED: { icon: Clock, color: 'text-red-600', bg: 'bg-red-100', label: 'Cancelled' },
};

export function Orders() {
  const { data: orders, isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: () => ordersAPI.getAll(),
  });

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-48 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  const ordersList = orders?.data || [];

  if (ordersList.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No orders yet</h2>
          <p className="text-gray-600">Your order history will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Orders</h1>

      <div className="space-y-6">
        {ordersList.map((order: Order) => {
          const statusInfo = statusConfig[order.status as keyof typeof statusConfig] || statusConfig.PLACED;
          const StatusIcon = statusInfo.icon;

          return (
            <Card key={order.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <span>Order #{order.id.slice(-8)}</span>
                      <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${statusInfo.bg} ${statusInfo.color}`}>
                        <StatusIcon className="h-3 w-3" />
                        <span>{statusInfo.label}</span>
                      </div>
                    </CardTitle>
                    <CardDescription>
                      Placed on {formatDate(order.createdAt)}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {formatCurrency(order.totalAmount)}
                    </div>
                    {order.payment && (
                      <div className={`text-sm ${
                        order.payment.status === 'COMPLETED' ? 'text-green-600' : 'text-yellow-600'
                      }`}>
                        Payment {order.payment.status.toLowerCase()}
                      </div>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Order Items */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Items Ordered</h4>
                    <div className="space-y-2">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span>
                            {item.product.name} × {item.quantity} {item.product.unit}
                          </span>
                          <span className="font-medium">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Info */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Delivery Information</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-start space-x-2">
                        <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <span>{order.deliveryAddress}</span>
                      </div>
                      <div>
                        <span className="font-medium">Supplier:</span> {order.supplier.businessName}
                      </div>
                      <div className="text-xs text-gray-500">
                        {order.supplier.address}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Timeline */}
                <div className="mt-6 pt-6 border-t">
                  <h4 className="font-medium text-gray-900 mb-3">Order Status</h4>
                  <div className="flex items-center space-x-4">
                    {Object.entries(statusConfig).map(([status, config], index) => {
                      const Icon = config.icon;
                      const isActive = order.status === status;
                      const isPast = Object.keys(statusConfig).indexOf(order.status) > index;
                      
                      return (
                        <div key={status} className="flex items-center">
                          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                            isActive || isPast ? config.bg : 'bg-gray-100'
                          }`}>
                            <Icon className={`h-4 w-4 ${
                              isActive || isPast ? config.color : 'text-gray-400'
                            }`} />
                          </div>
                          {index < Object.keys(statusConfig).length - 1 && (
                            <div className={`w-8 h-0.5 ${
                              isPast ? 'bg-gray-300' : 'bg-gray-100'
                            }`} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}