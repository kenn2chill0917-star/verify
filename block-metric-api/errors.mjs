export class HttpError extends Error {
  constructor(status, code, message, details = null) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function toErrorBody(err) {
  if (err instanceof HttpError) {
    return {
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
      },
    };
  }

  return {
    error: {
      code: "internal_error",
      message: "Internal server error",
      details: null,
    },
  };
}
