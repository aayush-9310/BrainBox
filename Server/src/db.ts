import mongoose, { model, Schema } from "mongoose";
import { configDotenv } from "dotenv";
configDotenv();

export async function connectDB(): Promise<void> {
    const uri = process.env.MONGO_URL;
    if (!uri) {
        throw new Error("MONGO_URL environment variable is not set");
    }

    await mongoose.connect(uri);
}


const userSchema = new Schema({
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true }
});

const contentSchema = new Schema({
    link: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    type: { type: String, default: "youtube" },
    tags: [{ type: String }],
    userId: { type: mongoose.Types.ObjectId, ref: 'User', required: true }
});

const linkSchema = new Schema({
    hash: { type: String, required: true, unique: true },
    userId: { type: mongoose.Types.ObjectId, ref: 'User', required: true, unique: true }
});

export const userModel = model('User', userSchema, 'users');
export const contentModel = model('Content', contentSchema, 'contents');
export const LinkModel = model('Links', linkSchema, 'links');