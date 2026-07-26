"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { TRegion } from "@/types/product";

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Base Form State
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [region, setRegion] = useState<TRegion | "">("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [price, setPrice] = useState("");
  const [durationDays, setDurationDays] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");
  const [featured, setFeatured] = useState(false);

  // Dynamic Array States
  const [images, setImages] = useState<string[]>([""]);
  const [startDates, setStartDates] = useState<string[]>([""]);
  const [included, setIncluded] = useState<string[]>([""]);
  const [excluded, setExcluded] = useState<string[]>([""]);
  const [itinerary, setItinerary] = useState<
    { day: number; title: string; details: string }[]
  >([{ day: 1, title: "", details: "" }]);

  // Handlers for Arrays
  const handleArrayChange = (
    index: number,
    value: string,
    state: string[],
    setState: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    const updated = [...state];
    updated[index] = value;
    setState(updated);
  };

  const addArrayField = (
    setState: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setState((prev) => [...prev, ""]);
  };

  const removeArrayField = (
    index: number,
    state: string[],
    setState: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (state.length > 1) {
      setState(state.filter((_, i) => i !== index));
    }
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Cleanup empty strings from arrays
    const cleanImages = images.filter((img) => img.trim() !== "");
    const cleanStartDates = startDates.filter((d) => d.trim() !== "");
    const cleanIncluded = included.filter((inc) => inc.trim() !== "");
    const cleanExcluded = excluded.filter((exc) => exc.trim() !== "");

    if (!title || !region || !country || !price || cleanImages.length === 0) {
      setError("Please fill out all required fields (Title, Region, Country, Price, Images).");
      setLoading(false);
      return;
    }

    const payload = {
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      region,
      country,
      city,
      price: parseFloat(price),
      durationDays: parseInt(durationDays) || 1,
      shortDescription,
      fullDescription,
      featured,
      images: cleanImages,
      startDates: cleanStartDates,
      included: cleanIncluded,
      excluded: cleanExcluded,
      itinerary: itinerary.filter((item) => item.title.trim() !== ""),
    };

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      router.push("/products");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Failed to add trip.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container max-w-4xl mx-auto pt-32 pb-16 px-4">
      <Card className="bg-zinc-900 border-zinc-800 text-white shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Add New Travel Package</CardTitle>
        </CardHeader>

        <CardContent>
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg text-sm mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-zinc-300">Trip Title *</label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Magical Bali Adventure"
                  required
                  className="bg-zinc-800 border-zinc-700 text-white mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300">Slug (Optional)</label>
                <Input
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="magical-bali-adventure"
                  className="bg-zinc-800 border-zinc-700 text-white mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300">Region *</label>
<Select
  onValueChange={(val: TRegion | "" | null) => {
    if (val) setRegion(val as TRegion);
  }}
  value={region}
>                  <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white mt-1">
                    <SelectValue placeholder="Select Region" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                    <SelectItem value="Asia">Asia</SelectItem>
                    <SelectItem value="Europe">Europe</SelectItem>
                    <SelectItem value="Africa">Africa</SelectItem>
                    <SelectItem value="Americas">Americas</SelectItem>
                    <SelectItem value="Oceania">Oceania</SelectItem>
                    <SelectItem value="Middle East">Middle East</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300">Country *</label>
                <Input
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g. Indonesia"
                  required
                  className="bg-zinc-800 border-zinc-700 text-white mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300">City</label>
                <Input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Ubud"
                  className="bg-zinc-800 border-zinc-700 text-white mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300">Price ($ USD) *</label>
                <Input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="1299"
                  required
                  className="bg-zinc-800 border-zinc-700 text-white mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300">Duration (Days)</label>
                <Input
                  type="number"
                  value={durationDays}
                  onChange={(e) => setDurationDays(e.target.value)}
                  placeholder="7"
                  className="bg-zinc-800 border-zinc-700 text-white mt-1"
                />
              </div>

              <div className="flex items-center gap-2 pt-6">
                <input
                  type="checkbox"
                  id="featured"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-4 w-4 rounded accent-emerald-500"
                />
                <label htmlFor="featured" className="text-sm font-semibold text-zinc-300">
                  Feature on Homepage
                </label>
              </div>
            </div>

            {/* Descriptions */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-zinc-300">Short Description</label>
                <Textarea
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Brief summary for card views..."
                  className="bg-zinc-800 border-zinc-700 text-white mt-1 h-20"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300">Full Description</label>
                <Textarea
                  value={fullDescription}
                  onChange={(e) => setFullDescription(e.target.value)}
                  placeholder="Comprehensive details about the trip..."
                  className="bg-zinc-800 border-zinc-700 text-white mt-1 h-32"
                />
              </div>
            </div>

            {/* Images Array */}
            <div>
              <label className="text-xs font-semibold text-zinc-300 block mb-2">Image URLs *</label>
              {images.map((img, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <Input
                    value={img}
                    onChange={(e) => handleArrayChange(index, e.target.value, images, setImages)}
                    placeholder="https://example.com/image.jpg"
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                  {images.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => removeArrayField(index, images, setImages)}
                      className="text-red-400 hover:bg-zinc-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => addArrayField(setImages)}
                className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 mt-1"
              >
                <Plus className="h-3.5 w-3.5 mr-1" /> Add Another Image
              </Button>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 font-semibold text-sm rounded-lg"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Saving...
                </span>
              ) : (
                "Create Travel Package"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}