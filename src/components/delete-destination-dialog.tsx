"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import getTokenFromClient from "@/lib/getTokenFromClient";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || `${process.env.NEXT_BACKEND_URL}`
).replace(/\/$/, "");

export function DeleteDestinationDialog({ id }: { id: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const handleOpenChange = (next: boolean) => {
    setOpen(next);

    if (next) {
      setDeleting(false);
      setError("");
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    setError("");
    const token = await getTokenFromClient();
    try {
      const res = await fetch(
        `${API_URL}/destination/${encodeURIComponent(id)}`,
        {
          method: "DELETE",
          headers: {
            authorization: `Bearer ${token}`,
          },
        },
      );

      if (!res.ok) {
        setError(
          res.status === 404
            ? "This demo API does not support deleting destinations yet."
            : "Couldn't delete this destination. Please try again.",
        );
        setDeleting(false);
        return;
      }

      setOpen(false);
      router.push("/destinations");
      router.refresh();
    } catch {
      setError("Couldn't reach the travel service. Please try again.");
      setDeleting(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger
        render={
          <Button
            variant="secondary"
            className="h-8 gap-1.5 rounded-sm border border-white/60 bg-white/90 text-red-600 shadow-sm backdrop-blur hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 className="size-3.5" />
            Delete
          </Button>
        }
      />

      <AlertDialogContent className="sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this destination?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. The destination will be permanently
            removed from the list.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error && (
          <p className="rounded-sm bg-red-50 px-3 py-2 text-xs leading-relaxed text-red-600">
            {error}
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              void handleDelete();
            }}
            disabled={deleting}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            {deleting ? <Loader2 className="animate-spin" /> : <Trash2 />}
            {deleting ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
