import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, MapPin, Phone, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { CheckoutData } from '../types';

interface AddressContactProps {
  onNext: () => void;
  onBack: () => void;
  onUpdateData: (key: keyof CheckoutData, value: any) => void;
}

interface AddressData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  unit: string;
  city: string;
  province: string;
  postalCode: string;
}

/**
 * Step 3: Address & Contact Component.
 * Collects user contact info and shipping address validation.
 */
export default function AddressContact({ onNext, onBack, onUpdateData }: AddressContactProps) {
  const [addressData, setAddressData] = useState<AddressData>({
    firstName: 'Alex',
    lastName: 'Chen',
    email: 'alex.chen@email.com',
    phone: '(416) 555-0123',
    address: '123 Main Street',
    unit: 'Apt 205',
    city: 'Toronto',
    province: 'ON',
    postalCode: 'M5V 3A1'
  });

  const [errors, setErrors] = useState<Partial<AddressData>>({});

  const handleInputChange = (field: keyof AddressData, value: string) => {
    setAddressData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = () => {
    const newErrors: Partial<AddressData> = {};

    if (!addressData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!addressData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!addressData.email.trim()) newErrors.email = 'Email is required';
    if (!addressData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!addressData.address.trim()) newErrors.address = 'Address is required';
    if (!addressData.city.trim()) newErrors.city = 'City is required';
    if (!addressData.postalCode.trim()) newErrors.postalCode = 'Postal code is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (validateForm()) {
      onUpdateData('address', addressData);
      onNext();
    }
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
          <h2 className="text-lg text-black">Shipping Address</h2>
        </div>
        <p className="text-sm text-gray-600 ml-8">
          Where should we deliver your order?
        </p>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2 mb-3">
            <User size={18} className="text-[#F96302]" />
            <h3 className="text-base text-black">Contact Information</h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="firstName" className="text-gray-700 text-sm">First Name</Label>
              <Input
                id="firstName"
                value={addressData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className={`mt-1 h-10 ${errors.firstName ? 'border-red-500' : ''}`}
                placeholder="First name"
              />
              {errors.firstName && (
                <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
              )}
            </div>
            <div>
              <Label htmlFor="lastName" className="text-gray-700 text-sm">Last Name</Label>
              <Input
                id="lastName"
                value={addressData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className={`mt-1 h-10 ${errors.lastName ? 'border-red-500' : ''}`}
                placeholder="Last name"
              />
              {errors.lastName && (
                <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="email" className="text-gray-700 text-sm">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={addressData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={`mt-1 h-10 ${errors.email ? 'border-red-500' : ''}`}
              placeholder="your.email@example.com"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <Label htmlFor="phone" className="text-gray-700 text-sm">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              value={addressData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className={`mt-1 h-10 ${errors.phone ? 'border-red-500' : ''}`}
              placeholder="(416) 555-0123"
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
            )}
          </div>
        </motion.div>

        {/* Shipping Address */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2 mb-3">
            <MapPin size={18} className="text-[#F96302]" />
            <h3 className="text-base text-black">Shipping Address</h3>
          </div>

          <div>
            <Label htmlFor="address" className="text-gray-700 text-sm">Street Address</Label>
            <Input
              id="address"
              value={addressData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className={`mt-1 h-10 ${errors.address ? 'border-red-500' : ''}`}
              placeholder="123 Main Street"
            />
            {errors.address && (
              <p className="text-red-500 text-xs mt-1">{errors.address}</p>
            )}
          </div>

          <div>
            <Label htmlFor="unit" className="text-gray-700 text-sm">Unit/Apartment (Optional)</Label>
            <Input
              id="unit"
              value={addressData.unit}
              onChange={(e) => handleInputChange('unit', e.target.value)}
              className="mt-1 h-10"
              placeholder="Apt, Suite, Unit..."
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="city" className="text-gray-700 text-sm">City</Label>
              <Input
                id="city"
                value={addressData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                className={`mt-1 h-10 ${errors.city ? 'border-red-500' : ''}`}
                placeholder="Toronto"
              />
              {errors.city && (
                <p className="text-red-500 text-xs mt-1">{errors.city}</p>
              )}
            </div>
            <div>
              <Label htmlFor="province" className="text-gray-700 text-sm">Province</Label>
              <Input
                id="province"
                value={addressData.province}
                onChange={(e) => handleInputChange('province', e.target.value)}
                className="mt-1 h-10"
                placeholder="ON"
                maxLength={2}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="postalCode" className="text-gray-700 text-sm">Postal Code</Label>
            <Input
              id="postalCode"
              value={addressData.postalCode}
              onChange={(e) => handleInputChange('postalCode', e.target.value.toUpperCase())}
              className={`mt-1 h-10 ${errors.postalCode ? 'border-red-500' : ''}`}
              placeholder="M5V 3A1"
              maxLength={7}
            />
            {errors.postalCode && (
              <p className="text-red-500 text-xs mt-1">{errors.postalCode}</p>
            )}
          </div>
        </motion.div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-3"
        >
          <div className="flex gap-2">
            <Phone size={18} className="text-blue-600 mt-0.5" />
            <div>
              <p className="text-blue-800 mb-1 text-sm">Need help?</p>
              <p className="text-xs text-blue-700">
                Call us anytime at 1-800-HOME-DEPOT for address assistance.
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
            Use this Address
          </Button>
        </motion.div>
      </div>
    </div>
  );
}