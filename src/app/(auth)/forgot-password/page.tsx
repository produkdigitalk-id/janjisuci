import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import { LoadingState } from "@/components/ui";

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <AuthForm mode="forgot" />
    </Suspense>
  );
}
