import { createAsyncThunk } from "@reduxjs/toolkit";
import type { IStory } from "@/types/story.types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

// Fetch all approved stories (public)
export const fetchApprovedStories = createAsyncThunk<IStory[], void>(
  "story/fetchApprovedStories",
  async (_, thunkAPI) => {
    try {
      const res = await fetch(`${API_BASE}/stories/approved`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch approved stories");
      const data = await res.json();
      return data.stories as IStory[];
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// Fetch all stories (admin only) — requires auth via cookies
export const fetchAllStories = createAsyncThunk<IStory[], void>(
  "story/fetchAllStories",
  async (_, thunkAPI) => {
    try {
      const res = await fetch(`${API_BASE}/stories`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch all stories");
      const data = await res.json();
      return data.stories as IStory[];
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// Fetch stories created by logged-in user
export const fetchMyStories = createAsyncThunk<IStory[], void>(
  "story/fetchMyStories",
  async (_, thunkAPI) => {
    try {
      const res = await fetch(`${API_BASE}/stories/my`, {
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to fetch your stories");
      const data = await res.json();
      return data.stories as IStory[];
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// Create a new story
export const createStory = createAsyncThunk<IStory, Partial<IStory>>(
  "story/createStory",
  async (storyData, thunkAPI) => {
    try {
      const res = await fetch(`${API_BASE}/stories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(storyData),
      });
      if (!res.ok) throw new Error("Failed to create story");
      const data = await res.json();
      return data.story as IStory;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// Update an existing story by ID
export const updateStory = createAsyncThunk<IStory, { id: string; updateData: Partial<IStory> }>(
  "story/updateStory",
  async ({ id, updateData }, thunkAPI) => {
    try {
      const res = await fetch(`${API_BASE}/stories/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(updateData),
      });
      if (!res.ok) throw new Error("Failed to update story");
      const data = await res.json();
      return data.story as IStory;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// Delete a story by ID
export const deleteStory = createAsyncThunk<string, string>(
  "story/deleteStory",
  async (id, thunkAPI) => {
    try {
      const res = await fetch(`${API_BASE}/stories/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to delete story");
      await res.json();
      return id;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
