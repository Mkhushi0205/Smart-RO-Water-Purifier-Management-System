const ServiceBooking = require("../models/serviceBooking");
const User = require("../models/User");

// display all service bookings
exports.getAllBookings = async(req, res) => {
    try {
        const { status } = req.query;

        const filter = {};

        if(
            status &&
            [
                "Pending",
                "Confirmed",
                "Assigned",
                "In Progress",
                "Completed",
                "Cancelled"
            ].includes(status)
        ) {
            filter.status = status;
        }

        const bookings = await ServiceBooking.find(filter)
            .populate("customer", "fullName email phone")
            .populate("technician", "fullName email phone")
            .sort({ createdAt: -1 });

        const technicians = await User.find({
            role: "technician"
        })
            .select("fullName email phone")
            .sort({ fullName: 1 });

        res.render("admin-bookings", {
            title: "Manage Bookings",
            bookings,
            technicians,
            selectedStatus: status || ""
        });
    } catch (error) {
        console.error("Admin Booking Error:", error);

        res.status(500).render("error", {
            title: "Server Error",
            message: "Unable to load service bookings."
        });
    }
};

// update booking status
exports.updateBookingStatus = async(req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Confirmed",
            "Assigned",
            "In Progress",
            "Completed",
            "Cancelled"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).send(
                "Invalid booking status."
            );
        }

        const booking = await ServiceBooking.findById(id);

        if (!booking) {
            return res.status(404).send(
                "Booking not found."
            );
        }

        // do not mark a booking as assigned without a technician
        if (status === "Assigned" && !booking.technician) {
            return res.status(400).send(
                "Please assign a technician first."
            );
        }

        booking.status = status;
        await booking.save();
        return res.redirect("/admin/bookings");
    } catch (error) {
        console.error("Update Booking Status Error:", error);

        res.status(500).send(
            "Unable to update booking status."
        );
    }
};

// assign technician to booking
exports.assignTechnician = async(req, res) => {
    try {
        const { id } = req.params;
        const { technicianId } = req.body;

        if (!technicianId) {
            return res.status(400).send(
                "Please select a technician."
            );
        }

        const booking = await ServiceBooking.findById(id);

        if (!booking) {
            return res.status(404).send(
                "Booking not found."
            );
        }

        const technician = await User.findOne({
            _id: technicianId,
            role: "technician"
        });

        if (!technician) {
            return res.status(404).send(
                "Technician not found."
            );
        }

        booking.technician = technician._id;

        if (
            booking.status === "Pending" ||
            booking.status === "Confirmed"
        ) {
            booking.status = "Assigned";
        }

        await booking.save();

        return res.redirect("/admin/bookings");
    } catch (error) {
        console.error("Assigned Technician Error:", error);

        res.status(500).send(
            "Unable to assign technician."
        );
    }
};