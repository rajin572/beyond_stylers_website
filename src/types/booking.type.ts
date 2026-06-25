interface ICreateBookingBody {
  stylistId: string;
  serviceIds: string[];
  bookingDate: string; // YYYY-MM-DD
  startTime: string; // e.g. "10:00 AM"
  promoCode?: string;
  userAddressId: string;
  notes?: string;
}

interface IAppliedPromo {
  code: string;
  discountPercentage: number;
}

export type { ICreateBookingBody, IAppliedPromo };
