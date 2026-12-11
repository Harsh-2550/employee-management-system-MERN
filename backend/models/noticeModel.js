import mongoose from "mongoose";

const noticeModel = new mongoose.Schema(
    {
        admin: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        expiryDate: {
            type: Date,
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        priority: {
            type: String,
            enum: ["High", "Low", "Medium"],
            required: true
        },
},
    {
        timestamps: true
    }
);

const notice = mongoose.model("Notice", noticeModel);

export default notice;
