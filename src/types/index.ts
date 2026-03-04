export interface PersonalProfile {
  name: string;
  age: string;
  email: string;
  profilePicture: string;
}

export interface Song {
  title: string;
  artist: string;
}

export interface PaymentInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

export interface AppState {
  isLoggedIn: boolean;
  currentStep: number; // 0=login, 1=profile, 2=songs, 3=payment, 4=success, 5=home
  onboardingComplete: boolean;
  personalProfile: PersonalProfile;
  songs: Song[];
  paymentInfo: PaymentInfo;
}
