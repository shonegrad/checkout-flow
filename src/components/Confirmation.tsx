import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Package, ShoppingBag, ArrowRight, Clock, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ConfirmationProps {
  onStartOver: () => void;
}

/**
 * Final Step: Confirmation Component.
 * Displays success message and order details.
 */
export default function Confirmation({ onStartOver }: ConfirmationProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const orderNumber = 'HD' + Math.random().toString(36).substr(2, 9).toUpperCase();

  const suggestedArticles = [
    {
      id: 1,
      title: 'How to Install Your New Faucet',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Essential Power Tool Safety Tips',
      image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=300&h=200&fit=crop',
      readTime: '3 min read'
    },
    {
      id: 3,
      title: 'DIY Workshop Organization Ideas',
      image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=300&h=200&fit=crop',
      readTime: '7 min read'
    }
  ];

  const Confetti = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: Math.random() * window.innerWidth,
            y: -10,
            rotate: 0,
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{
            y: window.innerHeight + 10,
            rotate: 360,
            transition: {
              duration: Math.random() * 2 + 2,
              ease: "linear"
            }
          }}
          className={`absolute w-2 h-2 rounded ${Math.random() > 0.5 ? 'bg-[#F96302]' :
              Math.random() > 0.5 ? 'bg-yellow-400' : 'bg-blue-500'
            }`}
        />
      ))}
    </div>
  );

  return (
    <div className="h-full bg-gradient-to-br from-green-50 to-blue-50 relative flex flex-col">
      {showConfetti && <Confetti />}

      <div className="flex-1 overflow-y-auto px-4 py-6 text-center">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            delay: 0.2
          }}
          className="relative mb-6"
        >
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, -10, 10, -5, 5, 0] }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <ShoppingBag size={60} className="text-[#F96302] mx-auto mb-3" />
          </motion.div>

          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute -top-1 -right-1"
          >
            <CheckCircle size={24} className="text-green-500 bg-white rounded-full" />
          </motion.div>
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-6"
        >
          <h1 className="text-xl text-green-700 mb-2">Thanks Alex!</h1>
          <p className="text-lg text-black mb-3">Your order is confirmed</p>
          <div className="bg-white rounded-lg p-3 shadow-sm border border-green-200 max-w-sm mx-auto">
            <p className="text-xs text-gray-600 mb-1">Order Number</p>
            <p className="text-base text-black">{orderNumber}</p>
          </div>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-lg p-4 shadow-sm mb-6 text-left"
        >
          <div className="flex items-center gap-2 mb-3">
            <Package size={20} className="text-[#F96302]" />
            <h3 className="text-base text-black">Order Summary</h3>
          </div>

          <div className="space-y-2 mb-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">3 items</span>
              <span className="text-black">$829.97</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Shipping to Toronto, ON</span>
              <span className="text-green-600">FREE</span>
            </div>
            <div className="border-t border-gray-200 pt-2">
              <div className="flex justify-between">
                <span className="text-black">Total paid</span>
                <span className="text-base text-black">$937.87</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-md">
            <Clock size={14} className="text-blue-600" />
            <span className="text-xs text-blue-800">
              Estimated delivery: Thursday, September 5
            </span>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="space-y-3 mb-6"
        >
          <Button className="w-full h-12 bg-[#F96302] hover:bg-[#e55a02] text-white">
            <Package size={16} className="mr-2" />
            Track Order
          </Button>

          <Button
            onClick={onStartOver}
            variant="outline"
            className="w-full h-12 border-[#F96302] text-[#F96302] hover:bg-orange-50"
          >
            <ShoppingBag size={16} className="mr-2" />
            Keep Shopping
          </Button>
        </motion.div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6"
        >
          <div className="flex items-center gap-2 mb-2">
            <Phone size={16} className="text-blue-600" />
            <h4 className="text-sm text-blue-800">Need Help?</h4>
          </div>
          <p className="text-xs text-blue-700 text-left">
            Questions about your order? Our customer service team is here to help.
            Call 1-800-HOME-DEPOT or visit your nearest store.
          </p>
        </motion.div>

        {/* Suggested Articles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="text-left"
        >
          <h3 className="text-base text-black mb-3">Helpful Project Guides</h3>
          <div className="space-y-3">
            {suggestedArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5 + index * 0.1 }}
                className="flex gap-3 p-2 bg-white rounded-lg shadow-sm border border-gray-200 hover:border-[#F96302] transition-colors cursor-pointer"
              >
                <ImageWithFallback
                  src={article.image}
                  alt={article.title}
                  className="w-16 h-12 object-cover rounded-md flex-shrink-0"
                />
                <div className="flex-1">
                  <h4 className="text-sm text-black mb-1">{article.title}</h4>
                  <p className="text-xs text-gray-600">{article.readTime}</p>
                </div>
                <ArrowRight size={16} className="text-gray-400 mt-1" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Email Confirmation Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
          className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
        >
          <p className="text-xs text-yellow-800">
            📧 Order confirmation and tracking details have been sent to alex.chen@email.com
          </p>
        </motion.div>
      </div>
    </div>
  );
}