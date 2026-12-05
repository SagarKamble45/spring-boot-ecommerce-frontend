import {
  FiCalendar,
  FiMail,
  FiPhone,
  FiUser,
  FiUsers,
} from "react-icons/fi";

function PersonalInformation({ user }) {
  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "Not available";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const formatGender = (gender) => {
    if (!gender) return "Not specified";

    const labels = {
      MALE: "Male",
      FEMALE: "Female",
      OTHER: "Other",
      PREFER_NOT_TO_SAY: "Prefer not to say",
    };

    return labels[gender] || gender;
  };

  const details = [
    {
      label: "Username",
      value: user?.username,
      icon: FiUser,
    },
    {
      label: "Email Address",
      value: user?.email,
      icon: FiMail,
    },
    {
      label: "Phone Number",
      value: user?.phone,
      icon: FiPhone,
    },
    {
      label: "Gender",
      value: formatGender(user?.gender),
      icon: FiUsers,
    },
    {
      label: "Member Since",
      value: formatDate(user?.createdAt),
      icon: FiCalendar,
      fullWidth: true,
    },
  ];

  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xs">
      {/* Header */}
      <div className="border-b border-slate-100 bg-[#F4F7FF]/70 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100/80 text-blue-600">
            <FiUser size={16} />
          </span>
          <div>
            <h2 className="text-base font-extrabold tracking-tight text-slate-900">
              Personal Information
            </h2>
            <p className="text-xs text-slate-500">
              Your personal and contact details
            </p>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid flex-1 grid-cols-1 gap-3.5 p-6 sm:grid-cols-2">
        {details.map((item) => {
          const Icon = item.icon;
          const displayValue = item.value || "Not available";
          const isMissing =
            !item.value ||
            displayValue === "Not available" ||
            displayValue === "Not specified";

          return (
            <div
              key={item.label}
              className={`flex items-center gap-3.5 rounded-2xl border border-blue-100/70 bg-[#F4F7FF]/50 p-3.5 transition-colors hover:border-blue-200/80 hover:bg-[#F4F7FF]/80 ${
                item.fullWidth ? "sm:col-span-2" : ""
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-blue-600 shadow-2xs">
                <Icon size={16} />
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {item.label}
                </p>
                <p
                  className={`mt-0.5 truncate text-sm font-bold ${
                    isMissing ? "font-medium text-slate-400" : "text-slate-900"
                  }`}
                >
                  {displayValue}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default PersonalInformation;