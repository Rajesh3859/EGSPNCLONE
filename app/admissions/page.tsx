export default function AdmissionsPage() {
    return (
        <div className="p-10">
            <h1 className="text-4xl font-bold mb-6">
                Admissions
            </h1>

            <form className="flex flex-col gap-4 max-w-md">
                <input
                    type="text"
                    placeholder="Student Name"
                    className="border p-3 rounded"
                />

                <input
                    type="email"
                    placeholder="Email"
                    className="border p-3 rounded"
                />

                <button className="bg-blue-700 text-white p-3 rounded">
                    Submit
                </button>
            </form>
        </div>
    );
}