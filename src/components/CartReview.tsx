import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CartItem, CheckoutData } from '../types';

interface CartReviewProps {
  onNext: () => void;
  onUpdateData: (key: keyof CheckoutData, value: any) => void;
}

/**
 * Step 1: Cart Review Component.
 * Allows users to review items in their cart, adjust quantities, and see cost breakdown.
 */
export default function CartReview({ onNext, onUpdateData }: CartReviewProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'DEWALT 20V Max Cordless Drill',
      price: 199.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=200&h=200&fit=crop'
    },
    {
      id: '2',
      name: 'Milwaukee M18 FUEL Hammer Drill',
      price: 249.99,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop'
    },
    {
      id: '3',
      name: 'Ryobi 18V Circular Saw',
      price: 129.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=200&h=200&fit=crop'
    }
  ]);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.13; // 13% HST for Ontario
  const total = subtotal + tax;
  const freeShipping = subtotal >= 49;

  const handleCheckout = () => {
    onUpdateData('cart', cartItems);
    onNext();
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-4 bg-gray-50 flex-shrink-0">
        <div className="flex items-center gap-3">
          <ShoppingCart size={20} className="text-[#F96302]" />
          <h2 className="text-lg text-black">Your Cart</h2>
        </div>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {cartItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white border border-gray-200 rounded-lg p-3"
          >
            <div className="flex gap-3">
              <ImageWithFallback
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-md flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm text-black mb-1 truncate">{item.name}</h3>
                <p className="text-base text-[#F96302] mb-2">${item.price.toFixed(2)}</p>

                {/* Quantity Selector */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-600">Qty:</span>
                  <div className="flex items-center border border-gray-300 rounded-md">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1.5 hover:bg-gray-100 rounded-l-md"
                    >
                      <Minus size={14} className="text-gray-600" />
                    </motion.button>
                    <span className="px-3 py-1.5 min-w-[40px] text-center text-black text-sm">
                      {item.quantity}
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1.5 hover:bg-gray-100 rounded-r-md"
                    >
                      <Plus size={14} className="text-gray-600" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="flex-shrink-0 px-4 py-3 bg-gray-50 border-t border-gray-200">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="text-black">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Estimated Tax (HST)</span>
            <span className="text-black">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Shipping</span>
            <span className={freeShipping ? "text-green-600" : "text-black"}>
              {freeShipping ? 'FREE' : 'TBD'}
            </span>
          </div>
          <div className="border-t border-gray-300 pt-2">
            <div className="flex justify-between">
              <span className="text-base text-black">Total</span>
              <span className="text-base text-black">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Free Shipping Message */}
        {freeShipping && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-3 p-2 bg-green-50 border border-green-200 rounded-md"
          >
            <p className="text-xs text-green-700">
              🎉 You qualify for free shipping on orders over $49!
            </p>
          </motion.div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="flex-shrink-0 bg-white border-t border-gray-200 p-3">
        <motion.div
          whileTap={{ scale: 0.98 }}
          className="mb-2"
        >
          <Button
            onClick={handleCheckout}
            className="w-full h-12 bg-[#F96302] hover:bg-[#e55a02] text-white"
          >
            Checkout - ${total.toFixed(2)}
          </Button>
        </motion.div>
        <button className="w-full text-center text-[#F96302] hover:underline text-sm">
          Continue Shopping
        </button>
      </div>
    </div>
  );
}