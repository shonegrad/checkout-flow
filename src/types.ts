export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  description?: string;
}

export interface DeliveryInfo {
  id: string;
  method: string;
  price: number;
  estimate: string;
}

export interface AddressInfo {
  fullName: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  email: string;
  phone: string;
}

export interface PaymentInfo {
  cardHolder: string;
  cardNumber: string; // Storing as string for display purposes (last 4 digits ideally in real app)
  expiryDate: string;
  cvv: string;
}

export interface CheckoutData {
  cart: CartItem[];
  delivery: DeliveryInfo | null;
  address: AddressInfo | null;
  payment: PaymentInfo | null;
}

export interface StepProps {
  onNext: () => void;
  onBack?: () => void;
  onUpdateData?: (key: keyof CheckoutData, value: any) => void;
  checkoutData?: CheckoutData;
  onStartOver?: () => void;
}
