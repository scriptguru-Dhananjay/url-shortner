import { connectDB } from "@/lib/db";
import Link from "@/models/Link";

export async function DELETE(req, context) {
  try {
    await connectDB();

    
    const { id } = await context.params;

    const deletedLink = await Link.findByIdAndDelete(id);

    if (!deletedLink) {
      return Response.json(
        { error: "Link not found" },
        { status: 404 }
      );
    }

    return Response.json(
      { message: "Link deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting link:", error);
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
