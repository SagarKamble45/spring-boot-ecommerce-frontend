import { FiArrowRight, FiHeart, FiMapPin, FiPackage } from "react-icons/fi";
import { Link } from "react-router-dom";

const statsConfig = [
  {
    key: "totalOrders",
    title: "Total Orders",
    icon: FiPackage,
    iconBg: "bg-[#F4F7FF] text-blue-600 border-blue-100/80",
    description: "Orders placed so far",
    linkTo: "/my-orders",
    linkLabel: "See All Orders",
  },
  {
    key: "wishlistItems",
    title: "Wishlist Items",
    icon: FiHeart,
    iconBg: "bg-rose-50/80 text-rose-500 border-rose-100/80",
    description: "Products saved for later",
    linkTo: null, // Enable "/wishlist" when ready
    linkLabel: "Coming Soon",
  },
  {
    key: "savedAddresses",
    title: "Saved Addresses",
    icon: FiMapPin,
    iconBg: "bg-[#F4F7FF] text-blue-600 border-blue-100/80",
    description: "Delivery locations",
    linkTo: "/addresses",
    linkLabel: "See All Addresses",
  },
];

function ProfileStats({ totalOrders, wishlistItems, savedAddresses }) {
  const stats = {
    totalOrders,
    wishlistItems,
    savedAddresses,
  };

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {statsConfig.map((item) => {
        const Icon = item.icon;
        const value = stats[item.key];

        return (
          <div
            key={item.key}
            className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/[0.04]"
          >
            {/* Top Row: Title + Metric + Circular Icon Badge */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {item.title}
                </p>

                <p className="mt-2 text-3xl font-extrabold tracking-tight tabular-nums text-slate-900">
                  {value ?? "--"}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {item.description}
                </p>
              </div>

              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-105 ${item.iconBg}`}
              >
                <Icon size={20} />
              </div>
            </div>

            {/* Bottom Action Pill */}
            <div className="mt-5 border-t border-slate-100 pt-4">
              {item.linkTo ? (
                <Link
                  to={item.linkTo}
                  className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#F4F7FF] px-4 py-1.5 text-xs font-semibold text-blue-600 transition-all hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  <span>{item.linkLabel}</span>
                  <FiArrowRight size={13} />
                </Link>
              ) : (
                <span className="inline-flex items-center rounded-full border border-slate-200/80 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-400">
                  {item.linkLabel}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ProfileStats;