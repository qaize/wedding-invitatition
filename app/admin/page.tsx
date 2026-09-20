"use client";

// app/admin/page.tsx
// Dashboard admin — manajemen galeri foto + RSVP — Soft Blue Elegance

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaImages, FaUpload, FaTrash, FaSignOutAlt, FaSpinner,
  FaCheckCircle, FaTimesCircle, FaQuestionCircle, FaUsers,
  FaEdit, FaSave, FaTimes, FaCamera,
} from "react-icons/fa";

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────
interface Photo {
  id: number;
  cloudinary_id: string;
  url: string;
  caption: string;
  sort_order: number;
  created_at: string;
}

interface Wish {
  id: number;
  name: string;
  attendance: "hadir" | "tidak_hadir" | "masih_ragu";
  message: string;
  created_at: string;
}

type Tab = "galeri" | "rsvp";

// ──────────────────────────────────────────────
// Badge kehadiran
// ──────────────────────────────────────────────
function AttendanceBadge({ attendance }: { attendance: Wish["attendance"] }) {
  const config = {
    hadir:        { icon: <FaCheckCircle />,   label: "Hadir",       cls: "bg-green-100 text-green-700 border-green-200" },
    tidak_hadir:  { icon: <FaTimesCircle />,   label: "Tidak Hadir", cls: "bg-red-100 text-red-600 border-red-200" },
    masih_ragu:   { icon: <FaQuestionCircle />, label: "Masih Ragu", cls: "bg-amber-100 text-amber-700 border-amber-200" },
  };
  const { icon, label, cls } = config[attendance] ?? config.masih_ragu;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-sans border rounded-sm ${cls}`}>
      {icon} {label}
    </span>
  );
}

// ──────────────────────────────────────────────
// Main Dashboard
// ──────────────────────────────────────────────
export default function AdminDashboard() {
  const router  = useRouter();
  const [tab, setTab] = useState<Tab>("galeri");

  // ── Galeri state ──
  const [photos, setPhotos]         = useState<Photo[]>([]);
  const [photosLoading, setPhotosLoading] = useState(true);
  const [uploading, setUploading]   = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [editingCaption, setEditingCaption] = useState<number | null>(null);
  const [captionValue, setCaptionValue]     = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // ── RSVP state ──
  const [wishes, setWishes]         = useState<Wish[]>([]);
  const [wishesLoading, setWishesLoading] = useState(true);

  // ─────────────────────────────────────────
  // Fetch data
  // ─────────────────────────────────────────
  const fetchPhotos = useCallback(async () => {
    setPhotosLoading(true);
    try {
      const r = await fetch("/api/photos");
      const d = await r.json();
      setPhotos(d.photos ?? []);
    } finally {
      setPhotosLoading(false);
    }
  }, []);

  const fetchWishes = useCallback(async () => {
    setWishesLoading(true);
    try {
      const r = await fetch("/api/wishes");
      const d = await r.json();
      setWishes(d.wishes ?? []);
    } finally {
      setWishesLoading(false);
    }
  }, []);

  useEffect(() => { fetchPhotos(); }, [fetchPhotos]);
  useEffect(() => { fetchWishes(); }, [fetchWishes]);

  // ─────────────────────────────────────────
  // Upload foto
  // ─────────────────────────────────────────
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploadError(null);
    setUploading(true);

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("caption", "");

        const res = await fetch("/api/photos", { method: "POST", body: formData });
        if (!res.ok) {
          const d = await res.json();
          setUploadError(d.error ?? "Upload gagal.");
          break;
        }
      }
      await fetchPhotos();
    } finally {
      setUploading(false);
      // Reset input agar bisa upload file yang sama lagi
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // ─────────────────────────────────────────
  // Hapus foto
  // ─────────────────────────────────────────
  const handleDelete = async (id: number) => {
    if (!confirm("Yakin hapus foto ini? Tindakan tidak bisa dibatalkan.")) return;
    setDeletingId(id);
    try {
      await fetch(`/api/photos/${id}`, { method: "DELETE" });
      setPhotos((prev) => prev.filter((p) => p.id !== id));
    } finally {
      setDeletingId(null);
    }
  };

  // ─────────────────────────────────────────
  // Edit caption
  // ─────────────────────────────────────────
  const startEditCaption = (photo: Photo) => {
    setEditingCaption(photo.id);
    setCaptionValue(photo.caption);
  };

  const saveCaption = async (id: number) => {
    await fetch(`/api/photos/${id}`, {
      method:  "PATCH",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ caption: captionValue }),
    });
    setPhotos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, caption: captionValue } : p))
    );
    setEditingCaption(null);
  };

  // ─────────────────────────────────────────
  // Logout
  // ─────────────────────────────────────────
  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  // ─────────────────────────────────────────
  // Stats
  // ─────────────────────────────────────────
  const statsHadir      = wishes.filter((w) => w.attendance === "hadir").length;
  const statsTidak      = wishes.filter((w) => w.attendance === "tidak_hadir").length;
  const statsRagu       = wishes.filter((w) => w.attendance === "masih_ragu").length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Top Bar ── */}
      <header
        className="sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6 py-3"
        style={{
          background: "rgba(15,35,64,0.97)",
          borderBottom: "1px solid rgba(74,144,217,0.25)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div className="flex items-center gap-3">
          <span className="font-script text-blue-300 text-2xl leading-none">Admin</span>
          <span className="font-sans text-blue-200/40 text-xs hidden sm:inline">
            Undangan Bana &amp; Mona
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 font-sans text-xs text-blue-200/60 hover:text-blue-300 transition-colors px-3 py-1.5 rounded-full"
          style={{ border: "1px solid rgba(74,144,217,0.2)" }}
        >
          <FaSignOutAlt />
          Keluar
        </button>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">

        {/* ── Stats cards ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Total Foto",       value: photos.length,  color: "#1A3A5C",  icon: <FaCamera /> },
            { label: "Hadir",            value: statsHadir,     color: "#16a34a",  icon: <FaCheckCircle /> },
            { label: "Tidak Hadir",      value: statsTidak,     color: "#dc2626",  icon: <FaTimesCircle /> },
            { label: "Masih Ragu",       value: statsRagu,      color: "#d97706",  icon: <FaQuestionCircle /> },
          ].map((s) => (
            <div key={s.label} className="bg-white p-4 shadow-sm"
              style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
              <div className="flex items-center gap-2 mb-1" style={{ color: s.color }}>
                {s.icon}
                <span className="font-sans text-xs text-gray-500">{s.label}</span>
              </div>
              <p className="font-heading font-bold text-2xl text-gray-800">{s.value}</p>
            </div>
          ))}
        </div>

        {/* ── Tab nav ── */}
        <div className="flex gap-0 mb-6 border-b border-gray-200">
          {([
            { key: "galeri", label: "Galeri Foto",   icon: <FaImages /> },
            { key: "rsvp",   label: "RSVP & Ucapan", icon: <FaUsers /> },
          ] as const).map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-5 py-3 font-sans text-sm font-semibold transition-colors border-b-2 -mb-px ${
                tab === t.key
                  ? "border-blue-600 text-blue-700"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* ══════════════════════════════════
            Tab: GALERI
            ══════════════════════════════════ */}
        <AnimatePresence mode="wait">
          {tab === "galeri" && (
            <motion.div key="galeri"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Upload area */}
              <div
                className="mb-6 p-6 text-center border-2 border-dashed cursor-pointer hover:border-blue-500 transition-colors"
                style={{ borderColor: "rgba(74,144,217,0.25)", background: "rgba(74,144,217,0.02)" }}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleUpload}
                />
                {uploading ? (
                  <div className="flex flex-col items-center gap-2 text-blue-600">
                    <FaSpinner className="animate-spin text-2xl" />
                    <p className="font-sans text-sm">Mengunggah ke Cloudinary...</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <FaUpload className="text-3xl text-blue-500/50" />
                    <p className="font-sans text-sm font-medium text-gray-600">
                      Klik untuk upload foto
                    </p>
                    <p className="font-sans text-xs">PNG, JPG, WEBP — maksimal 10MB per file</p>
                    <p className="font-sans text-xs text-gray-400">
                      Bisa pilih banyak foto sekaligus
                    </p>
                  </div>
                )}
              </div>

              {uploadError && (
                <p className="mb-4 font-sans text-sm text-red-600 px-3 py-2"
                  style={{ background: "rgba(220,38,38,0.06)", border: "1px solid rgba(220,38,38,0.2)" }}>
                  ⚠ {uploadError}
                </p>
              )}

              {/* Grid foto */}
              {photosLoading ? (
                <div className="flex justify-center py-16">
                  <FaSpinner className="animate-spin text-blue-600 text-3xl" />
                </div>
              ) : photos.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <FaImages className="text-5xl mx-auto mb-3 opacity-30" />
                  <p className="font-sans text-sm">Belum ada foto. Upload sekarang!</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {photos.map((photo) => (
                    <div key={photo.id} className="group relative bg-gray-100 overflow-hidden"
                      style={{ aspectRatio: "1", border: "1px solid rgba(0,0,0,0.08)" }}>
                      <Image
                        src={photo.url}
                        alt={photo.caption || "Foto"}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 50vw, 25vw"
                      />

                      {/* Overlay aksi */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/55 transition-all duration-200 flex flex-col items-center justify-center gap-2">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2">
                          {/* Edit caption */}
                          <button
                            onClick={() => startEditCaption(photo)}
                            className="p-2 bg-white/90 text-gray-700 hover:bg-blue-500 hover:text-white transition-colors"
                            title="Edit caption"
                          >
                            <FaEdit className="text-sm" />
                          </button>
                          {/* Hapus */}
                          <button
                            onClick={() => handleDelete(photo.id)}
                            disabled={deletingId === photo.id}
                            className="p-2 bg-white/90 text-red-500 hover:bg-red-500 hover:text-white transition-colors disabled:opacity-50"
                            title="Hapus foto"
                          >
                            {deletingId === photo.id
                              ? <FaSpinner className="text-sm animate-spin" />
                              : <FaTrash className="text-sm" />
                            }
                          </button>
                        </div>
                      </div>

                      {/* Caption badge */}
                      {photo.caption && (
                        <div className="absolute bottom-0 left-0 right-0 px-2 py-1 bg-black/60">
                          <p className="font-sans text-white text-xs truncate">{photo.caption}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Modal edit caption */}
              <AnimatePresence>
                {editingCaption !== null && (
                  <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
                    onClick={() => setEditingCaption(null)}
                  >
                    <motion.div
                      initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }}
                      className="bg-white p-6 w-full max-w-sm shadow-2xl"
                      style={{ border: "1px solid rgba(74,144,217,0.4)", borderRadius: "20px" }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <h3 className="font-heading font-semibold mb-4" style={{ color: "#1A3A5C" }}>Edit Caption</h3>
                      <input
                        type="text"
                        value={captionValue}
                        onChange={(e) => setCaptionValue(e.target.value)}
                        placeholder="Caption foto..."
                        maxLength={255}
                        className="w-full px-3 py-2 font-sans text-sm border focus:outline-none mb-4 rounded-lg"
                        style={{ borderColor: "rgba(74,144,217,0.3)" }}
                        autoFocus
                        onKeyDown={(e) => e.key === "Enter" && saveCaption(editingCaption)}
                      />
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => setEditingCaption(null)}
                          className="flex items-center gap-1 px-4 py-2 font-sans text-sm text-gray-600 border rounded-full hover:bg-gray-50">
                          <FaTimes /> Batal
                        </button>
                        <button onClick={() => saveCaption(editingCaption)}
                          className="flex items-center gap-1 px-4 py-2 font-sans text-sm text-white font-semibold rounded-full"
                          style={{ background: "linear-gradient(135deg, #4A90D9, #2C5282)", border: "1px solid rgba(125,184,232,0.5)" }}>
                          <FaSave /> Simpan
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ══════════════════════════════════
              Tab: RSVP
              ══════════════════════════════════ */}
          {tab === "rsvp" && (
            <motion.div key="rsvp"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {wishesLoading ? (
                <div className="flex justify-center py-16">
                  <FaSpinner className="animate-spin text-blue-600 text-3xl" />
                </div>
              ) : wishes.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <FaUsers className="text-5xl mx-auto mb-3 opacity-30" />
                  <p className="font-sans text-sm">Belum ada tamu yang RSVP.</p>
                </div>
              ) : (
                <div className="bg-white shadow-sm overflow-hidden"
                  style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                  {/* Table header */}
                  <div className="hidden sm:grid grid-cols-[1fr_140px_2fr_120px] gap-4 px-4 py-3 bg-gray-50 border-b"
                    style={{ borderColor: "rgba(0,0,0,0.08)" }}>
                    {["Nama", "Kehadiran", "Ucapan", "Tanggal"].map((h) => (
                      <span key={h} className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Rows */}
                  <div className="divide-y divide-gray-100">
                    {wishes.map((wish) => (
                      <div key={wish.id}
                        className="grid grid-cols-1 sm:grid-cols-[1fr_140px_2fr_120px] gap-2 sm:gap-4 px-4 py-4 hover:bg-gray-50 transition-colors">
                        {/* Nama */}
                        <div className="flex items-center gap-2">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                            style={{ background: "linear-gradient(135deg, #4A90D9, #2C5282)" }}>
                            {wish.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-sans text-sm font-medium text-gray-800 truncate">
                            {wish.name}
                          </span>
                        </div>

                        {/* Kehadiran */}
                        <div className="flex items-center">
                          <AttendanceBadge attendance={wish.attendance} />
                        </div>

                        {/* Pesan */}
                        <p className="font-sans text-sm text-gray-600 leading-relaxed line-clamp-2 sm:line-clamp-3">
                          {wish.message}
                        </p>

                        {/* Tanggal */}
                        <p className="font-sans text-xs text-gray-400 flex items-center sm:justify-end">
                          {new Date(wish.created_at).toLocaleDateString("id-ID", {
                            day: "numeric", month: "short", year: "numeric",
                          })}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="px-4 py-3 bg-gray-50 border-t text-right"
                    style={{ borderColor: "rgba(0,0,0,0.08)" }}>
                    <span className="font-sans text-xs text-gray-400">
                      Total: {wishes.length} tamu
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
