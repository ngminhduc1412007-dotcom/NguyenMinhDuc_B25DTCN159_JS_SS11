let students = [];
// Chức năng 1: Thêm sinh viên
function createStudent() {
    let id = Number(prompt("Nhập ID:"));
    if (!Number.isInteger(id) || id <= 0) {
        alert("ID phải là số nguyên dương!");
        return;
    }
    let isDuplicate = students.some(function(student) {
        return student.id === id;
    });
    if (isDuplicate) {
        alert("ID đã tồn tại!");
        return;
    }
    let name = prompt("Nhập tên:");
    if (!name || name.trim() === "") {
        alert("Tên không được để trống!");
        return;
    }
    let age = Number(prompt("Nhập tuổi:"));
    if (!Number.isInteger(age) || age <= 0) {
        alert("Tuổi phải là số nguyên dương!");
        return;
    }
    let gpa = Number(prompt("Nhập GPA:"));
    if (isNaN(gpa) || gpa < 0 || gpa > 10) {
        alert("GPA phải từ 0 đến 10!");
        return;
    }
    let status = prompt("Nhập trạng thái (active/inactive):");
    if (status !== "active" && status !== "inactive") {
        alert("Trạng thái chỉ được nhập 'active' hoặc 'inactive'!");
        return;
    }
    let student = {
        id: id,
        name: name,
        age: age,
        gpa: gpa,
        status: status
    };
    students.push(student);
    alert("Thêm sinh viên thành công!");
}

// Chức năng 2: Xem danh sách sinh viên
function readAllStudents() {
    if (students.length === 0) {
        alert("Danh sách rỗng!");
        return;
    }
    let result = "===== DANH SÁCH SINH VIÊN =====\n";
    students.forEach(function(student) {
        result +=
            "ID: " + student.id + "\n" +
            "Tên: " + student.name + "\n" +
            "Tuổi: " + student.age + "\n" +
            "GPA: " + student.gpa + "\n" +
            "Trạng thái: " + student.status + "\n" +
            "----------------------\n";
    });
    alert(result);
}

// Chức năng 3: Lọc sinh viên học bổng
function filterScholarship() {
    if (students.length === 0) {
        alert("Danh sách rỗng!");
        return;
    }
    let list = students.filter(function(student) {
        return student.gpa > 8;
    });
    if (list.length === 0) {
        alert("Không có sinh viên đủ điều kiện học bổng!");
        return;
    }
    let result = "===== SINH VIÊN HỌC BỔNG =====\n";
    list.forEach(function(student) {
        result += student.name + " - GPA: " + student.gpa + "\n";
    });
    alert(result);
}

// Chức năng 4: Cập nhật thông tin sinh viên
function updateStudent() {
    if (students.length === 0) {
        alert("Danh sách rỗng!");
        return;
    }
    let id = Number(prompt("Nhập ID cần cập nhật:"));
    if (!Number.isInteger(id)) {
        alert("ID không hợp lệ!");
        return;
    }
    let student = students.find(function(student) {
        return student.id === id;
    });
    if (!student) {
        alert("Không tìm thấy ID!");
        return;
    }
    let newName = prompt("Nhập tên mới:");
    if (!newName || newName.trim() === "") {
        alert("Tên không hợp lệ!");
        return;
    }
    let newGpa = Number(prompt("Nhập GPA mới:"));
    if (isNaN(newGpa) || newGpa < 0 || newGpa > 10) {
        alert("GPA phải từ 0 đến 10!");
        return;
    }
    let newStatus = prompt("Nhập trạng thái mới (active/inactive):");
    if (newStatus !== "active" && newStatus !== "inactive") {
        alert("Trạng thái không hợp lệ!");
        return;
    }
    student.name = newName;
    student.gpa = newGpa;
    student.status = newStatus;
    alert("Cập nhật thành công!");
}

// Chức năng 5: Xóa sinh viên
function deleteStudent() {
    if (students.length === 0) {
        alert("Danh sách rỗng!");
        return;
    }
    let id = Number(prompt("Nhập ID cần xóa:"));
    if (!Number.isInteger(id)) {
        alert("ID không hợp lệ!");
        return;
    }
    let newList = students.filter(function(student) {
        return student.id !== id;
    });
    if (newList.length === students.length) {
        alert("Không tìm thấy ID!");
    } else {
        students = newList;
        alert("Xóa thành công!");
    }
}

// Chức năng 6: Kiểm tra tuân thủ
function complianceVerify() {
    if (students.length === 0) {
        alert("Danh sách rỗng!");
        return;
    }
    let hasUnder18 = students.some(function(student) {
        return student.age < 18;
    });
    let allActive = students.every(function(student) {
        return student.status === "active";
    });
    alert(
        "Có sinh viên dưới 18 tuổi: " + hasUnder18 +
        "\nTất cả sinh viên đều active: " + allActive
    );
}

// Chức năng 7: Thống kê học tập
function academicStats() {
    if (students.length === 0) {
        alert("Danh sách rỗng!");
        return;
    }
    let total = students.reduce(function(sum, student) {
        return sum + student.gpa;
    }, 0);
    let average = total / students.length;
    alert("GPA trung bình: " + average.toFixed(2));
}

// Chức năng 8: Chuẩn hóa dữ liệu (In hoa tên)
function dataNormalization() {
    if (students.length === 0) {
        alert("Danh sách rỗng!");
        return;
    }
    let newList = students.map(function(student) {
        return {
            id: student.id,
            name: student.name.toUpperCase(),
            age: student.age,
            gpa: student.gpa,
            status: student.status
        };
    });
    let result = "===== DANH SÁCH IN HOA =====\n";
    newList.forEach(function(student) {
        result += student.name + "\n";
    });
    alert(result);
}
// Menu điều khiển
while (true) {
    let choice = prompt(
        `===== STUDENT MANAGEMENT =====
1. Create Student
2. Read All Students
3. Filter Scholarship
4. Update Student
5. Delete Student
6. Compliance Verify
7. Academic Statistics
8. Data Normalization
0. Exit
Chọn chức năng:`
    );
    if (choice === null) {
        break;
    }
    choice = Number(choice);
    if (isNaN(choice)) {
        alert("Vui lòng nhập số!");
        continue;
    }
    switch (choice) {
        case 1:
            createStudent();
            break;
        case 2:
            readAllStudents();
            break;
        case 3:
            filterScholarship();
            break;
        case 4:
            updateStudent();
            break;
        case 5:
            deleteStudent();
            break;
        case 6:
            complianceVerify();
            break;
        case 7:
            academicStats();
            break;
        case 8:
            dataNormalization();
            break;
        case 0:
            alert("Thoát chương trình!");
            break;
        default:
            alert("Lựa chọn không hợp lệ!");
    }
    if (choice === 0) {
        break;
    }
}