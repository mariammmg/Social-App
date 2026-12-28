import mongoose from "mongoose";
import {
  S3Client,
  DeleteObjectCommand
} from "@aws-sdk/client-s3";

await mongoose.connect(process.env.DATABASE_URL);

console.log("MongoDB Connected Successfully");


const s3Client = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
});

const userSchema = new mongoose.Schema({
  profilePicturePath: String
});

const User = mongoose.model("User", userSchema);

async function deleteFile(key) {
  const command = new DeleteObjectCommand({
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: key
  });

  return await s3Client.send(command);
}

export const handler = async (event) => {
  try {
    console.log("Lambda Started");

    const key = decodeURIComponent(
      event.Records[0].s3.object.key.replace(/\+/g, " ")
    );

    console.log("S3 Key:", key);

    const userId = key.split("/")[1];

    console.log("User ID:", userId);

    const user = await User.findOneAndUpdate(
      { _id: userId },
      {
        $set: {
          profilePicturePath: key
        }
      },
      {
        returnDocument: "before"
      }
    );


    

    if (user.profilePicturePath) {
      

      await deleteFile(user.profilePicturePath);

      
    }

    
  } catch (error) {
    console.error("Lambda Error:", error);
    throw error;
  }
};