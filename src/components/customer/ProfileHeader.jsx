import { FiEdit2, FiUser } from "react-icons/fi";

function ProfileHeader({ user, onEditProfile }) {
  const displayName = user?.username || "Customer";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <section className="relative overflow-hidden rounded-3xl border border-blue-100/80 bg-gradient-to-br from-[#F2F6FF] via-[#F7FAFF] to-[#EEF4FF] px-6 py-8 sm:px-10 sm:py-10">
      <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: Avatar + Greeting & Title */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
          {/* Circular Monogram Badge (Matches Top Navbar Avatar) */}
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-600 text-2xl font-extrabold text-white shadow-md shadow-blue-600/20 ring-4 ring-white">
            {initial}
          </div>

          <div>
            {/* Eyebrow Pill */}
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-3.5 py-1 text-xs font-semibold text-blue-600">
              <FiUser size={13} />
              <span>Account Dashboard</span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Welcome back,{" "}
              <span className="text-blue-600">{displayName}</span>
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your personal information, saved addresses, and account security.
            </p>
          </div>
        </div>

        {/* Right: Signature Blue Pill CTA */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onEditProfile}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-md hover:shadow-blue-600/25 active:scale-[0.98] sm:w-auto cursor-pointer"
          >
            <FiEdit2 size={15} />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -right-14 -top-14 h-64 w-64 rounded-full bg-blue-200/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 right-36 h-56 w-56 rounded-full bg-sky-200/30 blur-3xl" />
    </section>
  );
}

export default ProfileHeader;