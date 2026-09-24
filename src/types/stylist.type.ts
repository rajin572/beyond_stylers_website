interface IStylistGeoLocation {
  type: string;
  coordinates: [number, number]; // [longitude, latitude]
}

interface IStylistLocation {
  address: string;
  location: IStylistGeoLocation;
}

interface IStylistPromo {
  _id: string;
  code: string;
  discountPercentage: number;
  validStartDate: string;
  validEndDate: string;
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
  promoData?: IStylistPromo | null;
}

// ── Services ──────────────────────────────────────────────────────────────────

interface IServiceCategory {
  _id: string;
  categoryName: string;
  categoryImage: string;
  createdAt: string;
  updatedAt: string;
}

interface IService {
  _id: string;
  stylistId: string;
  serviceName: string;
  price: number;
  duration: string;
  description: string;
  categoryId: IServiceCategory;
  createdAt: string;
  updatedAt: string;
}

// ── Portfolio ─────────────────────────────────────────────────────────────────

interface IPortfolioCategory {
  _id?: string;
  categoryName: string;
  categoryImage: string;
}

// Shape returned by GET /categories listing
interface ICategory {
  _id: string;
  categoryName: string;
  categoryImage: string;
  createdAt: string;
  updatedAt: string;
}

// Shape returned by GET /profile/get-portfolio-list-by-category/:id
interface IPortfolioCategoryItem {
  _id: string;
  userId: {
    _id: string;
    fullName: string;
    profileImage: string;
    businessDetailsId: {
      _id: string,
      businessName: string,
    }
  };
  categoryId: IPortfolioCategory;
  image: string;
  isVerifiedByAdmin: boolean;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  createdAt: string;
  updatedAt: string;
}

interface IPortfolioImage {
  _id: string;
  userId: string;
  categoryId: string | IPortfolioCategory;
  image: string;
  isVerifiedByAdmin: boolean;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  createdAt: string;
  updatedAt: string;
}

// ── Business Info ─────────────────────────────────────────────────────────────

interface IBusinessDetails {
  _id: string;
  userId: {
    profileImage: string;
  };
  businessName: string;
  businessAddress: {
    address: string;
    location: IStylistGeoLocation;
  };
  businessDescription: string;
  workType: string;
  treatments: string[];
  needFullPayment: boolean;
  facebookLink?: string;
  instagramLink?: string;
  tiktokLink?: string;
  createdAt: string;
  updatedAt: string;
}

// Already-booked slots for a stylist — returned alongside businessDetails/availability
// by GET /profile/get-business-details-with-availability/:stylistId, used to block
// out times a new booking would otherwise be able to double-book.
interface IActiveBooking {
  _id: string;
  bookingDate: string; // ISO midnight-UTC, e.g. "2026-09-14T00:00:00.000Z"
  startTime: string; // "h:mm A", e.g. "1:00 PM"
  needTimeForServiceInMinutes?: number;
}

interface IScheduleBreak {
  startTime: string;
  endTime: string;
}

interface IScheduleDay {
  day: string;
  isActive: boolean;
  startTime: string;
  endTime: string;
  breaks: IScheduleBreak[];
}

interface ITimeOff {
  _id: string;
  name: string;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}

interface IStylistAvailability {
  _id: string;
  userId: string;
  schedule: IScheduleDay[];
  timeOff: ITimeOff[];
  createdAt: string;
  updatedAt: string;
}

// ── Reviews ───────────────────────────────────────────────────────────────────

interface IRatingOverview {
  "1": number;
  "2": number;
  "3": number;
  "4": number;
  "5": number;
  totalReviews: number;
  averageRating: number;
}

interface IReviewUser {
  _id: string;
  fullName: string;
  profileImage: string;
}

interface IReviewService {
  _id: string;
  serviceName: string;
}

interface IReview {
  _id: string;
  bookingId: string;
  userId: IReviewUser;
  stylistId: string;
  serviceIds: IReviewService[];
  rating: number;
  comment: string;
  reply: string;
  createdAt: string;
  updatedAt: string;
}

// ── Home page ─────────────────────────────────────────────────────────────────

interface ITopRatedStylist {
  _id: string;
  averageRating: number;
  totalReviews: number;
  profileImage: string;
  coverPhoto: string;
  businessName: string;
}

interface ITopLikedPortfolioItem {
  _id: string;
  image: string;
}

export type {
  IStylist,
  IStylistLocation,
  IStylistGeoLocation,
  IStylistPromo,
  IService,
  IServiceCategory,
  IPortfolioCategory,
  ICategory,
  IPortfolioImage,
  IPortfolioCategoryItem,
  ITopRatedStylist,
  ITopLikedPortfolioItem,
  IBusinessDetails,
  IActiveBooking,
  IScheduleBreak,
  IScheduleDay,
  ITimeOff,
  IStylistAvailability,
  IRatingOverview,
  IReviewUser,
  IReviewService,
  IReview,
};
