import type { Metadata } from "next";
import { Suspense } from "react";
import AccountCard from "@/components/portal/AccountCard";
import { ConfirmEmailForm } from "@/components/portal/AccountForms";

export const metadata: Metadata = { title: "Confirm Your Email" };

async function TokenForm({ searchParams }: Pick<PageProps<"/portal/confirm-email">, "searchParams">) {
  const { token } = await searchParams;
  return <ConfirmEmailForm token={typeof token === "string" ? token : ""} />;
}

export default function ConfirmEmailPage({ searchParams }: PageProps<"/portal/confirm-email">) {
  return (
    <AccountCard title="Confirm Your Email">
      <Suspense>
        <TokenForm searchParams={searchParams} />
      </Suspense>
    </AccountCard>
  );
}
