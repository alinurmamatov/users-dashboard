export type UserRole = "admin" | "moderator" | "user";

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: "male" | "female";
  email: string;
  phone: string;
  username: string;
  birthDate: string;
  image: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: {
    color: string;
    type: string;
  };
  address: {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    country: string;
  };
  company: {
    department: string;
    name: string;
    title: string;
    address: {
      city: string;
      state: string;
      country: string;
    };
  };
  university: string;
  role: UserRole;
};

export type UsersResponse = {
  users: User[];
  total: number;
  skip: number;
  limit: number;
};

export type DashboardStats = {
  totalUsers: number;
  averageAge: number;
  departmentsCount: number;
  statesCount: number;
};

export type UserSortKey = "name" | "age" | "department" | "company";

export type UserFilters = {
  query: string;
  department: string;
  role: "all" | UserRole;
};