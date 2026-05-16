import CourseCard from "@/components/cards/CourseCard";

const courses = [
    {
        title: "B.Sc Nursing",
        duration: "4 Years",
        fees: "₹1,00,000",
    },
    {
        title: "GNM",
        duration: "3 Years",
        fees: "₹80,000",
    },
    {
        title: "ANM",
        duration: "2 Years",
        fees: "₹60,000",
    },
];

export default function CoursesPage() {
    return (
        <div className="p-10">

            <h1 className="text-4xl font-bold mb-8">
                Courses
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {courses.map((course) => (
                    <CourseCard
                        key={course.title}
                        title={course.title}
                        duration={course.duration}
                        fees={course.fees}
                    />
                ))}

            </div>
        </div>
    );
}