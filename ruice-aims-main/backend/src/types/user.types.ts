export enum UserRoleEnum {
  Admin = "admin",
  User = "user",
  Alumni = "alumni",
  Student = "student",
  Faculty = "faculty",
  Staff = "staff",
}

export interface IExperience {
  companyName: string;
  designation: string;
  startDate: Date;
  endDate?: Date;
  description?: string;
  isCurrent?: boolean;
}

export interface ISocialLinks {
  linkedin?: string;
  github?: string;
  twitter?: string;
  facebook?: string;
  whatsapp?: string;
  portfolio?: string;
}

export interface IUser {
  _id: string;
  fullName: string;
  uniId: string;
  email: string;
  password: string;
  role: UserRoleEnum;
  isApproved: boolean;
  isApprovalNeeded: boolean | undefined;
  avatar?: string;
  bio?: string;
  graduationYear?: number;
  batchNo?: string;
  session?: string;
  phoneNo?: string;
  experiences?: IExperience[];
  socialLinks?: ISocialLinks;
  resetPasswordToken?: string;
  resetPasswordTokenExpires?: Date;
  otp?: string;
  otpExpires?: Date;
  lastLogin?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IUserMethods {
  comparePassword(candidatePassword: string): Promise<boolean>;
  getAuthToken(): string;
  getResetPasswordToken(): string;
  getOTP(): string;
}
