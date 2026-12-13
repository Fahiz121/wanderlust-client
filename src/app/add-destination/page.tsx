"use client";
import Link from "next/link";
import { SquarePlus, Trash } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import router from "next/router";
import { redirect } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import getTokenFromClient from "@/lib/getTokenFromClient";

const categories = [
  { label: "Beach", value: "beach" },
  { label: "Mountain", value: "mountain" },
  { label: "City", value: "city" },
  { label: "Adventure", value: "adventure" },
  { label: "Cultural", value: "cultural" },
  { label: "Wildlife", value: "wildlife" },
];

const fieldClassName = "flex flex-col gap-2";

const inputClassName =
  "h-10 rounded-sm border-zinc-200 bg-[#f8f9fa] text-sm text-zinc-900 placeholder:text-zinc-400";

const initialForm = {
  destinationName: "",
  country: "",
  category: "beach",
  price: "",
  duration: "",
  departureDate: "",
  imageUrl: "",
  description: "",
};

export default function AddDestinationPage() {
  const [form, setForm] = useState(initialForm);

  const update = (field: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const token = await getTokenFromClient()
    const res = await fetch(`${process.env.NEXT_BACKEND_URL}/add-destination`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });
    const result = await res.json();
    redirect("/destinations");
    console.log(result);
    // const formData = new FormData(event.currentTarget);
    // const data = Object.fromEntries(formData.entries());
    // console.log("Form Data Submitted:");
  };
  return (
    <div className="min-h-svh bg-[#f7f7f8] pb-12">
      <div className="px-6 pt-6 sm:px-8">
        <h1 className="text-3xl font-light tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
          Add New Travel Package
        </h1>
      </div>

      <Card className="mx-auto mt-8 w-full max-w-3xl rounded-sm p-6 sm:mt-10 sm:p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className={fieldClassName}>
            <Label htmlFor="destination-name" className="text-zinc-800">
              Destination Name
            </Label>
            <Input
              id="destination-name"
              name="destinationName"
              value={form.destinationName}
              onChange={(event) =>
                update("destinationName", event.target.value)
              }
              placeholder="Bali Paradise"
              className={inputClassName}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className={fieldClassName}>
              <Label htmlFor="country" className="text-zinc-800">
                Country
              </Label>
              <Input
                id="country"
                name="country"
                value={form.country}
                onChange={(event) => update("country", event.target.value)}
                className={inputClassName}
              />
            </div>

            <div className={fieldClassName}>
              <Label htmlFor="category" className="text-zinc-800">
                Category
              </Label>
              <Select
                value={form.category}
                onValueChange={(value) => update("category", value ?? "")}
                items={categories}
                name="category"
              >
                <SelectTrigger
                  id="category"
                  className="h-10 w-full rounded-sm border-zinc-200 bg-[#f8f9fa] text-sm data-[size=default]:h-10"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className={fieldClassName}>
              <Label htmlFor="price" className="text-zinc-800">
                Price (USD)
              </Label>
              <Input
                id="price"
                name="price"
                type="number"
                min="0"
                placeholder="e.g., 1299"
                onChange={(event) => update("price", event.target.value)}
                className={inputClassName}
                value={form.price}
              />
            </div>

            <div className={fieldClassName}>
              <Label htmlFor="duration" className="text-zinc-800">
                Duration
              </Label>
              <Input
                id="duration"
                name="duration"
                placeholder="e.g., 7 Days/6 Nights"
                onChange={(event) => update("duration", event.target.value)}
                value={form.duration}
                className={inputClassName}
              />
            </div>
          </div>

          <div className={fieldClassName}>
            <Label htmlFor="departure-date" className="text-zinc-800">
              Departure Date
            </Label>
            <Input
              id="departure-date"
              name="departureDate"
              type="date"
              className={inputClassName}
              onChange={(event) => update("departureDate", event.target.value)}
              value={form.departureDate}
            />
          </div>

          <div className={fieldClassName}>
            <Label htmlFor="image-url" className="text-zinc-800">
              Image URL
            </Label>
            <Input
              id="image-url"
              name="imageUrl"
              type="url"
              placeholder="https://example.com/image.jpg"
              className={inputClassName}
              onChange={(event) => update("imageUrl", event.target.value)}
              value={form.imageUrl}
            />
          </div>

          <div className={fieldClassName}>
            <Label htmlFor="description" className="text-zinc-800">
              Description
            </Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Describe the travel experience..."
              className="min-h-32 rounded-sm border-zinc-200 bg-[#f8f9fa] text-sm text-zinc-900 placeholder:text-zinc-400"
              onChange={(event) => update("description", event.target.value)}
              value={form.description}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              render={<Link href="/destinations" />}
              className="h-10 gap-2 border-red-300 px-4 text-red-500 hover:bg-red-50 hover:text-red-600"
            >
              <Trash className="size-4" />
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-10 gap-2 bg-[#1BA7C4] px-4 text-white hover:bg-[#1795ae]"
            >
              <SquarePlus className="size-4" />
              Add Travel Package
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
