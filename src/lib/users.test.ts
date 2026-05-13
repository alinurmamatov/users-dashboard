import { describe, expect, it } from "vitest";
import { buildDashboardStats, filterUsers, sortUsers } from "./users";
import type { User } from "@/types/user";

const baseUser: User = {
  id: 1,
  firstName: "Ada",
  lastName: "Lovelace",
  maidenName: "",
  age: 36,
  gender: "female",
  email: "ada@example.com",
  phone: "+1 555 000",
  username: "ada",
  birthDate: "1989-12-10",
  image: "https://dummyjson.com/icon/ada/128",
  bloodGroup: "O+",
  height: 170,
  weight: 60,
  eyeColor: "Brown",
  hair: {
    color: "Brown",
    type: "Curly"
  },
  address: {
    address: "1 Logic St",
    city: "London",
    state: "England",
    stateCode: "ENG",
    postalCode: "10000",
    country: "United Kingdom"
  },
  company: {
    department: "Engineering",
    name: "Analytical Engines",
    title: "Principal Engineer",
    address: {
      city: "London",
      state: "England",
      country: "United Kingdom"
    }
  },
  university: "University of London",
  role: "admin"
};

const users: User[] = [
  baseUser,
  {
    ...baseUser,
    id: 2,
    firstName: "Grace",
    lastName: "Hopper",
    age: 85,
    email: "grace@example.com",
    company: {
      ...baseUser.company,
      department: "Operations",
      name: "Compilers Inc",
      title: "Director"
    },
    address: {
      ...baseUser.address,
      state: "New York"
    },
    role: "user"
  }
];

describe("users dashboard utilities", () => {
  it("builds aggregate stats from the users list", () => {
    expect(buildDashboardStats(users)).toEqual({
      totalUsers: 2,
      averageAge: 61,
      departmentsCount: 2,
      statesCount: 2
    });
  });

  it("filters by query, department, and role together", () => {
    expect(
      filterUsers(users, {
        query: "compilers",
        department: "Operations",
        role: "user"
      })
    ).toHaveLength(1);
  });

  it("sorts users by age without mutating the original list", () => {
    const sorted = sortUsers(users, "age");

    expect(sorted.map((user) => user.firstName)).toEqual(["Ada", "Grace"]);
    expect(users.map((user) => user.firstName)).toEqual(["Ada", "Grace"]);
  });
});
