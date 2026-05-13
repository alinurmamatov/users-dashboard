import type { UsersResponse } from "@/types/user";

const USERS_API_URL = "https://dummyjson.com/users?limit=100";

export async function getUsers(): Promise<UsersResponse> {
  const response = await fetch(USERS_API_URL, {
    next: {
      revalidate: 300
    }
  });

  if (!response.ok) {
    throw new Error(`DummyJSON users request failed with ${response.status}`);
  }

  return response.json() as Promise<UsersResponse>;
}
