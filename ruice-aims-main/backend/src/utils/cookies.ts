import { Response } from "express";

// import { ENV } from "../config/env.js";

export const setCookie = (res: Response, name: string, value: string): void => {
  res.cookie(name, value, {
    httpOnly: true,
    // secure: ENV.NODE_ENV === "production",
    // sameSite: ENV.NODE_ENV === "production" ? "strict" : "lax",
    secure: true,
    sameSite: "none",
    maxAge: 2 * 24 * 60 * 60 * 1000,
  });
};

export const clearCookie = (res: Response, name: string): void => {
  res.clearCookie(name, {
    httpOnly: true,
    // secure: ENV.NODE_ENV === "production",
    // sameSite: ENV.NODE_ENV === "production" ? "strict" : "lax",
    secure: true,
    sameSite: "none",
    maxAge: 0, // Set maxAge to 0 to delete the cookie immediately
  });
};
