export type LoginResponseType = {
  success: boolean;
  message: string;
  user: {
    id: string;
    fullName: string;
    uniId: string;
    email: string;
    role: "student" | "alumni" | "admin";
    profilePicture?: string;
  };
};

export type LogoutResponseType = {
  success: boolean;
  message: string;
};

export type RegisterResponseType = {
  success: boolean;
  message: string;
  isApprovalNeeded?: boolean;
};

export type VerifyOtpResponseType = {
  success: boolean;
  message: string;
  user: {
    id: string;
    fullName: string;
    uniId: string;
    email: string;
    role: "student" | "alumni" | "admin";
  };
};

export type VerifyTokenResponseType = {
  success: boolean;
  message: string;
  user: {
    id: string;
    fullName: string;
    uniId: string;
    email: string;
    role: "student" | "alumni" | "admin";
  };
};


