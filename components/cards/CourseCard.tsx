interface CourseCardProps {
    title: string;
    duration: string;
    fees: string;
}

const CourseCard = ({
    title,
    duration,
    fees,
}: CourseCardProps) => {
    return (
        <div className="border rounded-xl p-6 shadow hover:shadow-lg transition">

            <h2 className="text-2xl font-bold mb-4">
                {title}
            </h2>

            <p className="mb-2">
                Duration: {duration}
            </p>

            <p className="mb-4">
                Fees: {fees}
            </p>

            <button className="bg-blue-700 text-white px-4 py-2 rounded">
                Apply Now
            </button>
        </div>
    );
};

export default CourseCard;