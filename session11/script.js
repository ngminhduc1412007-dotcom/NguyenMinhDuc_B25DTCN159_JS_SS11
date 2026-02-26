let students = [];
//Chức năng 1
function createStudent() {
    let id = Number(prompt("Nhập ID:"));
    let name = prompt("Nhập tên:");
    let age = Number(prompt("Nhập tuổi:"));
    let gpa = Number(prompt("Nhập GPA:"));
    let status = prompt("Nhập trạng thái (active/inactive):");
    // kiểm tra ID trùng
    let isDuplicate = students.some(function(student) {
        return student.id === id;
    });
    if (isDuplicate) {
        alert("ID đã tồn tại!");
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
//Chức năng 2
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
//Chức năng 3
function filterScholarship() {
    let list = students.filter(function(student) {
        return student.gpa > 8.0;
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
//Chức năng 4
function updateStudent() {
    let id = Number(prompt("Nhập ID cần cập nhật:"));
    let found = false;
    students.forEach(function(student) {
        if (student.id === id) {
            student.name = prompt("Nhập tên mới:");
            student.gpa = Number(prompt("Nhập GPA mới:"));
            found = true;
        }
    });
    if (found) {
        alert("Cập nhật thành công!");
    } else {
        alert("Không tìm thấy ID!");
    }
}
//Chức năng 5
function deleteStudent() {
    let id = Number(prompt("Nhập ID cần xóa:"));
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
//Chức năng 6
function complianceVerify() {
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
//Chức năng 7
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
//Chức năng 8
function dataNormalization() {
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
//Menu
let choice;
while (true) {
    choice = Number(prompt(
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
    ));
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