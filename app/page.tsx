import { redirect } from "next/navigation";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ phone?: string }>;
}) {
  const { phone } = await searchParams;
  redirect(phone ? `/carrinho?phone=${encodeURIComponent(phone)}` : "/carrinho");
}
