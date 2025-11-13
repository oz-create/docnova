import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ProfileState } from '../../features/profile/profileTypes';

const initialData = {
  id:null,
  superAdmin: false,
  companies: [],
  jwt:null,
  expirationDate:null,
  user: {
    id: null,
    email:null,
    firstName: null,
    lastName: null,
    phoneNumber: null,
    creationTime: null,
    photoUrl: null,
    mailLang: null,
    isSuperAdmin: null,
    lastLoginTime: null,
    authorities: null,
    adminAuthorities: [],
    featureAllowed: false,
  },
  mfaEnabled: false,
  secretImageUri: null,
  lastCompanyId: null,
  requiresRecaptchaV2: null,
  message: null,
  active: null,
  isAppLogin: null
};

const initialState: ProfileState = initialData as unknown as ProfileState;

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfileData: (state, action: PayloadAction<ProfileState>) => {
  Object.assign(state, action.payload);
  localStorage.setItem('jwt',action.payload.jwt as string)
    },
    logout: (state) => {
      Object.assign(state, initialState);
      localStorage.removeItem('jwt');
    },

  },
});

export const { 
    setProfileData,
    logout 
} = profileSlice.actions;

export default profileSlice.reducer;