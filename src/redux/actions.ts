import { PersonalProfile, Song, PaymentInfo } from '../types';

export const LOGIN = 'LOGIN';
export const LOGOUT = 'LOGOUT';
export const SET_STEP = 'SET_STEP';
export const SAVE_PERSONAL_PROFILE = 'SAVE_PERSONAL_PROFILE';
export const SAVE_SONGS = 'SAVE_SONGS';
export const SAVE_PAYMENT_INFO = 'SAVE_PAYMENT_INFO';
export const COMPLETE_ONBOARDING = 'COMPLETE_ONBOARDING';

export const login = () => ({ type: LOGIN });
export const logout = () => ({ type: LOGOUT });
export const setStep = (step: number) => ({ type: SET_STEP, payload: step });
export const savePersonalProfile = (profile: PersonalProfile) => ({
  type: SAVE_PERSONAL_PROFILE,
  payload: profile,
});
export const saveSongs = (songs: Song[]) => ({
  type: SAVE_SONGS,
  payload: songs,
});
export const savePaymentInfo = (info: PaymentInfo) => ({
  type: SAVE_PAYMENT_INFO,
  payload: info,
});
export const completeOnboarding = () => ({ type: COMPLETE_ONBOARDING });
