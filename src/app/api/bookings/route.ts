import { mongoConnect } from "@/lib/mongoConnect";
import { NextRequest, NextResponse } from "next/server";

// POST a new booking
export async function POST(req: NextRequest) {
  try {
    const { db } = await mongoConnect();
    const body = await req.json();

    const {
      userId,
      productId,
      image,
      name,
      price,
      timeInMonth,
      rating,
      shortDescription,
    } = body;

    // Basic validation
    if (!userId || !productId) {
      return NextResponse.json(
        { error: "User ID and Product ID are required." },
        { status: 400 }
      );
    }

    const newBooking = {
      userId,
      productId,
      image: image || "",
      name: name || "",
      price: Number(price) || 0,
      timeInMonth: timeInMonth || "",
      rating: Number(rating) || 0,
      shortDescription: shortDescription || "",
      createdAt: new Date(),
    };

    const result = await db.collection("booking").insertOne(newBooking);

    return NextResponse.json(
      {
        message: "Booking created successfully.",
        bookingId: result.insertedId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating booking:", error);
    return NextResponse.json(
      { error: "Failed to create booking." },
      { status: 500 }
    );
  }
}

// GET all bookings (Optional: Useful for fetching user or admin bookings)
export async function GET(req: NextRequest) {
  try {
    const { db } = await mongoConnect();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    // Filter by userId if query param is provided, else fetch all
    const query = userId ? { userId } : {};
    const bookings = await db.collection("booking").find(query).toArray();

    const formattedBookings = bookings.map((b) => ({
      id: b._id.toString(),
      userId: b.userId,
      productId: b.productId,
      image: b.image,
      name: b.name,
      price: b.price,
      timeInMonth: b.timeInMonth,
      rating: b.rating,
      shortDescription: b.shortDescription,
      createdAt: b.createdAt,
    }));

    return NextResponse.json(formattedBookings);
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return NextResponse.json(
      { error: "Failed to fetch bookings." },
      { status: 500 }
    );
  }
}