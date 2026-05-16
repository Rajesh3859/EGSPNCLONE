export default function GalleryPage() {
    return (
        <div className="p-10">
            <h1 className="text-4xl font-bold mb-6">
                Gallery
            </h1>

            <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-gray-300 h-48 rounded"></div>
                <div className="bg-gray-300 h-48 rounded"></div>
                <div className="bg-gray-300 h-48 rounded"></div>
            </div>
        </div>
    );
}