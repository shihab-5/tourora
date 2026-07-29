import { mongoConnect } from "@/lib/mongoConnect";
import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

// Get Product by ID
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;

    const { db } = await mongoConnect();

    const trip = await db
      .collection("products")
      .findOne({ _id: new ObjectId(id) });

    if (!trip) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const formattedProduct = {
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
    };

    return NextResponse.json(formattedProduct);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 },
    );
  }
}

// Update Product
export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;

    const body = await req.json();

    const { db } = await mongoConnect();

    const result = await db.collection("products").updateOne(
      {
        _id: new ObjectId(id),
      },
      {
        $set: body,
      },
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "Product updated successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 },
    );
  }
}

// Delete Product
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;

    const { db } = await mongoConnect();

    const result = await db.collection("products").deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 },
    );
  }
}
