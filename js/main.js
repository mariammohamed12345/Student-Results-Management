
// Student Management System
// Task 3
// Created by: Mariam Mohamed

// 1. Create Student Class

class Student {

    // Private Fields
    #grades;
    #attendance;

    constructor(id, name, grades, attendance) {

        this.id = id;
        this.name = name;

        // Use Setters to protect data
        this.grades = grades;
        this.attendance = attendance;
    }

    // Grades Setter
    set grades(value) {

        if (!Array.isArray(value) || value.length === 0) {
            throw new Error("يجب إدخال درجات المواد");
        }

        for (let grade of value) {

            if (grade === "" || grade === null ||
                grade === undefined || !Number.isFinite(grade)) {
                throw new Error("يجب إدخال جميع الدرجات");
            }

            if (grade < 0 || grade > 100) {
                throw new Error("الدرجات يجب أن تكون بين 0 و 100");
            }
        }

        this.#grades = value;
    }

    // Grades Getter
    get grades() {
        return this.#grades;
    }

    // Attendance Setter
    set attendance(value) {

        if (value === "" || value === null ||
            value === undefined || !Number.isFinite(value)) {
            throw new Error("يجب إدخال نسبة الحضور");
        }

        if (value < 0 || value > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
        }

        this.#attendance = value;
    }

    // Attendance Getter
    get attendance() {
        return this.#attendance;
    }

    // Calculate Average
    calculateAverage() {

        const total = this.grades.reduce((sum, grade) => {
            return sum + grade;
        }, 0);

        return total / this.grades.length;
    }

    // Calculate Student Grade
    getGrade(average) {

        if (average >= 90) {
            return "A";
        } else if (average >= 80) {
            return "B";
        } else if (average >= 70) {
            return "C";
        } else if (average >= 60) {
            return "D";
        } else if (average >= 50) {
            return "E";
        } else {
            return "F";
        }
    }

    // Check Final Result
    getResult() {

        const average = this.calculateAverage();

        if (average >= 50 && this.attendance >= 75) {
            return "ناجح";
        } else {
            return "يحتاج مراجعة";
        }
    }
}

// 2. Create Students Array

const studentsList = [];


// 3. Get HTML Elements

const studentName = document.getElementById("studentName");

const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");

const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");

const mercyBtn = document.getElementById("mercyBtn");

const errorMessage = document.getElementById("errorMessage");

const studentsContainer = document.getElementById("studentsContainer");

const mercyReport = document.getElementById("mercyReport");

// 4. Add Student Button

addStudentBtn.onclick = function () {

    try {

        // Get Input Values

        const name = studentName.value.trim();

        const grades = [
            grade1.value === "" ? NaN : Number(grade1.value),
            grade2.value === "" ? NaN : Number(grade2.value),
            grade3.value === "" ? NaN : Number(grade3.value)
        ];

        const studentAttendance =
            attendance.value === "" ? NaN : Number(attendance.value);


        // Check Student Name

        if (name === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }


        // Create New Student Object

        const student = new Student(
            studentsList.length + 1,
            name,
            grades,
            studentAttendance
        );


        // Add Student to Array

        studentsList.push(student);
if (studentsList.length === 1) {
    studentsContainer.innerHTML = "";
}
        // Display Student

        const studentItem = document.createElement("div");

        studentItem.className = "alert alert-success";

        studentItem.textContent =
    "الطالب: " + student.name +
    " | المتوسط: " +
    student.calculateAverage().toFixed(2) +
    " | التقدير: " +
    student.getGrade(student.calculateAverage()) +
    " | الحالة: " +
    student.getResult();

        studentsContainer.appendChild(studentItem);


        // Clear Error Message

        errorMessage.textContent = "";
        errorMessage.classList.add("d-none");


        // Clear Input Fields

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";


    } catch (error) {

        // Display Error Message

        errorMessage.textContent = error.message;

        errorMessage.classList.remove("d-none");

    }

};

// 5. Mercy Committee Button

mercyBtn.onclick = function () {

    // Filter: Get struggling students

    const strugglingStudents = studentsList.filter(student => {

        const average = student.calculateAverage();

        return average >= 40 && average <= 49;

    });


    // Map: Add 5 Mercy Marks

    const mercyStudents = strugglingStudents.map(student => {

        const oldAverage = student.calculateAverage();

        const newAverage = oldAverage + 5;

        return {
            name: student.name,
            oldAverage: oldAverage,
            newAverage: newAverage
        };

    });


    // Reduce: Calculate Total

    const totalNewAverages = mercyStudents.reduce((sum, student) => {

        return sum + student.newAverage;

    }, 0);


    // Calculate General Average

    const mercyAverage = mercyStudents.length > 0
        ? totalNewAverages / mercyStudents.length
        : 0;


    // Display Final Report

    if (mercyStudents.length === 0) {

        mercyReport.innerHTML = `
            <div class="alert alert-info">
                لا يوجد طلاب متعثرون حالياً.
            </div>
        `;

    } else {

        mercyReport.innerHTML = `
            <div class="alert alert-success">

                <h4>تقرير لجنة الرأفة</h4>

                <p>
                    عدد الطلاب المتعثرين:
                    ${mercyStudents.length}
                </p>

                <h5>أسماء الطلاب:</h5>

                <ul>
                    ${mercyStudents.map(student => `
                        <li>
                            ${student.name}
                            - المتوسط قبل الرأفة:
                            ${student.oldAverage.toFixed(2)}
                            - المتوسط بعد الرأفة:
                            ${student.newAverage.toFixed(2)}
                        </li>
                    `).join("")}
                </ul>

                <h5>
                    المتوسط العام بعد الرأفة:
                    ${mercyAverage.toFixed(2)}
                </h5>

            </div>
        `;

    }

};
