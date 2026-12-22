import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand
} from "@aws-sdk/client-s3";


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

const S3Cloud = {
  uploadFile,
  deleteFile
};

export default S3Cloud;