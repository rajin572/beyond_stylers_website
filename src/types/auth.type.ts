interface ISignInUser {
  userId: string;
  role: string;
  fullName: string;
  profileImage: string | null;
  coverPhoto: string | null;
  email: string;
  phone: string;
  googleId: string | null;
  isVerifiedByAdmin: boolean;
  isProfileCompleted: boolean;
  iat: number;
  exp: number;
}

export type { ISignInUser };
