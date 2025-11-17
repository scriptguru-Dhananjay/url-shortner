import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import Link from "@/models/Link";

export default async function Page({ params }) {
  const { slug } = await params;
  
  await connectDB();
  const data = await Link.findOne({ slug });

  if (!data) {
    return <h1 className="p-10 text-center text-red-500">URL not found</h1>;
  }

  redirect(data.originalUrl);
}