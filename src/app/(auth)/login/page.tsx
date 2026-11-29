import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Sign In" };

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-dark to-navy flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-400 rounded-xl flex items-center justify-center font-black text-white text-xl">
              BF
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-lg">BuildFlow Network</div>
              <div className="text-white/40 text-xs tracking-widest uppercase">Construction Exchange</div>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white">Welcome back</h1>
          <p className="text-white/50 mt-2 text-sm">Sign in to your account</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl p-8 shadow-card-lg">
          <LoginForm />
        </div>

        <p className="text-center text-white/40 text-sm mt-6">
          Don&apos;t have an account?{" "}
          <a href="/register" className="text-orange-400 hover:text-orange-300 font-medium">
            Create one free
          </a>
        </p>
      </div>
    </div>
  );
}
