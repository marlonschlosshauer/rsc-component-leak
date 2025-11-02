import { Blocks } from "@/components/Blocks";
import { getBlocks } from "@/lib/page";
import { notFound } from "next/navigation";

export default async function SlugPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;

  const blocks = getBlocks(slug);

  if (!blocks) {
    notFound();
  }

  return (
    <>
      <h1>{slug}</h1>
      <Blocks blocks={blocks} />
    </>
  );
}
