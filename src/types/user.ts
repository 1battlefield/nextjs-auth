export type UserStatus = "active" | "inactive" | "banned";
 
export interface User {
  id: string;
  idGoogle?: string;
  idFacebook?: string;
  email: string;
  status: UserStatus;
  avatar?: string;
  fullName: string;
  firstName: string;
  lastName: string;
}