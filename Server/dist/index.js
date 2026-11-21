import express from "express";
import { configDotenv } from "dotenv";
const app = express();
import { connectDB, contentModel, userModel, LinkModel } from './db.js';
import jwt from "jsonwebtoken";
import { userMiddleware } from "./middleware.js";
configDotenv();
// imported JWT_SECRET coz we are already imported middleware and if i export jwt secret and 
// middleware imports it then it will create a circular dependency which is bad , so we store 
// that to a new config file
import { random } from "./utils.js";
import cors from "cors";
app.use(express.json());
app.use(cors());
app.post("/api/v1/signup", async (req, res) => {
    //zod validation and hashed password
    const username = req.body.username;
    const password = req.body.password;
    try {
        await userModel.create({
            username: username,
            password: password
        });
        res.json({
            msg: "you are signed up"
        });
    }
    catch (e) {
        res.status(411).json({
            msg: "take another username"
        });
    }
});
app.post("/api/v1/signin", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const existingUser = await userModel.findOne({
        username: username,
        password: password
    });
    if (existingUser) {
        const jwt_sec = process.env.JWT_SECRET;
        if (!jwt_sec) {
            throw new Error("JWT environment variable is not set !!");
        }
        const token = jwt.sign({
            id: existingUser._id //this existing user is in mongodb and having it's own ._id which is unique
            // that will get encoded into one single attribute 
        }, jwt_sec);
        res.json({
            token: token
        });
    }
    else {
        res.status(403).json({
            msg: "incorrect credentials"
        });
    }
});
app.post("/api/v1/content", userMiddleware, async (req, res) => {
    const link = req.body.link;
    const title = req.body.title;
    const type = req.body.type;
    await contentModel.create({
        link,
        title,
        type,
        //@ts-ignore      coz i know what i am doing
        userId: req.userId,
        tags: []
    });
    return res.json({
        msg: "content added"
    });
});
app.get("/api/v1/content", userMiddleware, async (req, res) => {
    //@ts-ignore
    const userId = req.userId;
    const content = await contentModel.find({
        userId: userId
    }).populate("userId", "username"); // if i want to show that who added this content and
    // making sure to show only the username 
    res.json({
        content
    });
});
// unexpected 👇 this delete endpoint
app.delete("/api/v1/content", async (req, res) => {
    const contentId = req.body.contentId;
    await contentModel.deleteMany({
        contentId,
        //@ts-ignore
        userId: req.userId
    });
    res.json({
        msg: "Deleted"
    });
});
app.post("/api/v1/brain/share", userMiddleware, async (req, res) => {
    const share = req.body.share;
    if (share) {
        // checking if hash already exist or not if exist then return the same else create a new one
        const existingLink = await LinkModel.findOne({
            //@ts-ignore
            userId: req.userId
        });
        if (existingLink) {
            res.json({
                hash: existingLink.hash
            });
            return;
        }
        // here it will create a fresh new hash or link
        const hash = random(10);
        await LinkModel.create({
            //@ts-ignore
            userId: req.userId,
            hash: hash
        });
        res.json({
            message: "/share/" + hash
        });
    }
    else {
        await LinkModel.deleteOne({
            //@ts-ignore
            userId: req.userId
        });
        res.json({
            message: "Removed link"
        });
    }
    res.json({
        message: "updated sharable link"
    });
});
app.get("/api/v1/brain/:shareLink", async (req, res) => {
    const hash = req.params.shareLink;
    const link = await LinkModel.findOne({
        hash: hash
    });
    // ye !link and !user alag se specify or early return isliye krna pd rha h 
    // coz TS always assume what if they are null but actally that's not an issue 
    // so we just do that 
    if (!link) {
        res.status(411).json({
            message: "Sorry incorrect input"
        });
        return; //called early returning cuz the link probably can be null
    }
    //userId
    const content = await contentModel.find({
        //@ts-ignore
        userId: link.userId
    });
    const user = await userModel.findOne({
        _id: link.userId
    });
    if (!user) {
        res.status(411).json({
            message: "user not found, error should ideally not happen"
        });
        return;
    }
    res.json({
        username: user.username,
        content: content
    });
});
try {
    await connectDB();
    console.log("MongoDB connected !!");
    app.listen(3000);
}
catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
}
//# sourceMappingURL=index.js.map