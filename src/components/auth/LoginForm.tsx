"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

const schema = z.object({
  email: z.string().email("Valid email required"),
  password: z.string().min(8, "Password must be at least 8 chars"),
});

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data: any) => {
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email: data.email, password: data.password });
    if (error) { toast.error(error.message); setLoading(false); return; }
    toast.success("Welcome back!");
    router.push("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="label">Email</label>
        <input {...register("email")} type="email" className="input" placeholder="you@company.co.za" />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email?.message as string}</p>}
      </div>
      <div>
        <label className="label">Password</label>
        <input {...register("password")} type="password" className="input" />
        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password?.message as string}</p>}
      </div>
      <button type="submit" disabled={loading} className="w-full bg-navy hover:bu»®size={1} text-white font-semibold py-3 rounded-xl transition-all disabled:opacity-60">
        {loading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
