export type Role = "student" | "staff";

export type Resource = {
  id: string;
  name: string;
  location: string;
  capacity: number;
  available: boolean;
  opensAt: string;
  closesAt: string;
};

export type BookingStatus = "pending" | "approved" | "completed";

export type BookingInput = { resourceId: string; date: string; startTime: string; endTime: string };

export type Booking = BookingInput & {
  id: string;
  resourceName: string;
  username: string;
  status: BookingStatus;
  createdAt: string;
};

export type PageMeta = { page: number; limit: number; total: number; totalPages: number };
