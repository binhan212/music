const ANONYMOUS_ID_KEY = "piano-bat-dau:anonymous-id";

export function getExistingAnonymousId(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem(ANONYMOUS_ID_KEY);
}

export function getOrCreateAnonymousId(): string {
  if (typeof window === "undefined") {
    throw new Error("anonymousId chỉ có thể được tạo trong trình duyệt.");
  }

  const existingId = getExistingAnonymousId();
  if (existingId) {
    return existingId;
  }

  const anonymousId = crypto.randomUUID();
  window.localStorage.setItem(ANONYMOUS_ID_KEY, anonymousId);
  return anonymousId;
}
