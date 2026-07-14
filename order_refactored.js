/**
 * HỆ THỐNG XỬ LÝ ĐƠN HÀNG - FOODBUG (REFACTORED CODE)
 * Áp dụng nguyên lý Single Responsibility Principle (SRP)
 */

// ==========================================
// THÀNH PHẦN 1: CÁC HÀM ĐƠN TRÁCH NHIỆM (MODULES)
// ==========================================

/**
 * 1. Validation → バリデーション (Xác thực dữ liệu)
 */
function validateOrder(order) {
    if (!order.items || order.items.length === 0) {
        return { isValid: false, message: "Đơn hàng rỗng!" };
    }
    if (!order.email || !order.email.includes("@")) {
        return { isValid: false, message: "Email không hợp lệ!" };
    }
    return { isValid: true };
}

/**
 * 2. Business Logic → ビジネスロジック (Tính toán kinh tế)
 */
function calculateTotal(items) {
    let total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    // Cộng thêm 10% thuế VAT
    return total * 1.1; 
}

/**
 * 3. Database Interaction → データベース操作 (Tương tác CSDL)
 */
function saveToDatabase(totalAmount) {
    let dbRecord = {
        orderId: Math.floor(Math.random() * 1000),
        amount: totalAmount,
        status: "PAID"
    };
    console.log(`[DB] Đã lưu đơn hàng ${dbRecord.orderId} vào CSDL.`);
    return dbRecord.orderId;
}

/**
 * 4. Notification → 通知 (Gửi thông báo)
 */
function sendReceiptEmail(email, totalAmount) {
    console.log(`[EMAIL] Đang gửi biên lai tới ${email}...`);
    console.log(`[EMAIL] Nội dung: Tổng tiền của bạn là ${totalAmount.toLocaleString()} VND.`);
}

// ==========================================
// THÀNH PHẦN 2: HÀM ĐIỀU PHỐI CHÍNH (ORCHESTRATOR)
// ==========================================
function processOrder(order) {
    console.log("\n--- Bắt đầu xử lý đơn hàng ---");

    // Bước 1: Xác thực
    const validation = validateOrder(order);
    if (!validation.isValid) {
        console.log(`[THẤT BẠI] ${validation.message}`);
        return { status: "FAILED", message: validation.message };
    }

    // Bước 2: Tính toán tiền
    const totalAmount = calculateTotal(order.items);

    // Bước 3: Lưu cơ sở dữ liệu
    const orderId = saveToDatabase(totalAmount);

    // Bước 4: Gửi Email thông báo
    sendReceiptEmail(order.email, totalAmount);

    return { status: "SUCCESS", orderId: orderId, total: totalAmount };
}

// ==========================================
// THÀNH PHẦN 3: KHU VỰC VẬN HÀNH & TEST REPORT
// ==========================================

console.log("===== KHU VỰC THỬ NGHIỆM HỆ THỐNG FOODBUG =====");

// Case 1: Đơn hàng hợp lệ (Valid order)
const validOrder = {
    email: "khachhang@gmail.com",
    items: [
        { name: "Pizza", price: 150000, quantity: 2 },
        { name: "Coca", price: 20000, quantity: 3 }
    ]
};
console.log("KẾT QUẢ CASE 1:", processOrder(validOrder));


// Case 2: Lỗi thiếu Email (Missing email)
const missingEmailOrder = {
    email: "khachhang_sai_format",
    items: [{ name: "Mì Ý", price: 90000, quantity: 1 }]
};
console.log("KẾT QUẢ CASE 2:", processOrder(missingEmailOrder));


// Case 3: Lỗi giỏ hàng trống (Empty cart)
const emptyCartOrder = {
    email: "test@gmail.com",
    items: []
};
console.log("KẾT QUẢ CASE 3:", processOrder(emptyCartOrder));