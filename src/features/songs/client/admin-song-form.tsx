"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { SongPublicationStatus } from "@prisma/client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { adminSongUpdateSchema } from "@/features/songs/schemas";
import { updateAdminSong } from "@/features/songs/server/admin-song-actions";

type AdminSong = z.infer<typeof adminSongUpdateSchema> & { title: string; composer: string };

type AdminSongFormProps = { song: AdminSong };

const statuses = [
  SongPublicationStatus.DRAFT,
  SongPublicationStatus.REQUESTED,
  SongPublicationStatus.PUBLISHED,
  SongPublicationStatus.ARCHIVED,
];

function toDateInput(date: string): string {
  return date ? date.slice(0, 10) : "";
}

export function AdminSongForm({ song }: AdminSongFormProps) {
  const [message, setMessage] = useState<string | null>(null);
  const form = useForm<z.infer<typeof adminSongUpdateSchema>>({
    resolver: zodResolver(adminSongUpdateSchema),
    defaultValues: {
      ...song,
      licenseVerifiedAt: toDateInput(song.licenseVerifiedAt),
      licenseExpiresAt: toDateInput(song.licenseExpiresAt),
    },
  });

  async function onSubmit(values: z.infer<typeof adminSongUpdateSchema>) {
    setMessage(null);
    try {
      await updateAdminSong(values);
      setMessage("Đã lưu bài hát.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Chưa thể lưu bài hát.");
    }
  }

  return (
    <form className="mt-5 flex flex-col gap-4" onSubmit={form.handleSubmit(onSubmit)}>
      <p className="text-sm text-stone-600">{song.composer}</p>
      <label className="flex flex-col gap-1.5 text-sm font-bold text-stone-800">
        Trạng thái publish
        <select
          className="rounded-lg border border-stone-300 bg-white px-3 py-2 font-medium"
          {...form.register("publicationStatus")}
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-bold text-stone-800">
          Loại license
          <input
            className="rounded-lg border border-stone-300 px-3 py-2 font-normal"
            {...form.register("licenseType")}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-bold text-stone-800">
          URL nguồn license
          <input
            className="rounded-lg border border-stone-300 px-3 py-2 font-normal"
            type="url"
            {...form.register("licenseSourceUrl")}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-bold text-stone-800">
          Ngày xác minh
          <input
            className="rounded-lg border border-stone-300 px-3 py-2 font-normal"
            type="date"
            {...form.register("licenseVerifiedAt")}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-bold text-stone-800">
          Người xác minh
          <input
            className="rounded-lg border border-stone-300 px-3 py-2 font-normal"
            {...form.register("licenseVerifiedBy")}
          />
        </label>
      </div>
      <label className="flex flex-col gap-1.5 text-sm font-bold text-stone-800">
        Attribution
        <textarea
          className="min-h-20 rounded-lg border border-stone-300 px-3 py-2 font-normal"
          {...form.register("attributionText")}
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-bold text-stone-800">
        Phạm vi quyền sử dụng
        <textarea
          className="min-h-20 rounded-lg border border-stone-300 px-3 py-2 font-normal"
          {...form.register("rightsScope")}
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-bold text-stone-800">
          Lãnh thổ
          <input
            className="rounded-lg border border-stone-300 px-3 py-2 font-normal"
            {...form.register("territory")}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-bold text-stone-800">
          Ngày hết hạn (nếu có)
          <input
            className="rounded-lg border border-stone-300 px-3 py-2 font-normal"
            type="date"
            {...form.register("licenseExpiresAt")}
          />
        </label>
      </div>
      <button
        className="w-fit rounded-full bg-stone-900 px-5 py-2.5 font-bold text-white hover:bg-stone-700 disabled:opacity-60"
        disabled={form.formState.isSubmitting}
        type="submit"
      >
        {form.formState.isSubmitting ? "Đang lưu..." : "Lưu thay đổi"}
      </button>
      {message ? (
        <p aria-live="polite" className="text-sm font-medium text-stone-700">
          {message}
        </p>
      ) : null}
    </form>
  );
}
