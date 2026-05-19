const AboutSection = () => {
    return (
        <section className="py-20 px-6 bg-white">

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

                <div>
                    <h2 className="text-4xl text-blue-900 font-bold mb-6">
                        About EGS Pillay College of Nursing
                    </h2>

                    <p className="text-gray-600 leading-8">
                        E.G.S. Pillay College of Nursing, established in 2021 in Nagapattinam, Tamil Nadu, is a private institution offering a 4-year B.Sc. Nursing program with a 60-seat intake. Affiliated with Dr. M.G.R. Medical University and approved by INC/TNNMC, it features modern infrastructure, including labs and hostels, with a focus on practical, hospital-based training.
                    </p>
                </div>

                <div className="bg-gray-300 h-[350px] w-[300px] rounded-2xl overflow-hidden">
                    <img src="/images/chairman.jpeg" alt="Nursing" className=" rounded-2xl w-full h-full object-fill" />
                </div>

            </div>
        </section>
    );
};

export default AboutSection;