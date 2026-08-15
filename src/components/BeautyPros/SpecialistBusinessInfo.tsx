import { IBusinessDetails, IStylistAvailability } from "@/types";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";

interface Props {
    data: {
        businessDetails: IBusinessDetails;
        availability: IStylistAvailability[];
    } | null;
}

const SpecialistBusinessInfo = ({ data }: Props) => {
    if (!data) {
        return <p className="text-center text-gray-500 py-16">Business info not available.</p>;
    }

    const { businessDetails, availability } = data;
    const schedule = availability?.[0]?.schedule ?? [];
    const address = businessDetails.businessAddress?.address ?? "";

    // GeoJSON is [lng, lat] — swap for Google Maps query
    const coords = businessDetails.businessAddress?.location?.coordinates;
    const mapQuery = coords
        ? `${coords[1]},${coords[0]}`
        : encodeURIComponent(address);
    const mapSrc = `https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`;

    const formatDate = (d: string) =>
        new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

    const timeOffs = availability?.[0]?.timeOff ?? [];

    return (
        <div className="flex flex-col gap-6 py-10">
            {/* Our Story */}
            {businessDetails.businessDescription && (
                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h3 className="font-bold text-base-color text-lg mb-2">Our Story</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        {businessDetails.businessDescription}
                    </p>
                </div>
            )}

            {/* Work Type & Treatments */}
            {(businessDetails.workType || businessDetails.treatments?.length > 0) && (
                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    {businessDetails.treatments?.length > 0 && (
                        <div>
                            <h3 className="font-bold text-base-color text-lg mb-2">Treatments</h3>
                            <div className="flex flex-wrap gap-2">
                                {businessDetails.treatments.map((t) => (
                                    <span key={t} className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Location */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="rounded-tl-xl rounded-tr-xl overflow-hidden h-96 w-full">
                    <iframe
                        src={mapSrc}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>

                <div className="p-5">
                    {businessDetails.workType && (
                        <div className={businessDetails.treatments?.length > 0 ? "mb-4" : ""}>
                            <h3 className="font-bold text-base-color text-lg mb-2">Location Type</h3>
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-secondary-color/10 text-secondary-color capitalize">
                                {businessDetails.workType}
                            </span>
                        </div>
                    )}
                    <h3 className="font-bold text-base-color text-lg mb-2">Location</h3>
                    <p className="text-gray-500 text-sm">{address}</p>
                </div>
            </div>

            {/* Business Hours */}
            {schedule.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h3 className="font-bold text-base-color text-lg mb-4">Business Hours</h3>
                    <div className="flex flex-col divide-y divide-gray-100">
                        {schedule.map(({ day, isActive, startTime, endTime }) => (
                            <div key={day} className="flex justify-between items-center py-2.5">
                                <span className="text-sm font-medium text-base-color">{day}</span>
                                <span className={`text-sm ${!isActive ? "text-red-400 font-semibold" : "text-gray-500"}`}>
                                    {isActive ? `${startTime} – ${endTime}` : "Closed"}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Time Off */}
            {timeOffs.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h3 className="font-bold text-base-color text-lg mb-4">Time Off</h3>
                    <div className="flex flex-col divide-y divide-gray-100">
                        {timeOffs.map((off) => (
                            <div key={off._id} className="flex justify-between items-center py-2.5">
                                <span className="text-sm font-medium text-base-color">{off.name}</span>
                                <span className="text-sm text-gray-500">
                                    {formatDate(off.startDate)} – {formatDate(off.endDate)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Social links */}
            {(businessDetails.facebookLink || businessDetails.instagramLink || businessDetails.tiktokLink) && (
                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h3 className="font-bold text-base-color text-lg mb-4">Social Media</h3>
                    <div className="flex items-center gap-5">
                        {businessDetails.facebookLink && (
                            <a href={businessDetails.facebookLink} target="_blank" rel="noopener noreferrer"
                                className="text-[#1877F2] hover:opacity-80 transition-opacity">
                                <FaFacebook size={28} />
                            </a>
                        )}
                        {businessDetails.instagramLink && (
                            <a href={businessDetails.instagramLink} target="_blank" rel="noopener noreferrer"
                                className="text-[#E1306C] hover:opacity-80 transition-opacity">
                                <FaInstagram size={28} />
                            </a>
                        )}
                        {businessDetails.tiktokLink && (
                            <a href={businessDetails.tiktokLink} target="_blank" rel="noopener noreferrer"
                                className="text-base-color hover:opacity-80 transition-opacity">
                                <SiTiktok size={24} />
                            </a>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SpecialistBusinessInfo;
