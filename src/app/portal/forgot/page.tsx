import type { Metadata } from "next";
import AccountCard from "@/components/portal/AccountCard";
import { ForgotPasswordForm } from "@/components/portal/AccountForms";

export const metadata: Metadata = { title: "Forgotten Password" };

export default function ForgotPasswordPage() {
  return (
    <AccountCard title="Forgotten Password">
      <ForgotPasswordForm />
    </AccountCard>
  );
}
