export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public field?: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function json(data: unknown, init?: ResponseInit) {
  return Response.json(data, { status: 200, ...init });
}

export function errorJson(message: string, status = 400, field?: string) {
  return Response.json({ error: message, field }, { status });
}
