const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface InquiryData {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  customService?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  count?: number;
}

export async function submitInquiry(data: InquiryData): Promise<ApiResponse<any>> {
  const res = await fetch(`${API_URL}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.message || "Something went wrong");
  }

  return json;
}

export async function getInquiries(): Promise<ApiResponse<any[]>> {
  const res = await fetch(`${API_URL}/api/inquiries`);
  return res.json();
}
