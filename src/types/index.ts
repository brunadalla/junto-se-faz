export interface Book {
  id: string
  title: string
  author: string
  price: number
}

export type PaymentStatus =
  | "pending"
  | "approved"
  | "declined"
  | "failed"
  | "cancelled"
  | "demo_success"
  | "demo_declined"
  | "demo_failed"
  | "demo_cancelled"

export interface Payment {
  id: string
  status: PaymentStatus
  amount?: number
  pix_code?: string
}
