export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface AppState {
  users: User[];
}

export const initialState: AppState = {
  users: []
};
