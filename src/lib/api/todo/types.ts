export type TodoListItem = {
  id: number;
  name: string;
  isCompleted: boolean;
};

export type TodoItem = {
  id: number;
  tenantId: string;
  name: string;
  memo: string | null;
  imageUrl: string | null;
  isCompleted: boolean;
};

export type CreateTodoItemDto = {
  name: string;
};

export type UpdateTodoItemDto = {
  name?: string;
  memo?: string;
  imageUrl?: string;
  isCompleted?: boolean;
};

export type UploadImageResponse = {
  url: string;
};

