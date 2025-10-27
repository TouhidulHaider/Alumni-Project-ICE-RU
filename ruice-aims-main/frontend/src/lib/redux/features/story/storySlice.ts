import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { IStory } from "@/types/story.types";
import {
  createStory,
  deleteStory,
  fetchAllStories,
  fetchApprovedStories,
  fetchMyStories,
  updateStory,
} from "./storyThunks";

type StoryState = {
  stories: IStory[];
  loading: boolean;
  error: string | null;
};

const initialState: StoryState = {
  stories: [],
  loading: false,
  error: null,
};

const storySlice = createSlice({
  name: "story",
  initialState,
  reducers: {
    clearStories(state) {
      state.stories = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // fetchApprovedStories
    builder
      .addCase(fetchApprovedStories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApprovedStories.fulfilled, (state, action: PayloadAction<IStory[]>) => {
        state.loading = false;
        state.stories = action.payload;
      })
      .addCase(fetchApprovedStories.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch approved stories";
      });

    // fetchAllStories
    builder
      .addCase(fetchAllStories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllStories.fulfilled, (state, action: PayloadAction<IStory[]>) => {
        state.loading = false;
        state.stories = action.payload;
      })
      .addCase(fetchAllStories.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch all stories";
      });

    // fetchMyStories
    builder
      .addCase(fetchMyStories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyStories.fulfilled, (state, action: PayloadAction<IStory[]>) => {
        state.loading = false;
        state.stories = action.payload;
      })
      .addCase(fetchMyStories.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch your stories";
      });

    // createStory
    builder
      .addCase(createStory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createStory.fulfilled, (state, action: PayloadAction<IStory>) => {
        state.loading = false;
        // Add new story at front (or end, as preferred)
        state.stories.unshift(action.payload);
      })
      .addCase(createStory.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to create story";
      });

    // updateStory
    builder
      .addCase(updateStory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateStory.fulfilled, (state, action: PayloadAction<IStory>) => {
        state.loading = false;
        // Replace updated story in the stories list
        const index = state.stories.findIndex((s) => s._id === action.payload._id);
        if (index !== -1) {
          state.stories[index] = action.payload;
        }
      })
      .addCase(updateStory.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to update story";
      });

    // deleteStory
    builder
      .addCase(deleteStory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteStory.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        // Remove story by id from list
        state.stories = state.stories.filter((s) => s._id !== action.payload);
      })
      .addCase(deleteStory.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to delete story";
      });
  },
});

export const { clearStories } = storySlice.actions;

export default storySlice.reducer;
