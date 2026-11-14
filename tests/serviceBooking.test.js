const test = require("node:test");
const assert = require("node:assert/strict");

const ServiceBooking = require("../models/serviceBooking");

test("ServiceBooking model is exported correctly", () => {
    assert.equal(typeof ServiceBooking, "function");
    assert.ok(ServiceBooking.schema);
});

test("service booking requires customer information", () => {
    const booking = new ServiceBooking({});

    const error = booking.validateSync();

    assert.ok(error);  
    assert.ok(error.errors.customer);  
    assert.ok(error.errors.customerName);  
    assert.ok(error.errors.email);  
    assert.ok(error.errors.phone);  
    assert.ok(error.errors.serviceType);  
    assert.ok(error.errors.problemDescription);  
    assert.ok(error.errors.address);  
    assert.ok(error.errors.preferredDate);  
});

test("new bookings have Pending status by defualt", () => {
    const booking = new ServiceBooking({
        customer: "507f1f77bcf86cd799439011",
        customerName: "Test Customer",
        email: "test@example.com",
        phone: "9876543210",
        serviceType: "RO Repair",
        problemDescription: "Water purifier is not working",
        address: "Test Address",
        preferredDate: new Date("2026-11-01")
    });

    assert.equal(booking.status, "Pending");
});

test("booking status must be valid", () => {
    const booking = new ServiceBooking({
        customer: "507f1f77bcf86cd799439011",
        customerName: "Test Customer",
        email: "test@example.com",
        phone: "9876543210",
        serviceType: "RO Repair",
        problemDescription: "Water purifier is not working",
        address: "Test Address",
        preferredDate: new Date("2026-11-01"),
        status: "Unknown"
    });

    const error = booking.validateSync();

    assert.ok(error, "Invalid booking status should fail validation");
    assert.ok(
        error.errors.status,
        "Validation error should identify the status field"
    );
});