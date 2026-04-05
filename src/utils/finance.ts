export function currency(amount: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
    amount
  );
}

export function tooltipCurrency(value: string | number | readonly (string | number)[] | undefined) {
  if (typeof value === "number") return currency(value);
  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isNaN(parsed) ? value : currency(parsed);
  }
  if (Array.isArray(value) && typeof value[0] === "number") return currency(value[0]);
  return currency(0);
}

export function monthLabel(isoDate: string) {
  return new Date(isoDate).toLocaleDateString("en-US", { month: "short" });
}

export function csvEscape(value: string | number) {
  const str = String(value);
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

export function downloadFile(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

