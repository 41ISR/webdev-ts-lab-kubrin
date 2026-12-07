type OrderStatus =
    | "new"
    | "cooking"
    | "delivering"
    | "done"
    | "cancelled";

function statusLabel(status: OrderStatus): string {
    switch (status) {
        case "new":
            return "Новый";
        case "cooking":
            return "Готовится";
        case "delivering":
            return "В доставке";
        case "done":
            return "Завершён";
        case "cancelled":
            return "Отменён";
    }
}

console.log(statusLabel("new"));
console.log(statusLabel("cooking"));
console.log(statusLabel("delivering"));
console.log(statusLabel("done"));
console.log(statusLabel("cancelled"));
