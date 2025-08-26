import {
  Permit,
  PermitDTO,
  Attachment,
  LoginRequest,
  LoginResponse,
  User,
} from "@/types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

class ApiService {
  private token: string | null = null;

  setToken(token: string) {
    this.token = token;
    if (typeof window !== "undefined") {
      localStorage.setItem("token", token);
    }
  }

  getToken(): string | null {
    if (!this.token && typeof window !== "undefined") {
      this.token = localStorage.getItem("token");
    }
    return this.token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  clearToken() {
    this.token = null;
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
    }
  }

  // Auth endpoints (disabled - no security)
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    // Mock login response for development
    return {
      token: "mock-token",
      user: {
        id: 1,
        username: credentials.username,
        email: "user@example.com",
        roles: ["USER"],
      },
    };
  }

  async getCurrentUser(): Promise<User> {
    // Mock user for development
    return {
      id: 1,
      username: "admin",
      email: "admin@example.com",
      roles: ["ADMIN"],
    };
  }

  // Permit endpoints
  async createPermit(permit: PermitDTO): Promise<Permit> {
    return this.request<Permit>("/permits", {
      method: "POST",
      body: JSON.stringify(permit),
    });
  }

  async getMyPermits(): Promise<Permit[]> {
    return this.request<Permit[]>("/permits/mine");
  }

  async getPermit(id: number): Promise<Permit> {
    return this.request<Permit>(`/permits/${id}`);
  }

  async updatePermit(id: number, permit: PermitDTO): Promise<Permit> {
    return this.request<Permit>(`/permits/${id}`, {
      method: "PUT",
      body: JSON.stringify(permit),
    });
  }

  // Attachment endpoints
  async uploadAttachments(permitId: number, files: File[]): Promise<void> {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });

    const response = await fetch(
      `${API_BASE_URL}/permits/${permitId}/attachments`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error("Upload failed");
    }
  }

  async getAttachments(permitId: number): Promise<Attachment[]> {
    return this.request<Attachment[]>(`/permits/${permitId}/attachments`);
  }

  async downloadAttachment(attachmentId: number): Promise<Blob> {
    const response = await fetch(
      `${API_BASE_URL}/attachments/${attachmentId}/download`
    );

    if (!response.ok) {
      throw new Error("Download failed");
    }

    return response.blob();
  }

  // Admin endpoints (disabled - no security)
  async getAllPermits(): Promise<Permit[]> {
    return this.request<Permit[]>("/permits");
  }

  async updatePermitStatus(
    permitId: number,
    status: string,
    comment?: string
  ): Promise<Permit> {
    return this.request<Permit>(`/permits/${permitId}`, {
      method: "PUT",
      body: JSON.stringify({ status, comment }),
    });
  }
}

export const apiService = new ApiService();
