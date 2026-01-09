/**
 * User service for CRUD operations
 * Interacts with JSONPlaceholder API
 */

import { apiCall } from "./api";
import type { User, UserFormData } from "@/types/user";

export const fetchUsers = async (): Promise<User[]> => {
  return await apiCall<User[]>("/users");
};

export const createUser = async (userData: UserFormData): Promise<User> => {
  const newUser = {
    name: userData.name,
    username: userData.username,
    email: userData.email,
    phone: userData.phone,
    website: userData.website,
    address: {
      street: userData.street,
      suite: "",
      city: userData.city,
      zipcode: "",
      geo: { lat: "0", lng: "0" },
    },
    company: {
      name: userData.companyName,
      catchPhrase: "",
      bs: "",
    },
  };

  return await apiCall<User>("/users", {
    method: "POST",
    body: JSON.stringify(newUser),
  });
};

export const updateUser = async (
  id: number,
  userData: Partial<UserFormData>
): Promise<User> => {
  const updateData: Partial<{
    name?: string;
    username?: string;
    email?: string;
    phone?: string;
    website?: string;
    address?: { street: string; city: string };
    company?: { name: string };
  }> = {
    name: userData.name,
    username: userData.username,
    email: userData.email,
    phone: userData.phone,
    website: userData.website,
  };

  if (userData.street || userData.city) {
    updateData.address = {
      street: userData.street || "",
      city: userData.city || "",
    };
  }

  if (userData.companyName) {
    updateData.company = {
      name: userData.companyName,
    };
  }

  return await apiCall<User>(`/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify(updateData),
  });
};

export const deleteUser = async (id: number): Promise<void> => {
  await apiCall<void>(`/users/${id}`, {
    method: "DELETE",
  });
};
