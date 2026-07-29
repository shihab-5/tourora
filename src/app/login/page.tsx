import { Suspense } from "react";
import { LoginForm } from "@/components/forms/LoginForm";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">
            <Suspense fallback={
              <div className="py-12 text-center text-zinc-400">
                <Loader2 className="w-6 h-6 animate-spin mx-auto text-emerald-400" />
                <p className="mt-2 text-xs">Loading form...</p>
              </div>
            }>
              <LoginForm />
            </Suspense>
          </div>
        </div>
      </div>

      <div className="bg-muted relative hidden lg:block">
        <img
          src="/banner1.1.jpg"
          alt="Authentication"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.3]"
        />
      </div>
    </div>
  );
}
