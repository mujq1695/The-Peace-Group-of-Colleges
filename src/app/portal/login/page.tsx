import type { Metadata } from "next";
import { Suspense } from "react";
import AccountCard from "@/components/portal/AccountCard";
import { SignInForm } from "@/components/portal/AccountForms";
import FormMessage from "@/components/portal/FormMessage";

export const metadata: Metadata = { title: "Sign In" };

async function ReadyNotice({ searchParams }: Pick<PageProps<"/portal/login">, "searchParams">) {
  return (
    (await searchParams).ready && (
      <FormMessage state={{ notice: "Your password is saved. You can sign in now." }} />
    )
  );
}

export default function LoginPage({ searchParams }: PageProps<"/portal/login">) {
  return (
    <AccountCard title="Staff Sign In">
      <Suspense>
        <ReadyNotice searchParams={searchParams} />
      </Suspense>
      <SignInForm />
    </AccountCard>
  );
}
