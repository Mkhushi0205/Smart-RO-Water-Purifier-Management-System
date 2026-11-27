const ServiceBooking = require("../models/serviceBooking");

const getCustomerDashboard = async (req, res) => {

    try {
        const customerId = req.user._id;

        // All bookings of logged-in customer 
        const bookings = await ServiceBooking.find({
            customer: customerId
        })
            .populate("technician", "fullName phone")
            .sort({ createdAt: -1 });

        // pending service
        const pendingServices = bookings.filter(
            booking => booking.status === "Pending"
        ).length;

        // completed services
        const completedServices = bookings.filter(
            booking => booking.status === "Completed"
        ).length;

        // upcoming services
        const today = new Date();

        const upcomingBookings = bookings
            .filter(booking => {
                return (
                    booking.preferredDate >= today &&
                    booking.status !== "Completed" &&
                    booking.status !== "Cancelled"
                );
            })
            .sort (
                (a, b) => 
                    a.preferredDate - b.preferredDate
            );

        const nextService = upcomingBookings.length > 0
            ? upcomingBookings[0]
            : null;

        // recent service history
        const recentBookings = bookings.slice(0, 5);

        const dashboardData = {
            user: req.user,

            statistics: {
                totalBookings: bookings.length,
                pendingServices,
                completedServices,
                nextService
            },

            recentBookings
        };

        res.render("customer-dashboard", 
            dashboardData 
        );

    } catch (error) {

        console.error("Customer Dashboard Error:", error);

        res.status(500).render("error", {
            title: "Server Error",
            message: "Unable to load Customer Dashboard."
        });
    }
};

module.exports = {
    getCustomerDashboard
};




