import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import s3Client from "./s3-client";

export const getSigned = async (key) => {
  const command = new GetObjectCommand({
    Bucket: "product-images",
    Key: key,
  });
  return await getSignedUrl(s3Client, command, { expiresIn: 3600 });
};
