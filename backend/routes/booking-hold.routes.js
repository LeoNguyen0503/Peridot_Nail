import express from "express";
import {
    getBookingHold,
    createBookingHold,
    deleteBookingHold
} from "../controllers/booking-hold.controller.js";

const router = express.Router();

router.get("", getBookingHold);

router.post("", createBookingHold);

router.delete("/:id", deleteBookingHold);

router.put("/:id", updateBookingHold);

router.get("/:employeeId/:dateString", getBookingHoldByEmployeeIdAndDate);



export default router;