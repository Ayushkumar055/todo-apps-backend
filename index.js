const express = require("express");
const db = require("./config/prisma");

const app = express();

app.get("/", async (req, res) => {
    const allusercount = await db.user.count();

    return res.send(
     allusercount
     ? `Bhai accha product ahi user total hua: ${allusercount}`
     : `Bekar product. hai kisi ko nhi chahiye band krdo`,
    );
});

app.listen(3000, () => {
    console.log("server is running on port 3000");
});