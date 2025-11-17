import { connectDB } from "@/lib/db";
import Link from "@/models/Link";

export async function GET() {
  await connectDB();
  const links = await Link.find().sort({ createdAt: -1 });
  return Response.json(links);
}
