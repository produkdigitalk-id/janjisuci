import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import { LoadingState } from "@/components/ui";

export default function RegisterPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <AuthForm mode="register" />
    </Suspense>
  );
}
