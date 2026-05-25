// ==========================================
// BÀI 1: DANH SÁCH SINH VIÊN
// ==========================================
// Giả định một mảng danh sách sinh viên ban đầu
const students = ["Nguyễn Văn A", "Trần Thị B", "Lê Hoàng C", "Phạm Minh D"];

const studentList = document.getElementById("student-list");

// Duyệt qua mảng và thêm vào thẻ ul
students.forEach(student => {
    const li = document.createElement("li");
    li.textContent = student;
    studentList.appendChild(li);
});


// ==========================================
// BÀI 2: THAY ĐỔI KÍCH THƯỚC
// ==========================================
const content = document.getElementById("content");
const btnUp = document.getElementById("btn-up");
const btnDown = document.getElementById("btn-down");

// Khởi tạo kích thước chữ ban đầu (đơn vị pixel)
let currentFontSize = 16; 

btnUp.addEventListener("click", () => {
    currentFontSize += 2; // Tăng kích thước thêm 2px
    content.style.fontSize = currentFontSize + "px";
});

btnDown.addEventListener("click", () => {
    // Giới hạn không cho chữ quá nhỏ (tối thiểu 10px)
    if (currentFontSize > 10) {
        currentFontSize -= 2; // Giảm kích thước đi 2px
        content.style.fontSize = currentFontSize + "px";
    }
});


// ==========================================
// BÀI 3: KIỂM TRA MẬT KHẨU
// ==========================================
const pwdInput = document.getElementById("pwd");
const msg = document.getElementById("msg");

pwdInput.addEventListener("input", (e) => {
    const passwordLength = e.target.value.length;
    msg.textContent = `Độ dài mật khẩu: ${passwordLength}`;
    
    // Thêm một chút trực quan: đổi màu chữ dựa trên độ dài
    if (passwordLength === 0) {
        msg.style.color = "black";
    } else if (passwordLength < 6) {
        msg.textContent += " (Quá ngắn - Yếu)";
        msg.style.color = "red";
    } else if (passwordLength <= 12) {
        msg.textContent += " (Vừa phải)";
        msg.style.color = "orange";
    } else {
        msg.textContent += " (Mạnh)";
        msg.style.color = "green";
    }
});


// ==========================================
// BÀI 4: ALBUM ẢNH
// ==========================================
const mainImg = document.getElementById("main-img");
const thumbnails = document.querySelectorAll(".thumbnails .thumb");

thumbnails.forEach(thumb => {
    thumb.addEventListener("click", function() {
        // 1. Thay đổi thuộc tính src của ảnh chính bằng src của ảnh nhỏ được click
        mainImg.src = this.src;
        mainImg.alt = this.alt;

        // 2. Xóa class 'active' ở ảnh nhỏ đang có sẵn
        const currentActive = document.querySelector(".thumbnails .thumb.active");
        if (currentActive) {
            currentActive.classList.remove("active");
        }

        // 3. Thêm class 'active' vào ảnh nhỏ vừa được click để tạo hiệu ứng viền/nổi bật
        this.classList.add("active");
    });
});