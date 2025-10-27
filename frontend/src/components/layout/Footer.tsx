import { Package } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Package className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-gray-900">Sandify</span>
            </div>
            <p className="text-gray-600 max-w-md">
              Making sand ordering as easy as food delivery. Get M-Sand and P-Sand 
              delivered to your construction site with real-time tracking.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">
              Products
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-900">M-Sand</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">P-Sand</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Construction Sand</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">
              Support
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Help Center</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Contact Us</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Track Order</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-center text-gray-500">
            © 2025 Sandify. All rights reserved. Making construction material delivery simple.
          </p>
        </div>
      </div>
    </footer>
  );
}