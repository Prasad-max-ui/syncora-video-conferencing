import mongoose, { Schema } from "mongoose";


const meetingSchema  = new Schema(
    {
        user_id :{ type : String },
        meeting_code :{ type : String ,require :true },
        date : {type :Date , default :Date.now , require : true}
    }
)

const Meeting = mongoose.models("Meeting", meetingSchema);


export {Meeting};