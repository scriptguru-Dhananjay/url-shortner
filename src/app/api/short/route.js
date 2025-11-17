import { connectDB } from "@/lib/db";
import Link from "@/models/Link";
import { nanoid } from "nanoid";

export async function POST(req) {
  await connectDB();

  const { originalUrl, name } = await req.json(); 
  const slug = nanoid(6);

  await Link.create({ name, slug, originalUrl }); 

  return Response.json({ message: "created" });
}