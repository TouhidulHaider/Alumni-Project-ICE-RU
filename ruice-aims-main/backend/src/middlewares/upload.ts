import multer from "multer";

const storage = multer.memoryStorage(); // use buffer, not disk
export const upload = multer({ storage });
