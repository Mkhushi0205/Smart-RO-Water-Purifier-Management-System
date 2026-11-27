const ServiceBooking = require("../models/serviceBooking")

exports.getTechnicianDashboard = async (req, res) => {
    try {
        const technicianId = req.user._id;

        // today's date range
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        // common technician filter
        const technicianFilter = {
            technician: technicianId
        };

        // fetch dashboard data
        const [
            assignedJobs,
            completedToday,
            pendingJobs,
            todayJobs
        ] = await Promise.all([
            ServiceBooking.countDocuments({
                technician: technicianId,
                status: {
                   $in: ["Assigned", "In Progress"]
                }  
            }),

            ServiceBooking.countDocuments({
                technician: technicianId,
                status: "Completed",
                updatedAt: {
                    $gte: startOfDay,
                    $lte: endOfDay
                } 
            }),

            ServiceBooking.countDocuments({
                technician: technicianId,
                status: "Pending"
            }),
                    
            ServiceBooking.find({
                technician: technicianId,
                preferredDate: {
                    $gte: startOfDay,
                    $lte: endOfDay
                }
            })

            .populate("customer", "fullName email phone")
            .sort({ preferredDate: 1 })
        ]);

        res.render("technician-dashboard", {
            title: "Technician Dashboard",
            user: req.user,
            statistics: {
                assignedJobs,
                completedToday,
                pendingJobs
            },

            todayJobs
        });

    } catch (error) {
        console.error("Technician Dashboard Error: ", error);
        
        res.status(500).render("error", {
            title: "Server Error",
            message: "Unable to load Technician Dashboard."
        });
    }
};

