function isInvalidEmail(userObj) {
    return !userObj.email.includes("@")
}

function isEmptyPayload(userObj) {
    return Object.keys(userObj).length === 0
}

// Export modules. An alternative sytax which elimiates lines 10-13 
// is rewriting line 1 as: exports.isInvalidEmail = (userObj) => {
module.exports = {
    isInvalidEmail,
    isEmptyPayload
}