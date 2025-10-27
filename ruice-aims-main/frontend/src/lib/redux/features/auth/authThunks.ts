import axios from "axios";
import type { AppDispatch } from "../../store";
import { authStart, authSuccess, authFail, clearAuth } from "./authSlice";
import type { LoginFormValues, RegisterFormValues } from "@/schemas/auth";
import type {
  LoginResponseType,
  RegisterResponseType,
  VerifyOtpResponseType,
} from "@/types/response";

// Base API
const API = `${process.env.NEXT_PUBLIC_API_URL}/auth`;

// Login Thunk
export const loginUser =
  (data: LoginFormValues) =>
  async (dispatch: AppDispatch): Promise<LoginResponseType["user"] | null> => {
    try {
      dispatch(authStart());

      const res = await axios.post<LoginResponseType>(`${API}/login`, data, {
        withCredentials: true,
      });

      dispatch(authSuccess(res.data.user));
      return res.data.user;
    } catch (error) {
      let errorMessage = "Login failed. Please try again.";
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      dispatch(authFail(errorMessage));
      return null;
    }
  };

// Register Thunk
export const registerUser =
  (data: RegisterFormValues) =>
  async (dispatch: AppDispatch): Promise<RegisterResponseType | null> => {
    try {
      dispatch(authStart());

      const res = await axios.post<RegisterResponseType>(`${API}/register`, data);

      dispatch(clearAuth());
      return res.data;
    } catch (error) {
      let errorMessage = "Registration failed. Please try again.";
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      dispatch(authFail(errorMessage));
      return null;
    }
  };

// OTP Verification Thunk
export const verifyUserOtp =
  (email: string, otp: string) =>
  async (dispatch: AppDispatch): Promise<VerifyOtpResponseType["user"] | null> => {
    try {
      dispatch(authStart());

      const res = await axios.post<VerifyOtpResponseType>(
        `${API}/verify-otp`,
        { email, otp },
        { withCredentials: true },
      );

      dispatch(authSuccess(res.data.user));
      return res.data.user;
    } catch (error) {
      let errorMessage = "OTP verification failed. Please try again.";
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      dispatch(authFail(errorMessage));
      return null;
    }
  };

// Logout Thunk
export const logoutUser = () => async (dispatch: AppDispatch) => {
  try {
    await axios.post(`${API}/logout`, {}, { withCredentials: true });
    dispatch(clearAuth());
  } catch {
    dispatch(clearAuth());
  }
};

// Authenticated User Check Thunk (e.g. for page reload)
export const checkAuthUser = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(authStart());

    const res = await axios.get(`${API}/me`, { withCredentials: true });

    dispatch(authSuccess(res.data.user));
  } catch (error) {
    dispatch(clearAuth());
  }
};

// Forgot Password Thunk
export const forgotPasswordThunk =
  (email: string) =>
  async (dispatch: AppDispatch): Promise<string | null> => {
    try {
      dispatch(authStart());

      const res = await axios.post(`${API}/password/forgot`, { email });

      dispatch(clearAuth());
      return res.data.message as string;
    } catch (error) {
      let errorMessage = "Failed to send reset link.";
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      dispatch(authFail(errorMessage));
      return null;
    }
  };

// Reset Password Thunk
export const resetPasswordThunk =
  (token: string, newPassword: string) =>
  async (dispatch: AppDispatch): Promise<string | null> => {
    try {
      dispatch(authStart());

      const res = await axios.post(`${API}/password/reset/${token}`, {
        newPassword,
      });

      dispatch(clearAuth());
      return res.data.message as string;
    } catch (error) {
      let errorMessage = "Password reset failed.";
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      dispatch(authFail(errorMessage));
      return null;
    }
  };

// Send Approval Email (Admin only)
export const sendApprovalLinkThunk =
  (uniId: string) =>
  async (dispatch: AppDispatch): Promise<string | null> => {
    try {
      const res = await axios.post(
        `${API}/${uniId}/send-approval-link`,
        {},
        {
          withCredentials: true,
        },
      );

      return res.data.message;
    } catch (error) {
      let errorMessage = "Failed to send approval link.";
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      return errorMessage;
    }
  };

// Accept Approval Token Link
export const acceptApprovalThunk =
  (token: string) =>
  async (dispatch: AppDispatch): Promise<LoginResponseType["user"] | null> => {
    try {
      dispatch(authStart());

      const res = await axios.get(`${API}/approval/accept/${token}`, {
        withCredentials: true,
      });

      dispatch(authSuccess(res.data.user));
      return res.data.user;
    } catch (error) {
      let errorMessage = "Approval failed or token expired.";
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      dispatch(authFail(errorMessage));
      return null;
    }
  };
