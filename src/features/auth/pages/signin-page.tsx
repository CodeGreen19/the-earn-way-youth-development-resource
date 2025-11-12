import React from "react";
import SigninForm from "../components/signin-form";

export default function SigninPage() {
  return (
    <div className="p-4 max-w-xl m-auto">
      <h2 className="text-xl font-bold mb-5">Sign in</h2>
      <SigninForm />
    </div>
  );
}
