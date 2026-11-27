export const cursor = (page: number, size: number) => {
  return { skip: (Math.max(page, 1) - 1) * size, take: size };
};
