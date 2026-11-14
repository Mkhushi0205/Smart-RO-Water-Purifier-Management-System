const test = require("node:test");
const assert = require("node:assert/strict");

const {
    requireAuth,
    requireRole
} = require("../middleware/role");

function createResponse() {
    return {
        redirectedTo: null,
        statusCode: 200,
        renderedView: null,

        redirect(path) {
            this.redirectedTo = path;
            return this;
        },

        status(code) {
            this.statusCode = code;
            return this;
        },

        render(view, data) {
            this.renderedView = { view, data };
            return this;
        }
    };
}

test("unauthenticated users are redirected to login", () => {
    const req = {};
    const res = createResponse();
    let nextCalled = false;

    requireAuth(req, res, () => {
        nextCalled = true;
    });

    assert.equal(res.redirectedTo, "/login");
    assert.equal(nextCalled, false);
});

test("authenticated users can pass authentication", () => {
    const req = { user: { role: "customer" } };
    const res = createResponse();
    let nextCalled = false;

    requireAuth(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, true);
});

test("users with the correct role are allowed", () => {
    const req = { user: { role: "admin" } };
    const res = createResponse();
    let nextCalled = false;

    requireRole("admin")(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, true);
});

test("users with the wrong role are denied access", () => {
    const req = { user: { role: "customer" } };
    const res = createResponse();
    let nextCalled = false;

    requireRole("admin")(req, res, () => {
        nextCalled = true;
    });

    assert.equal(res.statusCode, 403);
    assert.equal(res.renderedView.view, "error");
    assert.equal(nextCalled, false);
});