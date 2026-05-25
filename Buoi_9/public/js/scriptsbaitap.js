const calculateBMI = (weight, height) => {
    if (height < 0) return "Chiều cao phải lớn hơn 0"
    let bmi = weight / (height * height);
    bmi = bmi.toFixed(1);

    let nhanXet = "";
    if (bmi < 18.5) {
        nhanXet = "Gầy";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        nhanXet = "Bình thường";
    } else {
        nhanXet = "Thừa cân";
    }

    return `Kết quả: ${bmi} - Nhận xét: ${nhanXet}`;
};

const btnBMI = document.querySelector("section.hw-item button");
const resultP = document.querySelector("#result-bmi");

if (btnBMI) {
    btnBMI.addEventListener("click", () => {
        // Lấy giá trị từ 2 ô input
        const w = parseFloat(document.querySelector("#weight").value);
        const h = parseFloat(document.querySelector("#height").value);

        // Kiểm tra xem người dùng đã nhập đủ chưa
        if (isNaN(w) || isNaN(h)) {
            resultP.innerText = "Vui lòng nhập đầy đủ cân nặng và chiều cao!";
            resultP.style.color = "red";
        } else {
            // Gọi hàm và hiển thị kết quả
            resultP.innerText = calculateBMI(w, h);
            resultP.style.color = "black";
        }
    });
}

