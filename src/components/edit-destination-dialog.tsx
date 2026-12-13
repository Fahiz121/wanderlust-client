"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, PackageCheck, Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import type { IDestination } from "@/lib/types/destinations";
import getTokenFromClient from "@/lib/getTokenFromClient";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || `${process.env.NEXT_BACKEND_URL}`
).replace(/\/$/, "");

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

function toForm(destination: IDestination): IDestination {
  return {
    ...destination,
    departureDate: destination.departureDate?.slice(0, 10) ?? "",
  };
}

export function EditDestinationDialog({
  destination,
}: {
  destination: IDestination;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<IDestination>(() => toForm(destination));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const update = (field: keyof IDestination, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const handleOpenChange = (next: boolean) => {
    setOpen(next);

    if (next) {
      setForm(toForm(destination));
      setSaving(false);
      setError("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const token = await getTokenFromClient()
    setSaving(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/destination/${destination._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json",
          authorization: `Bearer ${token}`
         },
        body: JSON.stringify({
          destinationName: form.destinationName,
          country: form.country,
          category: form.category,
          price: form.price,
          duration: form.duration,
          departureDate: form.departureDate,
          imageUrl: form.imageUrl,
          description: form.description,
        }),
      });

      if (!res.ok) {
        setError(
          res.status === 404
            ? "This demo API does not support editing destinations yet."
            : "Couldn't save changes. Please try again.",
        );
        setSaving(false);
        return;
      }

      setOpen(false);
      router.refresh();
    } catch {
      setError("Couldn't reach the travel service. Please try again.");
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            variant="secondary"
            className="h-8 gap-1.5 rounded-sm border border-white/60 bg-white/90 text-zinc-800 shadow-sm backdrop-blur hover:bg-white"
          >
            <Pencil className="size-3.5" />
            Edit
          </Button>
        }
      />

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Destination</DialogTitle>
          <DialogDescription>
            Update the travel package details and save your changes.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className={fieldClassName}>
            <Label htmlFor="edit-destination-name" className="text-zinc-800">
              Destination Name
            </Label>
            <Input
              id="edit-destination-name"
              value={form.destinationName}
              onChange={(event) =>
                update("destinationName", event.target.value)
              }
              required
              className={inputClassName}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className={fieldClassName}>
              <Label htmlFor="edit-country" className="text-zinc-800">
                Country
              </Label>
              <Input
                id="edit-country"
                value={form.country}
                onChange={(event) => update("country", event.target.value)}
                required
                className={inputClassName}
              />
            </div>

            <div className={fieldClassName}>
              <Label htmlFor="edit-category" className="text-zinc-800">
                Category
              </Label>
              <Select
                value={form.category}
                onValueChange={(value) => update("category", value ?? "")}
                items={categories}
              >
                <SelectTrigger
                  id="edit-category"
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

          <div className="grid gap-4 sm:grid-cols-2">
            <div className={fieldClassName}>
              <Label htmlFor="edit-price" className="text-zinc-800">
                Price (USD)
              </Label>
              <Input
                id="edit-price"
                type="number"
                min="0"
                value={form.price}
                onChange={(event) => update("price", event.target.value)}
                required
                className={inputClassName}
              />
            </div>

            <div className={fieldClassName}>
              <Label htmlFor="edit-duration" className="text-zinc-800">
                Duration
              </Label>
              <Input
                id="edit-duration"
                value={form.duration}
                onChange={(event) => update("duration", event.target.value)}
                required
                className={inputClassName}
              />
            </div>
          </div>

          <div className={fieldClassName}>
            <Label htmlFor="edit-departure-date" className="text-zinc-800">
              Departure Date
            </Label>
            <Input
              id="edit-departure-date"
              type="date"
              value={form.departureDate}
              onChange={(event) => update("departureDate", event.target.value)}
              required
              className={inputClassName}
            />
          </div>

          <div className={fieldClassName}>
            <Label htmlFor="edit-image-url" className="text-zinc-800">
              Image URL
            </Label>
            <Input
              id="edit-image-url"
              type="url"
              value={form.imageUrl}
              onChange={(event) => update("imageUrl", event.target.value)}
              required
              className={inputClassName}
            />
          </div>

          <div className={fieldClassName}>
            <Label htmlFor="edit-description" className="text-zinc-800">
              Description
            </Label>
            <Textarea
              id="edit-description"
              value={form.description}
              onChange={(event) => update("description", event.target.value)}
              required
              className="min-h-28 rounded-sm border-zinc-200 bg-[#f8f9fa] text-sm text-zinc-900"
            />
          </div>

          {error && (
            <p className="rounded-sm bg-red-50 px-3 py-2 text-xs leading-relaxed text-red-600">
              {error}
            </p>
          )}

          <DialogFooter className="mt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="bg-[#1BA7C4] text-white hover:bg-[#1795ae]"
            >
              {saving ? (
                <Loader2 className="animate-spin" />
              ) : (
                <PackageCheck />
              )}
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
