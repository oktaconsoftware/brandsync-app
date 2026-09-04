import { notFound } from "next/navigation";
import { loadPublicWebsiteData } from "@/app/api/websitecard/public/route";
import PublicWebsiteClient from "./PublicWebsiteClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await loadPublicWebsiteData(slug);
  if (!data) {
    return { title: "Website Not Available" };
  }
  const bizName = data.websiteCard?.headerData?.businessName || data.business?.businessName || "Business Website";
  const description = data.websiteCard?.heroData?.description || data.business?.description || "";
  return {
    title: `${bizName} | Official Website`,
    description,
  };
}

export default async function PublicWebsitePage({ params }) {
  const { slug } = await params;
  const data = await loadPublicWebsiteData(slug);

  // SECURITY CHECK: If website is missing, unpublished or in draft mode -> notFound()
  if (!data) {
    notFound();
  }

  return (
    <PublicWebsiteClient
      business={data.business}
      websiteCard={data.websiteCard}
      items={data.items}
    />
  );
}
