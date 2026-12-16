import BookingHold from "../models/booking-hold.model.js";
import mongoose from "mongoose";

export const createBookingHold = async (req, res) => {
    const bookingHold = req.body;

    if (
        !bookingHold.employeeId ||
        !bookingHold.dateString ||
        !bookingHold.time ||
        !bookingHold.sessionToken ||
        !bookingHold.expiresAt
    ) {
        return res.status(400).json({ success: false, message: "Please provide all fields" });
    }   

    const newBookingHold = new BookingHold(bookingHold);

    try {
        await newBookingHold.save();
        res.status(201).json({ success: true, data: newBookingHold });
    } catch (error){
        console.error("Error in Create booking hold", error.message);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }

}

export const getBookingHold = async (req, res) => {
    try {
        const bookingHolds = await BookingHold.find();
        res.status(200).json({ success: true, data: bookingHolds });
    } catch (error) {
        console.error("Error in Get booking hold", error.message);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

export const getBookingHoldByEmployeeIdAndDate = async (req, res) => {
    const { employeeId, dateString } = req.params;
    try {
        const bookingHold = await BookingHold.findOne({ employeeId, dateString });
        if (!bookingHold) {
            return res.status(404).json({ success: false, message: "Booking hold not found" });
        }
        res.status(200).json({ success: true, data: bookingHold });
    } catch (error) {
        console.error("Error in Get booking hold by employeeId and date", error.message);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

export const updateBookingHold = async (req, res) => {
    const { id } = req.params;
    const updates = req.body;

    try {
        const updatedBookingHold = await BookingHold.findByIdAndUpdate(id, updates, { new: true });
        if (!updatedBookingHold) {
            return res.status(404).json({ success: false, message: "Booking hold not found" });
        }
        res.status(200).json({ success: true, data: updatedBookingHold });
    } catch (error) {
        console.error("Error in Update booking hold", error.message);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}


export const deleteBookingHold = async (req, res) => {
    const { id } = req.params;
    try {
        const deleteBookingHold = await BookingHold.findByIdAndDelete(id);
        if (!deleteBookingHold) {
            return res.status(404).json({ success: false, message: "Booking hold not found" });
        }
        res.status(200).json({ success: true, message: "Booking hold deleted successfully" });  
    } catch (error) {
        console.error("Error in Delete booking hold", error.message);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

