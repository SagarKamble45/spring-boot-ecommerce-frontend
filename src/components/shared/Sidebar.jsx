
import React from "react";
import {
  FaCouch,
  FaTachometerAlt,
  FaStore,
  FaBoxOpen,
  FaClipboardList,
  FaAmazon

} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { adminNavigation } from "../../utils";
import clsx from "clsx";
import { MdAnalytics } from "react-icons/md";
import { IoAnalytics } from "react-icons/io5";

function Sidebar({ type = "admin", closeMobileMenu = () => {} }) {
  const pathName = useLocation().pathname;

  const isSeller = type === "seller";

    // Seller and Admin have separate navigation,
  // but share the same Sidebar component.
  const navigation = isSeller
    ? [
        {
          name: "Dashboard",
          href: "/seller",
          icon: FaTachometerAlt,
        },
        {
          name: "My Products",
          href: "/seller/products",
          icon: FaBoxOpen,
        },
        {
          name: "My Orders",
          href: "/seller/orders",
          icon: FaClipboardList,
        },
        {
          name:"Analytics",
          href:"/seller/analytics",
          icon: IoAnalytics 
        }
      ]
    : adminNavigation;

  const theme = isSeller
    ? {
        title: "Seller Panel",
        icon: FaStore,
        active: "bg-emerald-50 text-emerald-700 font-semibold shadow-xs",
        activeIcon: "text-emerald-600",
        bottomBackground:
          "bg-gradient-to-br from-emerald-50 to-teal-50/50 border-emerald-100/60",
        bottomIcon: "bg-emerald-600",
        bottomIconColor: "text-white",
        decoration: "bg-emerald-100/50",
        heading: "Grow Your Store",
        description:
          "Manage your products, track orders, and monitor your store performance.",
      }
    : {
        title: "Admin Panel",
        icon: FaTachometerAlt,
        active: "bg-blue-50 text-blue-600 font-semibold shadow-xs",
        activeIcon: "text-blue-600",
        bottomBackground:
          "bg-gradient-to-br from-blue-50 to-indigo-50/50 border-blue-100/60",
        bottomIcon: "bg-blue-600",
        bottomIconColor: "text-white",
        decoration: "bg-blue-100/50",
        heading: "Better Homes",
        description:
          "Manage products, categories, and orders seamlessly.",
      };

  const BrandIcon = theme.icon;

  return (
    <div className="flex flex-col h-full w-full bg-white px-6 py-6 overflow-y-auto">

      {/* Brand Header */}
      <div className="flex items-center gap-3 px-2 pb-6 border-b border-slate-100">
        <div
          className={clsx(
            "h-10 w-10 rounded-xl flex items-center justify-center",
            isSeller
              ? "bg-emerald-600/10 text-emerald-600"
              : "bg-blue-600/10 text-blue-600"
          )}
        >
          <BrandIcon className="h-5 w-5" />
        </div>

        <div>
          <h1 className="text-lg font-bold text-slate-900 leading-tight">
            {theme.title}
          </h1>
          <p className="text-xs text-slate-400">
            E-Commerce Store
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 mt-6">
        <ul className="space-y-1.5">
          {navigation.map((item) => {
            const isActive =
              pathName === item.href ||
              (item.href !== (isSeller ? "/seller" : "/admin") &&
                pathName.startsWith(item.href));

            return (
              <li key={item.name}>
                <Link
                  to={item.href}
                  onClick={closeMobileMenu}
                  className={clsx(
                    "group relative flex items-center gap-3.5",
                    "h-11 rounded-xl px-4",
                    "text-sm font-medium transition-all duration-200",
                    isActive
                      ? theme.active
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <item.icon
                    className={clsx(
                      "text-lg flex-shrink-0 transition-colors",
                      isActive
                        ? theme.activeIcon
                        : "text-slate-400 group-hover:text-slate-600"
                    )}
                  />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Card */}
      <div
        className={clsx(
          "relative mt-6 overflow-hidden rounded-2xl p-5 border",
          theme.bottomBackground
        )}
      >
        <div
          className={clsx(
            "absolute -right-6 -bottom-8 h-28 w-28 rounded-full",
            theme.decoration
          )}
        />

        <div className="relative z-10">
          <div
            className={clsx(
              "mb-3 flex h-8 w-8 items-center justify-center rounded-lg shadow-sm",
              theme.bottomIcon,
              theme.bottomIconColor
            )}
          >
            <FaCouch className="text-sm" />
          </div>

          <h3 className="text-sm font-bold text-slate-800">
            {theme.heading}
          </h3>

          <p className="mt-1 text-xs text-slate-500 leading-relaxed">
            {theme.description}
          </p>
        </div>
      </div>

    </div>
  );
}

export default Sidebar;
