
export type IStory = {
  _id: string;
  name: string;
  batchNo?: number | null;
  avatar?: {
    url: string;
  } | null;
  designation?: string;
  story: string;
  user: string; // user id reference
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  updatedAt: string;
};
