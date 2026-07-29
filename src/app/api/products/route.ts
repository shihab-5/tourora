import { mongoConnect } from "@/lib/mongoConnect";
import { TTrip } from "@/types/product";
import { NextRequest, NextResponse } from "next/server";

// GET all destinations
export async function GET() {
  try {
    const { db } = await mongoConnect();

    const destinations = await db.collection("products").find().toArray();

    const formattedDestinations = destinations.map((trip) => ({
      _id: trip._id.toString(),
      id: trip._id.toString(),
      title: trip.title,
      slug: trip.slug,
      shortDescription: trip.shortDescription,
      fullDescription: trip.fullDescription,
      region: trip.region,
      country: trip.country,
      city: trip.city,
      price: trip.price,
      durationDays: trip.durationDays,
      startDates: trip.startDates,
      rating: trip.rating,
      reviewCount: trip.reviewCount,
      images: trip.images,
      // Primary image fallback for simple components needing a single 'image' string
      image: trip.images?.[0] || "",
      itinerary: trip.itinerary,
      included: trip.included,
      excluded: trip.excluded,
      featured: trip.featured,
    }));

    return NextResponse.json(formattedDestinations);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch destinations" },
      { status: 500 }
    );
  }
}

// POST new product
export async function POST(req: NextRequest) {
  try {
    const { db } = await mongoConnect();
    const data: Partial<TTrip> = await req.json();

    // Required fields validation for a trip
    if (!data.title || !data.region || !data.country || !data.price || !data.images?.length) {
      return NextResponse.json(
        {
          error: "Title, Region, Country, Price, and at least one image URL are required.",
        },
        { status: 400 }
      );
    }

    // Auto-generate slug if missing
    const slug =
      data.slug ||
      data.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

    const newTrip = {
      title: data.title,
      slug: slug,
      shortDescription: data.shortDescription || "",
      fullDescription: data.fullDescription || "",
      region: data.region,
      country: data.country,
      city: data.city || "",
      price: Number(data.price),
      durationDays: Number(data.durationDays || 1),
      rating: Number(data.rating || 0),
      reviewCount: Number(data.reviewCount || 0),
      images: data.images,
      featured: Boolean(data.featured),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection("products").insertOne(newTrip);

    return NextResponse.json(
      {
        message: "Trip destination created successfully.",
        id: result.insertedId,
        _id: result.insertedId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating destination:", error);
    return NextResponse.json(
      { error: "Failed to create trip destination." },
      { status: 500 }
    );
  }
}
