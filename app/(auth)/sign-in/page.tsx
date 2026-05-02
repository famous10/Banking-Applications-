import Link from "next/link";
import SignInForm from "@/components/auth/SignInForm";

export const metadata = {
  title: "Sign In — Horizon Bank",
};

export default function SignInPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Welcome back
        </h1>
        <p className="text-slate-500 text-sm">
          Sign in to your Horizon account to continue.
        </p>
      </div>

      {/* Form */}
      <SignInForm />

      {/* Footer */}
      <p className="text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-blue-700 hover:text-blue-800 transition-colors"
        >
          Create one
        </Link>
      </p>
    </div>
  );
}
