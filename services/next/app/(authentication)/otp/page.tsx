import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import { verifyOtp } from "../actions";

export default async function OtpPage(props: PageProps<never>) {
  const params = await props.searchParams;
  const { user_id: userId, purpose } = params;

  if (
    !userId ||
    !purpose ||
    typeof userId !== "string" ||
    typeof purpose !== "string"
  )
    throw notFound();
  if (!["email_verification", "login"].includes(purpose)) throw notFound();
  if (Number.isNaN(+userId)) throw notFound();

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4 text-center">
        {
          {
            email_verification: "Email",
            login: "Login",
          }[purpose]
        }
      </h1>
      <p className="text-sm text-gray-600 mb-6 text-center">
        Please enter the 6-digit code sent to your email address.
      </p>

      <form action={verifyOtp} className="flex flex-col gap-6">
        <input hidden name="purpose" value={purpose} readOnly />
        <input hidden name="user_id" value={userId} readOnly />

        <InputOTP maxLength={6} name="otp" containerClassName="self-center">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>

        <Button type="submit" className="w-full">
          Verify OTP
        </Button>
      </form>

      <p className="text-sm text-gray-500 mt-4 text-center">
        Didn&apost receive the code?{" "}
        <a href="#" className="text-blue-600 hover:underline">
          Resend OTP
        </a>
      </p>
    </div>
  );
}
