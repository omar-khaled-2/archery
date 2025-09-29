export type BaseUserDto = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
};

export type UserDto = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  isAdmin: boolean;
};
