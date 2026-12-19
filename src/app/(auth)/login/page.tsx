import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import { LoadingState } from "@/components/ui";

export default function LoginPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <AuthForm mode="login" />
    </Suspense>
  );
}
