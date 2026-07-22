const mongoose = require("mongoose")
const dns = require('dns')

// Override local DNS to fix SRV lookup failures on some ISPs
dns.setServers(['8.8.8.8', '8.8.4.4'])

async function connectToDB() {

    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000,
            family: 4
        })

        console.log("Connected to Database")
    }
    catch (err) {
        console.error("Failed to connect to MongoDB:", err.message)
        console.error("Make sure MongoDB is running on the configured MONGO_URI")
        throw err
    }
}

module.exports = connectToDB