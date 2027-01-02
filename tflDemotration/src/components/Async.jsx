interface Student {
    id: number;
    name: string;
}

interface Attendance {
    studentId: number;
    percentage: number;
}

async function getStudent(): Promise<Student> {

    const response = await fetch("http://localhost:5124/api/students/1");

    if (!response.ok) {
        throw new Error("Student API failed");
    }

    return response.json();
}

async function getAttendance(studentId: number): Promise<Attendance> {

    const response = await fetch(`http://localhost:5124/api/attendance/${studentId}`);

    if (!response.ok) {
        throw new Error("Attendance API failed");
    }

    return response.json();
}

async function loadDashboard(): Promise<void> {

    try {

        const student = await getStudent();
        console.log("Student:", student.name);

        const attendance = await getAttendance(student.id);
        console.log("Attendance:", attendance.percentage);
    }
    catch (error) {
        console.error(error);
    }
}

loadDashboard();