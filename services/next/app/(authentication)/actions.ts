"use server";
import { getDataSource } from "@/data-source";
import Otp from "@/entities/Otp";
import User from "@/entities/User";
import { getRabbitChannel } from "@/lib/ampq";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function verifyOtp(formData: FormData) {
  const otp = formData.get("otp") as string;
  const purpose = formData.get("purpose") as string;
  const userId = formData.get("user_id") as string;

  const datasource = await getDataSource();
  const otpRepositry = datasource.getRepository(Otp);

  const item = await otpRepositry.findOneOrFail({
    where: {
      userId,
      purpose,
    },
  });

  if (item.otp !== otp) throw Error();

  if (new Date() > item.expiresAt) throw Error();

  const jwtPayload = {
    userId,
  };

  const token = jwt.sign(jwtPayload, process.env.JWT_SECRET!, {
    expiresIn: "1h",
  });

  const cookieStore = await cookies();
  cookieStore.set("auth_token", token);
}

export async function signUp(formData: FormData) {
  const firstName = formData.get("first_name") as string;
  const lastName = formData.get("last_name") as string;
  const email = formData.get("email") as string;
  const datasource = await getDataSource();
  const userRepositry = datasource.getRepository(User);

  const user = userRepositry.create({
    firstName,
    lastName,
    email,
  });

  await userRepositry.save(user);

  const jwtPayload = {
    userId: user.id,
  };

  const token = jwt.sign(jwtPayload, process.env.JWT_SECRET!, {
    expiresIn: "1h",
  });

  const cookieStore = await cookies();
  cookieStore.set("auth_token", token);

  redirect("/");
}

export async function login(formData: FormData) {
  const email = formData.get("email") as string;

  const datasource = await getDataSource();
  const userRepositry = datasource.getRepository(User);

  const user = await userRepositry.findOneOrFail({
    where: {
      email,
    },
  });

  const channel = await getRabbitChannel();

  const queue = "otp";
  const message = {
    user_id: user.id,
    purpose: "login",
  };
  await channel.assertQueue(queue, { durable: false });
  channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
  redirect(`/otp?user_id=${user.id}&purpose=login`);
}
