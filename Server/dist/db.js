import mongoose from "mongoose";
import { model, Schema } from "mongoose";
import { configDotenv } from "dotenv";
// 
configDotenv();
export async function connectDB() {
    const uri = process.env.MONGO_URL;
    if (!uri) {
        throw new Error("MONGODB_URI environment variable is not set");
    }
    await mongoose.connect(uri);
}
const userSchema = new Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
const contentTypes = ['image', 'video', 'article', 'audio'];
const contentSchema = new Schema({
    link: { type: String, required: true },
    // type : {type : String, enum: contentTypes, required : true},
    title: { type: String, required: true },
    type: { type: String },
    tags: [{ type: mongoose.Types.ObjectId, ref: 'Tag' }],
    userId: { type: mongoose.Types.ObjectId, ref: 'user', required: true }
});
const LinkSchema = new Schema({
    hash: String,
    userId: { type: mongoose.Types.ObjectId, ref: 'User', required: true, unique: true },
});
export const userModel = model('user', userSchema);
export const contentModel = model('content', contentSchema);
export const LinkModel = model("Links", LinkSchema);
//# sourceMappingURL=db.js.map