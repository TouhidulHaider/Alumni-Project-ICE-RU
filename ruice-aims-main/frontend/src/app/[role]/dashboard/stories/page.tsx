"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/lib/redux/store";
import {
  fetchApprovedStories,
  fetchAllStories,
  fetchMyStories,
  createStory,
} from "@/lib/redux/features/story/storyThunks";
import AlumniStoryCard from "@/components/dashboard/stories/AlumniStoryCard";
import type { IStory } from "@/types/story.types";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const StoriesPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { stories, loading, error } = useSelector((state: RootState) => state.story);
  const role = useSelector((state: RootState) => state.auth.user?.role);

  // Modal state
  const [isOpen, setIsOpen] = useState(false);

  // Form state for new story
  const [storyText, setStoryText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (role === "admin") {
      dispatch(fetchAllStories());
    } else if (role === "alumni") {
      dispatch(fetchMyStories());
    } else {
      dispatch(fetchApprovedStories());
    }
  }, [dispatch, role]);

  const handleCreateStory = async () => {
    if (!storyText.trim()) {
      setSubmitError("Story content cannot be empty.");
      return;
    }

    setSubmitError(null);
    setSubmitting(true);
    try {
      await dispatch(createStory({ story: storyText.trim() })).unwrap();
      setStoryText("");
      setIsOpen(false);
      // Refresh stories after creating
      if (role === "admin") {
        dispatch(fetchAllStories());
      } else if (role === "alumni") {
        dispatch(fetchMyStories());
      } else {
        dispatch(fetchApprovedStories());
      }
    } catch (err: any) {
      setSubmitError(err || "Failed to create story.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h2 className="text-4xl font-bold text-[#13263C]">Alumni Stories</h2>
          <p className="text-gray-600 mt-2">Inspirational stories shared by our proud alumni.</p>
        </div>

        {role === "alumni" && (
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button variant="blue">Create Story</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Create New Story</DialogTitle>
              </DialogHeader>

              <textarea
                rows={6}
                className="w-full rounded-md border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Write your inspiring alumni story here..."
                value={storyText}
                onChange={(e) => setStoryText(e.target.value)}
                disabled={submitting}
              />

              {submitError && <p className="mt-2 text-sm text-red-500">{submitError}</p>}

              <div className="mt-4 flex justify-end space-x-2">
                <DialogClose asChild>
                  <Button variant="outline" disabled={submitting}>
                    Cancel
                  </Button>
                </DialogClose>
                <Button onClick={handleCreateStory} disabled={submitting}>
                  {submitting ? "Submitting..." : "Submit"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {loading ? (
        <p className="text-center text-gray-600">Loading stories...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : stories.length === 0 ? (
        <p className="text-center text-gray-500">No stories have been shared yet.</p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((story: IStory) => (
            <AlumniStoryCard key={story._id} data={story} />
          ))}
        </div>
      )}
    </section>
  );
};

export default StoriesPage;
