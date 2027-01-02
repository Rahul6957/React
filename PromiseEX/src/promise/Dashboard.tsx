import { useEffect, useState } from "react";

interface Student {
    id: number;
    name: string;
}

interface Course {
    id: number;
    title: string;
}

function Dashboard() {

    const [student, setStudent] = useState<Student | null>(null);
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function loadDashboard() {

            try {

                const [studentResponse, courseResponse] =
                    await Promise.all([
                        fetch("http://localhost:5124/api/students/1"),
                        fetch("http://localhost:5124/api/courses")
                    ]);

                if (!studentResponse.ok || !courseResponse.ok) {
                    throw new Error("Unable to load dashboard");
                }

                const studentData: Student =
                    await studentResponse.json();

                const courseData: Course[] =
                    await courseResponse.json();

                setStudent(studentData);
                setCourses(courseData);

            }
            catch (err) {

                setError(
                    err instanceof Error
                        ? err.message
                        : "Unknown error"
                );

            }
            finally {

                setLoading(false);

            }
        }

        loadDashboard();

    }, []);

    if (loading) return <p>Loading Dashboard...</p>;

    if (error) return <p>{error}</p>;

    return (
        <div>
            <h2>Student Dashboard</h2>

            <h3>{student?.name}</h3>

            <h3>Courses</h3>

            {courses.map(course => (
                <p key={course.id}>{course.title}</p>
            ))}
        </div>
    );
}

export default Dashboard;