import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { SignupForm } from "@/components/signup-form";

export default async function SignupPage() {
  const session = await getServerSession(authOptions);
  if (session?.user) {
    redirect("/");
  }

  return (
    <main className="mx-auto w-full max-w-md px-4 py-16">
      <h1 className="mb-2 text-3xl font-bold text-slate-900">Create account</h1>
      <p className="mb-8 text-slate-600">Join local surfers posting daily spot conditions around Oahu.</p>
      <SignupForm />
    </main>
  );
}
