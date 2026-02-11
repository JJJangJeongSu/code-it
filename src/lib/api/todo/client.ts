import type {
  CreateTodoItemDto,
  TodoItem,
  TodoListItem,
  UpdateTodoItemDto,
  UploadImageResponse,
} from "./types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_TODO_API_BASE_URL ?? "https://assignment-todolist-api.vercel.app";
const TENANT_ID = process.env.NEXT_PUBLIC_TODO_TENANT_ID ?? "default";

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: "no-store",
    ...init,
    headers: {
      ...(init?.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    let message = `API 요청 실패 (${response.status})`;
    try {
      const payload = await response.json();
      if (payload && typeof payload === "object" && "message" in payload) {
        const msg = payload.message;
        message = Array.isArray(msg) ? msg.join(", ") : String(msg);
      }
    } catch {
      // ignore parse errors and use default message
    }
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

function route(path: string) {
  return `/api/${TENANT_ID}${path}`;
}

export async function getTodoItems(params?: { page?: number; pageSize?: number }) {
  const query = new URLSearchParams();
  if (params?.page) query.set("page", String(params.page));
  if (params?.pageSize) query.set("pageSize", String(params.pageSize));
  const suffix = query.toString() ? `?${query}` : "";
  return requestJson<TodoListItem[]>(route(`/items${suffix}`));
}

export async function createTodoItem(input: CreateTodoItemDto) {
  return requestJson<TodoItem>(route("/items"), {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function getTodoItem(itemId: number) {
  return requestJson<TodoItem>(route(`/items/${itemId}`));
}

export async function updateTodoItem(itemId: number, input: UpdateTodoItemDto) {
  return requestJson<TodoItem>(route(`/items/${itemId}`), {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function deleteTodoItem(itemId: number) {
  return requestJson<{ message: string }>(route(`/items/${itemId}`), {
    method: "DELETE",
  });
}

export async function uploadTodoImage(file: File) {
  const formData = new FormData();
  formData.append("image", file);

  return requestJson<UploadImageResponse>(route("/images/upload"), {
    method: "POST",
    body: formData,
  });
}

