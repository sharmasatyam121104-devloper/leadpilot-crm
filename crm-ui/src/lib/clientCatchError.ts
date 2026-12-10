import axios from "axios";

interface ApiErrorResponse {
  message?: string;
  error?: string;
}

const clientCatchError = (error: unknown): string => {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return (
      error.response?.data?.message ??
      error.response?.data?.error ??
      error.response?.statusText ??
      "Server error"
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Internal server error";
};

export default clientCatchError;
