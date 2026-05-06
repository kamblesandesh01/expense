import {
  AuthResponse,
  AuthUser,
  Expense,
  ExpenseInput,
  LoginRequest,
  SignupRequest,
} from "@shared/api";

const TOKEN_STORAGE_KEY = "expense_spy_token";
const USER_STORAGE_KEY = "expense_spy_user";

export const getStoredToken = () => localStorage.getItem(TOKEN_STORAGE_KEY);
export const setStoredToken = (token: string) =>
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
export const clearStoredToken = () => localStorage.removeItem(TOKEN_STORAGE_KEY);

export const getStoredUser = (): AuthUser | null => {
  const raw = localStorage.getItem(USER_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
};

export const setStoredUser = (user: AuthUser) =>
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
export const clearStoredUser = () => localStorage.removeItem(USER_STORAGE_KEY);

async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json");
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(path, { ...init, headers });
  if (!response.ok) {
    let message = "Request failed";
    try {
      const data = (await response.json()) as { message?: string };
      if (data?.message) message = data.message;
    } catch {
      // noop
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export const loginApi = (payload: LoginRequest) =>
  apiRequest<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const signupApi = (payload: SignupRequest) =>
  apiRequest<AuthResponse>("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const getMeApi = () =>
  apiRequest<{ user: AuthUser }>("/api/auth/me", {
    method: "GET",
  });

export const listExpensesApi = () =>
  apiRequest<{ expenses: Expense[] }>("/api/expenses", {
    method: "GET",
  });

export const createExpenseApi = (payload: ExpenseInput) =>
  apiRequest<{ expense: Expense }>("/api/expenses", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateExpenseApi = (id: string, payload: ExpenseInput) =>
  apiRequest<{ expense: Expense }>(`/api/expenses/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });

export const deleteExpenseApi = (id: string) =>
  apiRequest<void>(`/api/expenses/${id}`, { method: "DELETE" });
