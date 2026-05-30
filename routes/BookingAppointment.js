
import express from "express";
import { bookAppointment } from "../controllers/BookingAppointment.js";

const router = express.Router();

router.post("/", bookAppointment);

export default router;