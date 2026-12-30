export interface UserResponseDto {
  fullName: string;
  email: string;
  phoneNumber: string;
  photoUrl: string | null;
  roleName: string;
  joinedAt: string | null;
  currentScore: number | null;
  riskLevel: number;
  licenceNumber: string | null;
}

export interface CreateUserRequest {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  roleId: number;
  licenceNumber: string | null;
}

export interface UserListItem {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string;
  roleName: string;
  isActive: boolean;
  joinedAt: string | null;
  currentScore: number | null;
  riskLevel: number;
  licenceNumber: string | null;
}

export interface UpdateProfileRequest {
  fullName: string;
  phoneNumber: string;
}