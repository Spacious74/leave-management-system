export interface IUser extends Document {
  fullName: string;
  email: string;
  password: string;
  role: "employee" | "manager" | "hr";
}