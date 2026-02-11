import { DetailPageClient } from "./DetailPageClient";

type DetailPageProps = {
  params: Promise<{ itemId: string }>;
};

export default async function DetailPage({ params }: DetailPageProps) {
  const { itemId } = await params;
  const parsedId = Number(itemId);

  if (!Number.isFinite(parsedId)) {
    return <DetailPageClient itemId={null} />;
  }

  return <DetailPageClient itemId={parsedId} />;
}

