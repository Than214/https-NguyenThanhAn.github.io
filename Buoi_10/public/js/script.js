//Lấy giá trị thuộc tính placeholder của #weight, xuất ra #result
//B 1: Lấy thành phần #weight, #result
const w = document.querySelector("#weight");
const result = document.querySelector("#result");
//b 2: Xuat ra gia tri thuoc tinh placeholder của #weight ra #result
result.innerHTML = w.getAttribute("placeholder");

//thay đổi giá trị thuộc tính type của #height bang "text"
//B 1: lấy thành phần #hegiht
const h = document.querySelector("#height");
//B 2: Thay đổi giá trị
h.setAttribute("type", "text");

//Khi click chuột lên button, xem được password
//B 1: Lấy thành phần button và password
const button = document.querySelector("#btn-password");
const password = document.querySelector("#password");
//B 2: Bắt sự kiện
button.addEventListener("click", () => {
    //B 3: xử lý
    if (passwordInput.getAttribute("type") === "password") {
        passwordInput.setAttribute("type", "text");
        btnPassword.textContent = "Ẩn password";
    } else {
        passwordInput.setAttribute("type", "password");
        btnPassword.textContent = "Xem password";
    }
})

//Khi click chuột lên #resuIt, nd của #resuIt sẽ co
//Nền màu vàng, chữ đỏ, chữ canh giữa, in đậm, padding y 15px, font size 18pt
//B 1: Lấy thành phần #réuIt
const result = document.querySelector("#result");

// B 2: Bắt sự kiện click để bật/tắt class
result.addEventListener("click", () => {
    result.classList.toggle("myStyle");
});

//khi click chuột lên button thay đổi chế độ dark mode
        const btndark = document.querySelector("#btn-dark")
        btndark.addEventListener("click", ()=>{
            document.body.classList.toggle("darkmode")
        })
