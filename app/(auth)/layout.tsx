import SocialAuthForm from "@/components/forms/SocialAuthForm";
import Image from "next/image";
import { ReactNode } from "react";

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-auth-light dark:bg-auth-dark bg-center bg-no-repeat
     px-4 py-10 "
    >
      <section className="light-border">
        <div className="flex items-center justify-center gap-2">
          <div className="space-y-2.5">
            <h1 className="h2-bold text-dark100">Join dev flow</h1>
            <p>To get your question answered</p>
          </div>
          <Image
            src="images/site-logo.svg"
            alt="Dev flow logo"
            width={50}
            height={50}
            className="object-contain"
          />
        </div>
        {children}
        <SocialAuthForm />
      </section>
    </main>
  );
};

export default AuthLayout;
