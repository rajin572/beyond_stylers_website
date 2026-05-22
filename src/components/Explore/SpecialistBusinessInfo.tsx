const businessHours = [
    { day: "Sunday", hours: "Closed" },
    { day: "Monday", hours: "10:30 AM - 18:30 PM" },
    { day: "Tuesday", hours: "09:00 AM - 19:00 PM" },
    { day: "Wednesday", hours: "09:00 AM - 19:00 PM" },
    { day: "Thursday", hours: "09:00 AM - 20:00 PM" },
    { day: "Friday", hours: "09:00 AM - 21:00 PM" },
    { day: "Saturday", hours: "08:00 AM - 21:00 PM" },
];

const SpecialistBusinessInfo = () => {
    return (
        <div className="flex flex-col gap-6 py-10">
            {/* Our Story */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <h3 className="font-bold text-base-color text-lg mb-2">Our Story</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                    Specialising in knotless braids, locs maintenance, and natural hair care for over 8 years.
                    Specialising in knotless braids, locs maintenance, and natural hair care for over 8 years.
                </p>

            </div>

            {/* Location */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="rounded-tl-xl rounded-tr-xl overflow-hidden h-96 w-full">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.690496849!2d-0.12775842362!3d51.507400371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604ce3941eb1f%3A0x1a5342fdf089c627!2sLondon%2C%20UK!5e0!3m2!1sen!2suk!4v1700000000000"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
                <div className=" p-5 ">
                    <h3 className="font-bold text-base-color text-lg mb-2">Location</h3>
                    <p className="text-gray-500 text-sm">826 Glendon Street</p>
                </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <h3 className="font-bold text-base-color text-lg mb-4">Business Hours</h3>
                <div className="flex flex-col divide-y divide-gray-100">
                    {businessHours.map(({ day, hours }) => (
                        <div key={day} className="flex justify-between items-center py-2.5">
                            <span className="text-sm font-medium text-base-color">{day}</span>
                            <span className={`text-sm ${hours === "Closed" ? "text-red-400 font-semibold" : "text-gray-500"}`}>
                                {hours}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SpecialistBusinessInfo;
