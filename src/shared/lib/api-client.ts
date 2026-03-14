const BASE_URL = "https://api.serengeti.sh/api/v1";

interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>;
}

interface ApiError extends Error {
  status: number;
  statusText: string;
}

async function getAuthToken(): Promise<string | null> {
  // In browser environment, get token from localStorage or cookies
  if (typeof window !== "undefined") {
    return localStorage.getItem("auth_token");
  }
  return null;
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error: ApiError = new Error(
      `API Error: ${response.status} ${response.statusText}`,
    ) as ApiError;
    error.status = response.status;
    error.statusText = response.statusText;

    try {
      const body = await response.json();
      error.message = body.message || error.message;
    } catch {
      // Response body is not JSON
    }

    throw error;
  }

  // Handle empty responses (204 No Content)
  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

function buildUrl(
  url: string,
  params?: Record<string, string | number | boolean | undefined>,
): string {
  const fullUrl = url.startsWith("http") ? url : `${BASE_URL}${url}`;

  if (!params) return fullUrl;

  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      searchParams.append(key, String(value));
    }
  }

  const separator = fullUrl.includes("?") ? "&" : "?";
  return searchParams.size > 0
    ? `${fullUrl}${separator}${searchParams.toString()}`
    : fullUrl;
}

export async function apiClient<T>(
  url: string,
  options: RequestOptions = {},
): Promise<T> {
  const { params, headers: customHeaders, ...restOptions } = options;

  const token = await getAuthToken();
  const finalUrl = buildUrl(url, params);

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(customHeaders as Record<string, string>),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(finalUrl, {
    ...restOptions,
    headers,
  });

  return handleResponse<T>(response);
}

export default apiClient;
