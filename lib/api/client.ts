export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message?: string;
  isDemoFallback?: boolean;
}

/**
 * CareBridge Frontend API Client
 * Aligns with Laptop 2's Standard API Contract ({ success, data, message }).
 * Automatically falls back to clearly marked DEMO data when backend route handlers are not yet deployed.
 */
export async function apiRequestWithFallback<T>(
  endpoint: string,
  fallbackData: () => T,
  options?: RequestInit
): Promise<ApiEnvelope<T>> {
  try {
    const res = await fetch(endpoint, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers ?? {}),
      },
    });
    if (res.ok) {
      const json = (await res.json()) as Partial<ApiEnvelope<T>>;
      if (json && json.success && json.data !== undefined) {
        return {
          success: true,
          data: json.data,
          message: json.message,
          isDemoFallback: false,
        };
      }
    }
  } catch {
    // Backend route not yet mounted; gracefully use demo adapter.
  }

  return {
    success: true,
    data: fallbackData(),
    message: "Demo mode active (awaiting backend API connection)",
    isDemoFallback: true,
  };
}

