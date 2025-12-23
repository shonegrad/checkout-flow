import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Truck, MapPin, Clock, ChevronLeft } from 'lucide-react';
import { Button } from './ui/button';
import { CheckoutData } from '../types';

interface DeliveryOption {
  id: string;
  type: 'shipping' | 'pickup';
  title: string;
  subtitle: string;
  details: string;
  icon: React.ReactNode;
}

interface DeliveryOptionsProps {
  onNext: () => void;
  onBack: () => void;
  onUpdateData: (key: keyof CheckoutData, value: any) => void;
}

/**
 * Step 2: Delivery Options Component.
 * Presents shipping vs pickup options for the order.
 */
export default function DeliveryOptions({ onNext, onBack, onUpdateData }: DeliveryOptionsProps) {
  const [selectedOption, setSelectedOption] = useState<string>('shipping');

  const deliveryOptions: DeliveryOption[] = [
    {
      id: 'shipping',
      type: 'shipping',
      title: 'Ship to Home',
      subtitle: 'Estimated delivery: Thursday, Sep 5',
      details: 'Standard shipping included',
      icon: <Truck size={24} className="text-[#F96302]" />
    },
    {
      id: 'pickup',
      type: 'pickup',
      title: 'Free Store Pickup',
      subtitle: 'Scarborough Town Centre',
      details: 'Available today after 2 PM',
      icon: <MapPin size={24} className="text-[#F96302]" />
    }
  ];

  const handleOptionSelect = (optionId: string) => {
    setSelectedOption(optionId);
  };

  const handleContinue = () => {
    const selected = deliveryOptions.find(opt => opt.id === selectedOption);
    onUpdateData('delivery', selected);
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
          <h2 className="text-lg text-black">Delivery Options</h2>
        </div>
        <p className="text-sm text-gray-600 ml-8">
          How would you like to receive your order?
        </p>
      </div>

      {/* Delivery Options */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {deliveryOptions.map((option, index) => (
          <motion.div
            key={option.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleOptionSelect(option.id)}
            className={`
              border-2 rounded-lg p-3 cursor-pointer transition-all duration-200
              ${selectedOption === option.id
                ? 'border-[#F96302] bg-orange-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
              }
            `}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5">
                {React.cloneElement(option.icon as React.ReactElement, { size: 20 })}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-base text-black">{option.title}</h3>
                  <div className={`
                    w-4 h-4 rounded-full border-2 flex items-center justify-center
                    ${selectedOption === option.id
                      ? 'border-[#F96302] bg-[#F96302]'
                      : 'border-gray-300'
                    }
                  `}>
                    {selectedOption === option.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-1.5 h-1.5 rounded-full bg-white"
                      />
                    )}
                  </div>
                </div>
                <p className="text-sm text-black mb-1">{option.subtitle}</p>
                <div className="flex items-center gap-1 text-xs text-gray-600">
                  <Clock size={12} />
                  <span>{option.details}</span>
                </div>
              </div>
            </div>

            {/* Additional Details for Selected Option */}
            {selectedOption === option.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.2 }}
                className="mt-3 pt-3 border-t border-orange-200"
              >
                {option.type === 'shipping' ? (
                  <div className="space-y-1 text-xs text-gray-700">
                    <p>• Tracking information will be sent via email</p>
                    <p>• Signature may be required for delivery</p>
                    <p>• Items will be left in a safe location if no one is home</p>
                  </div>
                ) : (
                  <div className="space-y-1 text-xs text-gray-700">
                    <p>• 300 Borough Dr, Scarborough, ON M1P 4P5</p>
                    <p>• Bring photo ID for pickup</p>
                    <p>• Store hours: 6 AM - 10 PM daily</p>
                    <p>• Call (416) 296-4433 for assistance</p>
                  </div>
                )}
              </motion.div>
            )}
          </motion.div>
        ))}

        {/* Additional Info */}
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex gap-2">
            <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-blue-600 text-xs">i</span>
            </div>
            <div>
              <p className="text-xs text-blue-800 mb-1">Need help with your order?</p>
              <p className="text-xs text-blue-700">
                Call us anytime at 1-800-HOME-DEPOT or chat with our experts online.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="flex-shrink-0 bg-white border-t border-gray-200 p-3">
        <motion.div
          whileTap={{ scale: 0.98 }}
        >
          <Button
            onClick={handleContinue}
            className="w-full h-12 bg-[#F96302] hover:bg-[#e55a02] text-white"
          >
            Continue
          </Button>
        </motion.div>
      </div>
    </div>
  );
}