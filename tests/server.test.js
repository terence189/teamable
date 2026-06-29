const { app, server } = require('../server')
const request = require('supertest')

test("test request with valid payload", async function() {
    const testPayload = {
        name: "test name",
        email: "test.email@example.com",
        interests: "testing"
    }
    // make a request and save the response
    const response = await request(app)
        .post('/update-profile')
        .send(testPayload)
    console.log(response.body)
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty("info")
    expect(response.body.info).toBe("User profile data updated successfully.")

    server.close()
})

test("test request with invalid payload", async function() {
    const testPayload = {}
    // make a request and save the response
    const response = await request(app)
        .post('/update-profile')
        .send(testPayload)
    console.log(response.body)
    expect(response.body).toHaveProperty("error")
    expect(response.body.error).toBe("Invalid payload. Couldn't update user profile data.")
})