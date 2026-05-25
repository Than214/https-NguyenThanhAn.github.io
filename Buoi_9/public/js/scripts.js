const TDC = "Trường cao đẳng công nghệ thủ đức";
let sv1 = "Nguyễn Văn C";
console.log(`Sinh viên ${sv1} học ở ${TDC}`)

//func tion
function sum(a,b){
    return a + b;
}

//func tion expnession
let sum1 = function (a,b) {
    return a + b;
}

//arrow function
let sum2 = (a, b) => a + b;

let s = sum2(3, 5);
console.log(`Tổng của 3 và 5 là ${s}`)

//Viết hàm tính tuổi
var today = new Date();
var namHienTai = today.getFullYear();
var namSinh = 2000;
var tuoi = namHienTai - namSinh;
console.log("Tuổi của bạn là: " + tuoi);

var ngaySinh = new Date('2000-05-20'); // Định dạng YYYY-MM-DD
var tuoiChinhXac = today.getFullYear() - ngaySinh.getFullYear();
var m = today.getMonth() - ngaySinh.getMonth();
// Nếu chưa đến tháng sinh hoặc cùng tháng nhưng chưa đến ngày sinh thì trừ đi 1 tuổi
if (m < 0 || (m === 0 && today.getDate() < ngaySinh.getDate())) {
    tuoiChinhXac--;
}
console.log(`Tuổi chưa đến tháng sinh${tuoiChinhXac}`)

var ngay = today.getDate();
var thang = today.getMonth() + 1; // Cộng 1 vì tháng bắt đầu từ 0
var nam = today.getFullYear();
// Tạo chuỗi định dạng dd-mm-yyyy
var chuoiNgayThang = ngay + '-' + thang + '-' + nam;
// Gán vào HTML
document.getElementById("hien-thi-ngay").innerText = chuoiNgayThang;

//
let fruit = ['Appla', 'Orange', 'Mange']
fruit.forEach((item) => {
    console.log(item);
});

//
const l1 = document.querySelector("#l1");
if (l1) {
    l1.addEventListener("click", () => {
        console.log("Bạn vừa click vào List 3");
        l1.style.color = "red"; // Đổi màu để dễ nhận biết
    });
}

// Xử lý sự kiện click cho l2
const l2 = document.querySelector("#l2");
if (l2) {
    l2.addEventListener("dblclick", () => {
        console.log(l2.innerHTML);
        l2.style.fontWeight = "bold";
    });
}l