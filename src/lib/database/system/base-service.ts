import { prisma } from "./db";

export abstract class BaseService<TData = unknown, TResult = unknown> {
  protected database = prisma;

  protected abstract transaction(data?: TData): Promise<TResult>;

  async call(data?: TData): Promise<TResult> {
    return this.transaction(data);
  }
}
