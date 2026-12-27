export interface LoginUser {
  fullName: string;
  email: string;
  phoneNumber: string;
  photoUrl: string;
  roleName: string;
  joinedAt: string;
  currentScore: number;
  riskLevel: number;
  licenceNumber: string;
}

export interface LoginResponse {
  token: string;
  user: LoginUser;
  mustChangePassword: boolean;
}
