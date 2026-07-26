"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"; // Fixed: App Router Hook

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label"; // Fixed path consistency

export function SignupForm() {
  const router = useRouter(); // Fixed: Router Instance

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      // Fixed: Calling signup API endpoint instead of login
 const res = await fetch("/api/signup", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
body: JSON.stringify({ username: name, email, password }),});

// 1. Safely handle non-JSON / HTML error responses
const contentType = res.headers.get("content-type");
let result;

if (contentType && contentType.includes("application/json")) {
  result = await res.json();
} else {
  const text = await res.text();
  console.error("Server HTML Error Response:", text);
  throw new Error(`Server error (${res.status}). Check server terminal logs.`);
}

if (!res.ok) {
  throw new Error(result.error || "Signup failed");
}

      console.log("Signup successful!");
      router.push("/"); // Fixed: App Router navigation
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col gap-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Create an account</h1>
          <p className="text-muted-foreground text-sm">
            Sign up to get started
          </p>
        </div>

        {/* Display feedback error if any */}
        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-500 text-xs p-2 rounded text-center">
            {errorMsg}
          </div>
        )}

        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label>Full Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label>Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label>Password</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </Button>
        </div>

        <div className="text-center text-sm">
          Already have an account?{" "}
          <Link href="/login" className="underline underline-offset-4">
            Login
          </Link>
        </div>
      </div>
    </form>
  );
}