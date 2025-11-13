export interface User {
  id: string | null;
  email: string;
  firstName: string | null;
  lastName: string | null;
  phoneNumber: string | null;
  creationTime: string | null;
  photoUrl: string | null;
  mailLang: string;
  isSuperAdmin: boolean | null;
  lastLoginTime: string | null;
  authorities: any | null;
  adminAuthorities: any[];
  featureAllowed: boolean;
}

export interface ProfileState {
  id: string | null;
  superAdmin: boolean;
  companies: any[];
  jwt: string | null;
  expirationDate: string | null;
  user: User;
  mfaEnabled: boolean;
  secretImageUri: string | null;
  lastCompanyId: string | null;
  requiresRecaptchaV2: boolean | null;
  message: string | null;
  active: boolean | null;
  isAppLogin: boolean | null;
}

