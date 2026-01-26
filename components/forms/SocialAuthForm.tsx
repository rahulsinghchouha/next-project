"use client";
import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import { toast } from "sonner";
import { signIn } from "next-auth/react";
// import { signIn } from "@/auth";
import ROUTES from "@/constants/route";

const SocialAuthForm = () => {
  const buttonClass =
    "background-dark400_light900 rounded-2  min-h-12 flex-1  px-4";

  const handleSignIn = async (provider: "github" | "google") => {
    try {
      // throw "Not Implemented";
      console.log("handle sign in called");
      await signIn(provider,{
        callbackUrl:ROUTES.HOME,
        // redirect:false
      })
    } catch (error) {
      console.log("Error", error);
      toast.error("Sign In failed");
    }
  };

  return (
    <div className="mt-10 flex flex-wrap gap-2.5 ">
      <Button className={buttonClass} onClick={() => handleSignIn("github")}>
        <Image
          src="/icons/github.svg"
          alt="Github Logo"
          width={20}
          height={20}
          className="inverted-colors mr-2.5 object-contain"
        />
        <span>Login with Github</span>
      </Button>
{/* <form action={
  async()=>{
    "use server"
    await signIn("github");
  }
}>

</form> */}

      <Button className={buttonClass} onClick={() => handleSignIn("google")}>
        <Image
          src="/icons/google.svg"
          alt="Google Logo"
          width={20}
          height={20}
          className="mr-2.5 object-contain"
        />
        <span>Login with Google</span>
      </Button>
    </div>
  );
};

export default SocialAuthForm;
