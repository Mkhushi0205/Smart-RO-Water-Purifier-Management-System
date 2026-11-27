
const User = require("../models/User");
const Product = require("../models/Product");
const ServiceBooking = require("../models/serviceBooking");

exports.getAdminDashboard = async (req, res) => {
    try {
        const [
            totalCustomers,
            totalTechnicians,
            totalProducts,
            totalBookings,
            pendingServices,
            assignedServices,
            inProgressServices,
            completedServices,
            recentBookings
        ] = await Promise.all([

            User.countDocuments({ role: "customer" }),

            User.countDocuments({ role: "technician" }),

            Product.countDocuments(),

            ServiceBooking.countDocuments(),

            ServiceBooking.countDocuments({
                status: "Pending"
            }),

            ServiceBooking.countDocuments({
                status: "Assigned"
            }),

            ServiceBooking.countDocuments({
                status: "In Progress"
            }),

            ServiceBooking.countDocuments({
                status: "Completed"
            }),

            ServiceBooking.find()
                .populate("customer", "fullName email phone")
                .populate("technician", "fullName")
                .sort({ createdAt: -1 })
                .limit(5)
                .lean()
        ]);

        res.render("admin-dashboard", {

            adminName: req.user.fullName,

            statistics: {
                totalCustomers,
                totalTechnicians,
                totalProducts,
                totalBookings,
                pendingServices,
                assignedServices,
                inProgressServices,
                completedServices
            },

            recentBookings

        });

    } catch (error) {

        console.error("Admin Dashboard Error:", error);

        res.status(500).render("error", {
            title: "Server Error",
            message: "Unable to load Admin Dashboard."
        });

    }
};
