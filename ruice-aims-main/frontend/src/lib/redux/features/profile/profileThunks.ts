import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { ProfileFormValues } from "@/schemas/profile";


const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/users`;

// 1. Get Logged-In User's Profile
export const fetchProfile = createAsyncThunk("user/fetchProfile", async (_, thunkAPI) => {
  try {
    const { data } = await axios.get(`${API_URL}/profile`, { withCredentials: true });
    return data.user;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to fetch profile");
  }
});

// 2. Update Profile
export const updateProfileThunk = createAsyncThunk(
  "user/updateProfile",
  async (profileData: ProfileFormValues, thunkAPI) => {
    try {
      const { data } = await axios.put(`${API_URL}/profile/update`, profileData, {
        withCredentials: true,
      });

      
      return data.user;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Profile update failed");
    }
  },
);

// 3. Update Password
export const updatePasswordThunk = createAsyncThunk(
  "user/updatePassword",
  async (
    {
      oldPassword,
      newPassword,
      confirmPassword,
    }: { oldPassword: string; newPassword: string; confirmPassword: string },
    thunkAPI,
  ) => {
    try {
      const { data } = await axios.put(
        `${API_URL}/password/update`,
        { oldPassword, newPassword, confirmPassword },
        { withCredentials: true },
      );
      return data.user;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Password update failed");
    }
  },
);

// 4. Get All Users (Admin Only)
export const fetchAllUsers = createAsyncThunk("user/fetchAll", async (_, thunkAPI) => {
  try {
    const { data } = await axios.get(`${API_URL}`, { withCredentials: true });
    return data.users;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to fetch users");
  }
});

// 5. Get Single User by ID (Admin Only)
export const fetchUserById = createAsyncThunk("user/fetchById", async (id: string, thunkAPI) => {
  try {
    const { data } = await axios.get(`${API_URL}/${id}`, { withCredentials: true });
    return data.user;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to fetch user");
  }
});

// 6. Update Any User (Admin Only)
export const updateUserByAdmin = createAsyncThunk(
  "user/updateByAdmin",
  async (
    { id, updateData }: { id: string; updateData: { name: string; email: string; role: string } },
    thunkAPI,
  ) => {
    try {
      const { data } = await axios.put(`${API_URL}/${id}`, updateData, {
        withCredentials: true,
      });
      return data.user;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to update user");
    }
  },
);

// 7. Delete User (Admin Only)
export const deleteUserByAdmin = createAsyncThunk("user/delete", async (id: string, thunkAPI) => {
  try {
    const { data } = await axios.delete(`${API_URL}/${id}`, { withCredentials: true });
    return { id, message: data.message };
  } catch (err: any) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to delete user");
  }
});

// 8. Get Unapproved Users (Admin Only)
export const fetchUnapprovedUsers = createAsyncThunk(
  "user/fetchUnapproved",
  async (_, thunkAPI) => {
    try {
      const { data } = await axios.get(`${API_URL}/unapproved`, { withCredentials: true });
      return data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to fetch unapproved users",
      );
    }
  },
);
