export const exportToCSV = (transactions) => {
  if (!transactions || transactions.length === 0) return;

  // 1. Build CSV header
  const headers = ["Date", "Type", "Category", "Amount"];
  
  // 2. Map transactions to CSV rows
  const rows = transactions.map((t) => [
    new Date(t.date).toLocaleDateString(),
    t.type,
    t.category,
    t.amount,
  ]);

  // 3. Combine header + rows
  const csvContent = [
    headers.join(","), // header row
    ...rows.map((row) => row.join(",")), // data rows
  ].join("\n");

  // 4. Create blob and download
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "transactions.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}