import React, { useState } from 'react';
import { CheckoutData } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Progress } from './components/ui/progress';
import MobileFrame from './components/MobileFrame';
import CartReview from './components/CartReview';
import DeliveryOptions from './components/DeliveryOptions';
import AddressContact from './components/AddressContact';
import Payment from './components/Payment';
import OrderReview from './components/OrderReview';
import Confirmation from './components/Confirmation';

/**
 * Main application component for the Checkout Flow.
 * Manages the state of the checkout process, including current step and checkout data.
 */
export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [checkoutData, setCheckoutData] = useState<CheckoutData>({
    cart: [],
    delivery: null,
    address: null,
    payment: null
  });

  const steps = [
    'Cart',
    'Delivery',
    'Address',
    'Payment',
    'Review'
  ];

  /**
   * Updates a specific field in the checkout data.
   * @param key - The key of the field to update (e.g., 'cart', 'delivery').
   * @param value - The new value for the field.
   */
  const updateCheckoutData = (key: keyof CheckoutData, value: any) => {
    setCheckoutData(prev => ({ ...prev, [key]: value }));
  };

  /**
   * Advances to the next step in the checkout flow.
   */
  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep((prev) => Math.min(prev + 1, 5));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  /**
   * Renders the component for the current step.
   * @returns The React component for the current step.
   */
  const renderStep = () => {
    switch (currentStep) {
      case 0: // Original step 0 was Cart, now it's 1 in the new logic
        return <CartReview onNext={nextStep} onUpdateData={updateCheckoutData} />;
      case 1:
        return <CartReview onNext={nextStep} onUpdateData={updateCheckoutData} />;
      case 2:
        return (
          <DeliveryOptions
            onNext={nextStep}
            onBack={prevStep}
            onUpdateData={updateCheckoutData}
          />
        );
      case 3:
        return (
          <AddressContact
            onNext={nextStep}
            onBack={prevStep}
            onUpdateData={updateCheckoutData}
          />
        );
      case 4:
        return (
          <Payment
            onNext={nextStep}
            onBack={prevStep}
            onUpdateData={updateCheckoutData}
          />
        );
      case 5:
        return (
          <OrderReview
            onNext={nextStep}
            onBack={prevStep}
            checkoutData={checkoutData}
          />
        );
      case 6: // This case is added to handle the Confirmation step, assuming nextStep can go up to 6 now.
        return <Confirmation onStartOver={() => setCurrentStep(0)} />;
      default:
        return null;
    }
  };

  return (
    <MobileFrame>
      <div className="h-full bg-white flex flex-col">
        {/* Progress Header */}
        {currentStep < 5 && (
          <div className="bg-white border-b border-gray-200 flex-shrink-0 z-10">
            <div className="px-4 py-3">
              <div className="flex items-center justify-between mb-2">
                <h1 className="text-base text-black font-medium">Checkout</h1>
                <span className="text-xs text-gray-600">
                  Step {currentStep + 1} of {steps.length}
                </span>
              </div>
              <Progress
                value={((currentStep + 1) / steps.length) * 100}
                className="h-1.5"
                style={{
                  backgroundColor: '#f3f4f6',
                }}
              />
              <div className="flex justify-between mt-1.5">
                {steps.map((step, index) => (
                  <span
                    key={step}
                    className={`text-[10px] ${index <= currentStep ? 'text-[#F96302]' : 'text-gray-400'
                      }`}
                  >
                    {step}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
                opacity: { duration: 0.2 }
              }}
              className="h-full"
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </MobileFrame>
  );
}