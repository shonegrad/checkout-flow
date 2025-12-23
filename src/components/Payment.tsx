import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, CreditCard, Plus, Gift, Lock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { CheckoutData } from '../types';

interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'gift';
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

interface PaymentProps {
  onNext: () => void;
  onBack: () => void;
  onUpdateData: (key: keyof CheckoutData, value: any) => void;
}

/**
 * Step 4: Payment Component.
 * Handles payment method selection and new card entry.
 */
export default function Payment({ onNext, onBack, onUpdateData }: PaymentProps) {
  const [selectedPayment, setSelectedPayment] = useState<string>('card1');
  const [showAddCard, setShowAddCard] = useState(false);
  const [savePayment, setSavePayment] = useState(false);

  const [newCard, setNewCard] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'card1',
      type: 'card',
      title: 'Visa •••• 4242',
      subtitle: 'Expires 12/26',
      icon: <CreditCard size={24} className="text-blue-600" />
    },
    {
      id: 'paypal',
      type: 'paypal',
      title: 'PayPal',
      subtitle: 'alex.chen@email.com',
      icon: <div className="w-6 h-6 bg-blue-600 rounded text-white text-xs flex items-center justify-center">P</div>
    },
    {
      id: 'gift',
      type: 'gift',
      title: 'Gift Card',
      subtitle: 'Enter gift card number',
      icon: <Gift size={24} className="text-[#F96302]" />
    }
  ];

  const handlePaymentSelect = (paymentId: string) => {
    setSelectedPayment(paymentId);
    setShowAddCard(false);
  };

  const handleAddNewCard = () => {
    setShowAddCard(true);
    setSelectedPayment('new');
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\D/g, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleCardInputChange = (field: string, value: string) => {
    let formattedValue = value;

    if (field === 'number') {
      formattedValue = formatCardNumber(value);
    } else if (field === 'expiry') {
      formattedValue = formatExpiry(value);
    } else if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '').substring(0, 4);
    }

    setNewCard((prev) => ({ ...prev, [field]: formattedValue }));
  };

  const handleContinue = () => {
    const selectedMethod = paymentMethods.find(pm => pm.id === selectedPayment) ||
      (selectedPayment === 'new' ? { id: 'new', type: 'card', title: 'New Card' } : null);
    onUpdateData('payment', selectedMethod);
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
          <h2 className="text-lg text-black">Payment Method</h2>
        </div>
        <p className="text-sm text-gray-600 ml-8">
          Choose how you'd like to pay
        </p>
      </div>

      {/* Payment Methods */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {paymentMethods.map((method, index) => (
          <motion.div
            key={method.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handlePaymentSelect(method.id)}
            className={`
              border-2 rounded-lg p-3 cursor-pointer transition-all duration-200
              ${selectedPayment === method.id
                ? 'border-[#F96302] bg-orange-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
              }
            `}
          >
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                {React.cloneElement(method.icon as React.ReactElement, { size: 20 })}
              </div>
              <div className="flex-1">
                <h3 className="text-base text-black">{method.title}</h3>
                <p className="text-sm text-gray-600">{method.subtitle}</p>
              </div>
              <div className={`
                w-4 h-4 rounded-full border-2 flex items-center justify-center
                ${selectedPayment === method.id
                  ? 'border-[#F96302] bg-[#F96302]'
                  : 'border-gray-300'
                }
              `}>
                {selectedPayment === method.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-1.5 h-1.5 rounded-full bg-white"
                  />
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Add New Card Option */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddNewCard}
          className={`
            border-2 rounded-lg p-3 cursor-pointer transition-all duration-200 border-dashed
            ${showAddCard
              ? 'border-[#F96302] bg-orange-50'
              : 'border-gray-300 bg-white hover:border-gray-400'
            }
          `}
        >
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0">
              <Plus size={20} className="text-gray-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-base text-black">Add New Card</h3>
              <p className="text-sm text-gray-600">Credit or debit card</p>
            </div>
          </div>
        </motion.div>

        {/* New Card Form */}
        {showAddCard && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
            className="bg-gray-50 rounded-lg p-3 space-y-3"
          >
            <div>
              <Label htmlFor="cardNumber" className="text-gray-700 text-sm">Card Number</Label>
              <Input
                id="cardNumber"
                value={newCard.number}
                onChange={(e) => handleCardInputChange('number', e.target.value)}
                className="mt-1 h-10"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="expiry" className="text-gray-700 text-sm">Expiry Date</Label>
                <Input
                  id="expiry"
                  value={newCard.expiry}
                  onChange={(e) => handleCardInputChange('expiry', e.target.value)}
                  className="mt-1 h-10"
                  placeholder="MM/YY"
                  maxLength={5}
                />
              </div>
              <div>
                <Label htmlFor="cvv" className="text-gray-700 text-sm">CVV</Label>
                <Input
                  id="cvv"
                  value={newCard.cvv}
                  onChange={(e) => handleCardInputChange('cvv', e.target.value)}
                  className="mt-1 h-10"
                  placeholder="123"
                  maxLength={4}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="cardName" className="text-gray-700 text-sm">Name on Card</Label>
              <Input
                id="cardName"
                value={newCard.name}
                onChange={(e) => handleCardInputChange('name', e.target.value)}
                className="mt-1 h-10"
                placeholder="Alex Chen"
              />
            </div>

            {/* Save Payment Checkbox */}
            <div className="flex items-center space-x-2 pt-1">
              <Checkbox
                id="savePayment"
                checked={savePayment}
                onCheckedChange={setSavePayment}
              />
              <Label htmlFor="savePayment" className="text-xs text-gray-700">
                Save payment for future purchases
              </Label>
            </div>
          </motion.div>
        )}

        {/* Security Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-green-50 border border-green-200 rounded-lg p-3"
        >
          <div className="flex gap-2">
            <Lock size={18} className="text-green-600 mt-0.5" />
            <div>
              <p className="text-green-800 mb-1 text-sm">Secure Payment</p>
              <p className="text-xs text-green-700">
                Your payment information is encrypted and secure. We never store your full card details.
              </p>
            </div>
          </div>
        </motion.div>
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
            Review Order
          </Button>
        </motion.div>
      </div>
    </div>
  );
}