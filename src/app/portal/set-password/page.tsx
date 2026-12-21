import type { Metadata } from "next";
import { Suspense } from "react";
import AccountCard from "@/components/portal/AccountCard";
import { SetPasswordForm } from "@/components/portal/AccountForms";

export const metadata: Metadata = { title: "Choose a Password" };

async function TokenForm({ searchParams }: Pick<PageProps<"/portal/set-password">, "searchParams">) {
  const { token } = await searchParams;
  return <SetPasswordForm token={typeof token === "string" ? token : ""} />;
}

export default function SetPasswordPage({ searchParams }: PageProps<"/portal/set-password">) {
  return (
    <AccountCard title="Choose a Password">
      <Suspense>
        <TokenForm searchParams={searchParams} />
      </Suspense>
    </AccountCard>
  );
}
