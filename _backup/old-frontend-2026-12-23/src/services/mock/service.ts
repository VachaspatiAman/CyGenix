export const mockDelay = (milliseconds = 300) =>
  new Promise<void>((resolve) => setTimeout(resolve, milliseconds));

export async function withMockLoading<T>(operation: () => T): Promise<T> {
  await mockDelay();
  return operation();
}
