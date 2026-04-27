export const parseId = (id: string | string[]): string => {
  if (Array.isArray(id)) {
    throw new Error("Invalid ID: expected a single string value");
  }
  return id;
};
