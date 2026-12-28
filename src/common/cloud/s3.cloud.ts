import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand
} from "@aws-sdk/client-s3";
import { Express } from "express";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";


const client = new S3Client({
  region: process.env.AWS_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!
  }
});

async function uploadFile(
  file: Express.Multer.File,
  folderName: string
) {
  const command = new PutObjectCommand({
    Body: file.buffer,
    Bucket: process.env.AWS_BUCKET_NAME!,
    ContentType: file.mimetype,
    Key: `${folderName}/${file.originalname}`
  });

  await client.send(command);

  return command.input.Key!;
}

async function deleteFile(key: string) {
  const command = new DeleteObjectCommand({
    Bucket: process.env.AWS_BUCKET_NAME!,
    Key: key
  });

  return await client.send(command);
}


export async function generatePresignedUrl(
  file: Partial<Express.Multer.File>,
  folderName: string
) {
  const command = new PutObjectCommand({
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: `${folderName}/${file.originalname}`,
    ContentType: file.mimetype
  });

  return await getSignedUrl(client, command, {
    expiresIn: 60
  });
}

const S3Cloud = {
  uploadFile,
  deleteFile,
  generatePresignedUrl
};

export default S3Cloud;


