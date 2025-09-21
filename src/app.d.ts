declare global {
  namespace App {
    interface Locals {
      user: {
        id: number;
        email: string;
      } | null;
      sessionToken: string | null;
    }

    interface PageData {
      user: {
        id: number;
        email: string;
      } | null;
    }
  }
}

export {};
