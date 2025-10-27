"use client";

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/lib/redux/store";
import { fetchApprovedStories } from "@/lib/redux/features/story/storyThunks";
import AlumniStoryCard from "@/components/cards/AlumniStoryCard";
import RoleGuard from "@/lib/hoc/roleGuard";

const StoriesPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { stories, loading, error } = useSelector((state: RootState) => state.story);

  useEffect(() => {
    dispatch(fetchApprovedStories());
  }, [dispatch]);

  return (
    <main className="pt-40 max-w-6xl mx-auto px-4">
      <h1 className="text-4xl font-bold text-center text-[#13263C] mb-12">Alumni Stories</h1>

      {loading ? (
        <p className="text-center text-gray-600 text-lg">Loading stories...</p>
      ) : error ? (
        <p className="text-center text-red-500 text-lg">{error}</p>
      ) : stories.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No stories have been approved yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story) => (
            <AlumniStoryCard
              key={story._id}
              image={story.user.avatar?.url}
              name={story.user.fullName}
              designation={story.user.designation}
              batch={story.user.batchNo}
              story={story.story}
              storyId={story._id}
              isApproved={true}
            />
          ))}
        </div>
      )}
    </main>
  );
};

export default StoriesPage;

// const ProtectedStoriesPage = (): React.ReactNode => {
//   return (
//     <RoleGuard allowedRoles={["admin", "alumni", "student"]}>
//       <StoriesPage />
//     </RoleGuard>
//   );
// };

// export default ProtectedStoriesPage;
