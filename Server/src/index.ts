import express from "express";
import { configDotenv } from "dotenv";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { connectDB, contentModel, userModel, LinkModel } from "./db.js";
import { userMiddleware } from "./middleware.js";
import { random } from "./utils.js";

configDotenv();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// Sign up
app.post("/api/v1/signup", async (req, res) => {
    const username = typeof req.body?.username === "string" ? req.body.username.trim() : "";
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body?.password === "string" ? req.body.password : "";

    if (!username || !email || !password) {
        return res.status(400).json({ msg: "Username, email, and password are required" });
    }

    if (username.length < 3 || username.length > 30) {
        return res.status(400).json({ msg: "Username must be between 3 and 30 characters" });
    }

    if (password.length < 6) {
        return res.status(400).json({ msg: "Password must be at least 6 characters" });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        await userModel.create({
            username,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            msg: "you are signed up"
        });
    } catch (error) {
        if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
            return res.status(409).json({ msg: "An account with this email already exists" });
        }
        console.error("Signup failed:", error);
        return res.status(500).json({ msg: "Could not create account" });
    }
});

// Sign in
app.post("/api/v1/signin", async (req, res) => {
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body?.password === "string" ? req.body.password : "";

    if (!email || !password) {
        return res.status(400).json({ msg: "Email and password are required" });
    }

    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
        const passwordMatch = await bcrypt.compare(password, existingUser.password);

        if (!passwordMatch) {
            return res.status(403).json({
                msg: "incorrect credentials"
            });
        }

        const jwt_sec = process.env.JWT_SECRET;
        if (!jwt_sec) {
            return res.status(500).json({ msg: "JWT_SECRET not set" });
        }

        const token = jwt.sign({
            id: existingUser._id
        }, jwt_sec);

        return res.json({
            token,
            email: existingUser.email
        });
    } else {
        res.status(403).json({
            msg: "incorrect credentials"
        });
    }
});

// Add content
app.post("/api/v1/content", userMiddleware, async (req, res) => {
    const link = req.body.link;
    const title = req.body.title;
    const type = req.body.type;

    await contentModel.create({
        link,
        title,
        type,
        userId: req.userId,
        tags: []
    });

    res.json({
        msg: "content added"
    });
});

// Get content
app.get("/api/v1/content", userMiddleware, async (req, res) => {
    const userId = req.userId;
    const content = await contentModel.find({
        userId: userId
    }).sort({ _id: -1 }).populate("userId", "email");

    res.json({
        content
    });
});

// Delete content
app.delete("/api/v1/content{/:contentId}", userMiddleware, async (req, res) => {
    const contentId = req.params.contentId || req.body.contentId;

    await contentModel.deleteOne({
        _id: contentId,
        userId: req.userId
    });

    res.json({
        msg: "Deleted"
    });
});

// Share brain
app.post("/api/v1/brain/share", userMiddleware, async (req, res) => {
    const share = req.body.share;

    if (share) {
        const existingLink = await LinkModel.findOne({
            userId: req.userId
        });

        if (existingLink) {
            return res.json({
                hash: existingLink.hash
            });
        }

        const hash = random(10);
        await LinkModel.create({
            userId: req.userId,
            hash: hash
        });

        return res.json({
            hash: hash
        });
    } else {
        await LinkModel.deleteOne({
            userId: req.userId
        });

        return res.json({
            message: "Removed link"
        });
    }
});

// Get shared brain
app.get("/api/v1/brain/:shareLink", async (req, res) => {
    const hash = req.params.shareLink;

    const link = await LinkModel.findOne({
        hash: hash
    });

    if (!link) {
        return res.status(404).json({
            message: "Share link not found"
        });
    }

    const content = await contentModel.find({
        userId: link.userId
    }).sort({ _id: -1 });

    const user = await userModel.findOne({
        _id: link.userId
    });

    if (!user) {
        return res.status(404).json({
            message: "user not found"
        });
    }

    res.json({
        username: user.username,
        content: content
    });
});

try {
    await connectDB();
    console.log("MongoDB connected !!");
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
} catch (error) {
    console.error("MongoDB connection failed:", error);
}