import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Avatar = {
  publicId: string;
  url: string;
};

type User = {
  id: string;
  email: string;
  fullName: string;
  uniId: string;
  role: "admin" | "alumni" | "student" | "user";
  avatar?: Avatar;
};

type AuthStatus = "idle" | "loading" | "succeeded" | "failed";

type AuthState = {
  user: User | null;
  status: AuthStatus;
  error: string | null;
  isAuthenticated: boolean;
};

const initialState: AuthState = {
  user: null,
  status: "idle",
  error: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authStart(state) {
      state.status = "loading";
      state.error = null;
    },
    authSuccess(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.status = "succeeded";
      state.isAuthenticated = true;
      state.error = null;
    },
    authFail(state, action: PayloadAction<string>) {
      state.status = "failed";
      state.error = action.payload;
      state.isAuthenticated = false;
    },
    setUser(state, action: PayloadAction<User | null>) {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    updateUser(state, action: PayloadAction<Partial<User>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    
    clearAuth(state) {
      state.user = null;
      state.status = "idle";
      state.error = null;
      state.isAuthenticated = false;
    },
  },
});

export const { authStart, authSuccess, authFail, setUser, updateUser, clearAuth } =
  authSlice.actions;

export default authSlice.reducer;
