/** Base URL của Django API, ví dụ "/api" hoặc "https://api.example.com/api". Để trống = chỉ lưu localStorage. */
export const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

export const hasApi = Boolean(API_URL);

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const detail =
      data && typeof data === "object"
        ? Object.values(data).flat().join(" ")
        : "";
    throw new Error(detail || `Lỗi máy chủ (${res.status})`);
  }
  return data;
}

const toWish = (w) => ({
  id: w.id,
  name: w.name,
  side: w.side,
  message: w.message,
  at: new Date(w.created_at).toLocaleDateString("vi-VN"),
});

export async function fetchWishes() {
  const list = await request("/wishes/");
  return list.map(toWish);
}

export async function createWish(wish) {
  return toWish(
    await request("/wishes/", { method: "POST", body: JSON.stringify(wish) })
  );
}

/** Trả về `{ code, display_name }`, hoặc lỗi nếu mã không tồn tại. */
export function fetchInvitation(code, options) {
  return request(`/invitations/${encodeURIComponent(code)}/`, options);
}

export function createRsvp(rsvp) {
  return request("/rsvps/", { method: "POST", body: JSON.stringify(rsvp) });
}
