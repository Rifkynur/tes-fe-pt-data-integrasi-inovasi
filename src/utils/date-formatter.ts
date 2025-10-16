// utils/formatDate.ts
export const formatDate = (input: Date | string): string => {
  const date = new Date(input);

  // Pastikan tanggal valid
  if (isNaN(date.getTime())) return "Tanggal tidak valid";

  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  };

  // Format dalam bahasa Indonesia
  return new Intl.DateTimeFormat("id-ID", options).format(date);
};
