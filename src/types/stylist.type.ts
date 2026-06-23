interface IStylistGeoLocation {
  type: string;
  coordinates: [number, number];
}

interface IStylistLocation {
  address: string;
  location: IStylistGeoLocation;
}

interface IStylist {
  _id: string;
  businessName: string;
  coverPhoto: string;
  profileImage: string;
  location: IStylistLocation;
  distance: string;
  totalReview: number;
  averageRating: number;
  isOpenShop: boolean;
}

export type { IStylist, IStylistLocation, IStylistGeoLocation };
