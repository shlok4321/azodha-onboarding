import { AppState } from '../types';
import {
  LOGIN,
  LOGOUT,
  SET_STEP,
  SAVE_PERSONAL_PROFILE,
  SAVE_SONGS,
  SAVE_PAYMENT_INFO,
  COMPLETE_ONBOARDING,
} from './actions';

const LOCAL_STORAGE_KEY = 'onboarding_state';

function loadState(): AppState | undefined {
  try {
    const serialized = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!serialized) return undefined;
    return JSON.parse(serialized) as AppState;
  } catch {
    return undefined;
  }
}

const defaultState: AppState = {
  isLoggedIn: false,
  currentStep: 1,
  onboardingComplete: false,
  personalProfile: { name: '', age: '', email: '', profilePicture: '' },
  songs: [{ title: '', artist: '' }],
  paymentInfo: { cardNumber: '', expiryDate: '', cvv: '' },
};

const initialState: AppState = loadState() || defaultState;

function saveState(state: AppState) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

const appReducer = (state: AppState = initialState, action: any): AppState => {
  let newState: AppState;

  switch (action.type) {
    case LOGIN:
      newState = { ...state, isLoggedIn: true };
      break;
    case LOGOUT:
      newState = { ...defaultState };
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      return newState;
    case SET_STEP:
      newState = { ...state, currentStep: action.payload };
      break;
    case SAVE_PERSONAL_PROFILE:
      newState = { ...state, personalProfile: action.payload };
      break;
    case SAVE_SONGS:
      newState = { ...state, songs: action.payload };
      break;
    case SAVE_PAYMENT_INFO:
      newState = { ...state, paymentInfo: action.payload };
      break;
    case COMPLETE_ONBOARDING:
      newState = { ...state, onboardingComplete: true, currentStep: 5 };
      break;
    default:
      return state;
  }

  saveState(newState);
  return newState;
};

export default appReducer;
