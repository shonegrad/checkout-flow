import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, MapPin, CreditCard, Truck, Calendar, Edit2 } from 'lucide-react';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CheckoutData } from '../types';

interface OrderReviewProps {
  onNext: () => void;
  onBack: () => void;
  checkoutData: CheckoutData;
}

/**
 * Step 5: Order Review Component.
 * Summary of all entered details before final submission.
 */
export default function OrderReview({ onNext, onBack, checkoutData }: OrderReviewProps) {
  const [emailOptIn, setEmailOptIn] = useState(false);

  // Mock cart data for display
  const cartItems = [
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
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.13;
  const total = subtotal + tax;

  const handlePlaceOrder = () => {
    onNext();
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-4 py-4 bg-gray-50 flex-shrink-0">
        <div className="flex items-center gap-3 mb-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="p-1.5 -ml-1.5 hover:bg-gray-200 rounded-full"
          >
            <ChevronLeft size={20} className="text-gray-700" />
          </motion.button>
          <h2 className="text-lg text-black">Review Your Order</h2>
        </div>
        <p className="text-sm text-gray-600 ml-8">
          Please review your order details before placing
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">

        {/* Order Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base text-black">Order Items ({cartItems.length})</h3>
            <button className="text-[#F96302] hover:underline text-xs flex items-center gap-1">
              <Edit2 size={12} />
              Edit
            </button>
          </div>

          <div className="space-y-3">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-md"
                />
                <div className="flex-1">
                  <h4 className="text-sm text-black mb-1">{item.name}</h4>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Qty: {item.quantity}</span>
                    <span className="text-sm text-[#F96302]">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Delivery Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base text-black">Delivery Method</h3>
            <button className="text-[#F96302] hover:underline text-xs flex items-center gap-1">
              <Edit2 size={12} />
              Change
            </button>
          </div>

          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Truck size={18} className="text-[#F96302]" />
              <div>
                <p className="text-sm text-black">Ship to Home</p>
                <div className="flex items-center gap-2 text-xs text-gray-600 mt-1">
                  <Calendar size={12} />
                  <span>Estimated delivery: Thursday, Sep 5</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Shipping Address */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base text-black">Shipping Address</h3>
            <button className="text-[#F96302] hover:underline text-xs flex items-center gap-1">
              <Edit2 size={12} />
              Edit
            </button>
          </div>

          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-[#F96302] mt-1" />
              <div>
                <p className="text-sm text-black">Alex Chen</p>
                <p className="text-xs text-gray-600">123 Main Street, Apt 205</p>
                <p className="text-xs text-gray-600">Toronto, ON M5V 3A1</p>
                <p className="text-xs text-gray-600 mt-1">(416) 555-0123</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base text-black">Payment Method</h3>
            <button className="text-[#F96302] hover:underline text-xs flex items-center gap-1">
              <Edit2 size={12} />
              Change
            </button>
          </div>

          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <CreditCard size={18} className="text-blue-600" />
              <div>
                <p className="text-sm text-black">Visa •••• 4242</p>
                <p className="text-xs text-gray-600">Expires 12/26</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gray-50 rounded-lg p-3"
        >
          <h3 className="text-base text-black mb-3">Order Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-black">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Shipping</span>
              <span className="text-green-600">FREE</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax (HST 13%)</span>
              <span className="text-black">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-300 pt-2">
              <div className="flex justify-between">
                <span className="text-base text-black">Total</span>
                <span className="text-base text-black">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Estimated Arrival */}
          <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded-md">
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-blue-600" />
              <span className="text-xs text-blue-800">
                Estimated arrival: Thursday, September 5
              </span>
            </div>
          </div>
        </motion.div>

        {/* Email Opt-in */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex items-start space-x-2 p-3 bg-orange-50 border border-orange-200 rounded-lg"
        >
          <Checkbox
            id="emailOptIn"
            checked={emailOptIn}
            onCheckedChange={setEmailOptIn}
            className="mt-0.5"
          />
          <div>
            <Label htmlFor="emailOptIn" className="text-sm text-black cursor-pointer">
              Email me DIY tips and project inspiration
            </Label>
            <p className="text-xs text-gray-600 mt-1">
              Get exclusive offers, project ideas, and expert advice delivered to your inbox.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Action */}
      <div className="flex-shrink-0 bg-white border-t border-gray-200 p-3">
        <motion.div
          whileTap={{ scale: 0.98 }}
        >
          <Button
            onClick={handlePlaceOrder}
            className="w-full h-12 bg-[#F96302] hover:bg-[#e55a02] text-white"
          >
            Place Order - ${total.toFixed(2)}
          </Button>
        </motion.div>
        <p className="text-xs text-gray-500 text-center mt-2">
          By placing this order, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}