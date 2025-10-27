import { Router } from "express";
import {
  createEvent,
  deleteEvent,
  getAllEvents,
  getEventById,
  getPastEvents,
  getUpcomingEvents,
  updateEvent,
} from "../controllers/event.controller.js";
import { isAuthenticatedUser, authorizeRoles } from "../middlewares/auth.js";

const router = Router();

router.route("/").post(isAuthenticatedUser, authorizeRoles("admin"), createEvent).get(getAllEvents);

router
  .route("/:id")
  .get(getEventById)
  .put(isAuthenticatedUser, authorizeRoles("admin"), updateEvent)
  .delete(isAuthenticatedUser, authorizeRoles("admin"), deleteEvent);

router.route("/upcoming").get(getUpcomingEvents);
router.route("/past").get(getPastEvents);

export default router;
