import Link from "next/link";
import SignUpForm from "@/components/auth/SignUpForm";

export const metadata = {
  title: "Create Account — Horizon Bank",
};

export default function SignUpPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Open your account
        </h1>
        <p className="text-slate-500 text-sm">
          Join thousands of people managing their finances with Horizon.
        </p>
      </div>

      {/* Form */}
      <SignUpForm />

      {/* Footer */}
      <p className="text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-blue-700 hover:text-blue-800 transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
