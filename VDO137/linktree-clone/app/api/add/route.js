// app/api/add/route.js
import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body?.handle || !body?.links?.length) {
      return Response.json(
        { success: false, error: true, message: "Handle and links required", result: null },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db();
    const collection = db.collection("links");

    const doc = await collection.findOne({ handle: body.handle });
    if (doc) {
      return Response.json(
        { success: false, error: true, message: "This Bittree already exists!", result: null },
        { status: 409 }
      );
    }

    const result = await collection.insertOne(body);

    return Response.json(
      { success: true, error: false, message: "Your Bittree has been generated!", result },
      { status: 200 }
    );
  } catch (err) {
    console.error("API Error:", err);
    return Response.json(
      { success: false, error: true, message: "Server error", result: null },
      { status: 500 }
    );
  }
}
