import { NextResponse } from "next/server";
import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import { auth } from "@/auth";

// Create a client with write access
const writeClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

export async function POST(req: Request) {
  try {
    const session = await auth();

    if (!session || !(session.user as any)?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const body = await req.json();
    const { firstName, lastName, phone, bio, location } = body;

    if (!firstName || !lastName) {
      return NextResponse.json(
        { message: "First name and Last name are required" },
        { status: 400 }
      );
    }

    // Update user in Sanity
    await writeClient
      .patch(userId)
      .set({
        firstName,
        lastName,
        phone: phone || '',
        bio: bio || '',
        location: location || '',
      })
      .commit();

    return NextResponse.json(
      { message: "Profile updated successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Profile update error:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}
