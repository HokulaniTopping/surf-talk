import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { LoginForm } from "@/components/login-form";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session?.user) {
    redirect("/");
  }

  return (
    <main className="mx-auto w-full max-w-md px-4 py-16">
      <h1 className="mb-2 text-3xl font-bold text-slate-900">Log in</h1>
      <p className="mb-8 text-slate-600">Check today&apos;s Oahu surf reports and share your own.</p>
      <LoginForm />
    </main>
  );
}
