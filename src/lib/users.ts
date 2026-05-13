import type { DashboardStats, User, UserSortKey, UserFilters } from "@/types/user";

export function getFullName(user: Pick<User, "firstName" | "lastName">): string {
  return `${user.firstName} ${user.lastName}`;
}

export function buildDashboardStats(users: User[]): DashboardStats {
  if (users.length === 0) {
    return {
      totalUsers: 0,
      averageAge: 0,
      departmentsCount: 0,
      statesCount: 0
    };
  }

  const ageSum = users.reduce((sum, user) => sum + user.age, 0);

  return {
    totalUsers: users.length,
    averageAge: Math.round(ageSum / users.length),
    departmentsCount: new Set(users.map((user) => user.company.department)).size,
    statesCount: new Set(users.map((user) => user.address.state)).size
  };
}

export function getDepartments(users: User[]): string[] {
  return Array.from(new Set(users.map((user) => user.company.department))).sort((a, b) =>
    a.localeCompare(b)
  );
}

export function filterUsers(users: User[], filters: UserFilters): User[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return users.filter((user) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [
        getFullName(user),
        user.email,
        user.phone,
        user.company.name,
        user.company.department,
        user.company.title,
        user.address.city,
        user.address.state
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

    const matchesDepartment =
      filters.department === "all" || user.company.department === filters.department;
    const matchesRole = filters.role === "all" || user.role === filters.role;

    return matchesQuery && matchesDepartment && matchesRole;
  });
}

export function sortUsers(users: User[], sortKey: UserSortKey): User[] {
  return [...users].sort((left, right) => {
    if (sortKey === "age") {
      return left.age - right.age;
    }

    const leftValue = getSortValue(left, sortKey);
    const rightValue = getSortValue(right, sortKey);

    return leftValue.localeCompare(rightValue);
  });
}

function getSortValue(user: User, sortKey: Exclude<UserSortKey, "age">): string {
  const sortValues = {
    name: getFullName(user),
    department: user.company.department,
    company: user.company.name
  };

  return sortValues[sortKey];
}
