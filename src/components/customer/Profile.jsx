import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiAlertCircle, FiRefreshCw } from "react-icons/fi";

import {
  getMyProfile,
  updateMyProfile,
  changeMyPassword,
  getMyOrders,
  getUserAddresses,
} from "../../store/action";

import ProfileHeader from "./ProfileHeader";
import ProfileOverview from "./ProfileOverview";
import ProfileStats from "./ProfileStats";
import PersonalInformation from "./PersonalInformation";
import AccountSecurity from "./AccountSecurity";
import RecentActivity from "./RecentActivity";
import EditProfileModal from "./EditProfileModal";
import ChangePasswordModal from "./ChangePasswordModal";

const ProfileSkeleton = () => (
  <main className="min-h-screen bg-white pb-20">
    <div className="mx-auto max-w-7xl space-y-8 px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
      {/* Banner Skeleton */}
      <div className="h-44 w-full animate-pulse rounded-3xl border border-blue-100/80 bg-[#F4F7FF]" />

      {/* Stats Row Skeleton */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-28 animate-pulse rounded-3xl border border-slate-200/70 bg-white p-6"
          >
            <div className="h-4 w-24 rounded-full bg-slate-200/80" />
            <div className="mt-4 h-7 w-16 rounded-full bg-blue-100/80" />
          </div>
        ))}
      </div>

      {/* 2-Column Info Cards Skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="h-64 animate-pulse rounded-3xl border border-slate-200/70 bg-white" />
        <div className="h-64 animate-pulse rounded-3xl border border-slate-200/70 bg-white" />
      </div>
    </div>
  </main>
);

function Profile() {
  const dispatch = useDispatch();

  const {
    myOrders = [],
    myOrdersPagination,
    myOrdersLoading,
    myOrdersError,
  } = useSelector((state) => state.order);

  const {
    myProfile,
    user,
    profileLoading,
    profileError,
    profileUpdating,
    profileUpdateError,
    passwordUpdating,
    passwordUpdateError,
    address,
  } = useSelector((state) => state.auth);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  const ordersQuery = "pageNumber=0&pageSize=5&sortBy=orderDate&sortOrder=desc";

  // Fetch profile, recent orders, and saved addresses
  useEffect(() => {
    dispatch(getMyProfile());
    dispatch(getMyOrders(ordersQuery));
    dispatch(getUserAddresses());
  }, [dispatch]);

  const profileUser = myProfile || user;

  const handleSaveProfile = async (updatedProfile) => {
    const result = await dispatch(updateMyProfile(updatedProfile));
    if (result?.ok) {
      setIsEditModalOpen(false);
    }
  };

  const handleChangePassword = async (passwordData) => {
    const result = await dispatch(changeMyPassword(passwordData));
    if (result?.ok) {
      setIsPasswordModalOpen(false);
    }
  };

  // Loading state
  if (profileLoading && !myProfile) {
    return <ProfileSkeleton />;
  }

  // Error state
  if (profileError && !myProfile) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-white px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-[#F4F7FF]/60 p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-100/80 text-rose-600">
            <FiAlertCircle size={26} />
          </div>

          <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
            Unable to load your profile
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            {profileError}
          </p>

          <button
            type="button"
            onClick={() => dispatch(getMyProfile())}
            className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98] cursor-pointer"
          >
            <FiRefreshCw size={15} />
            <span>Try Again</span>
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white pb-20">
      <div className="mx-auto max-w-7xl space-y-8 px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
        {/* Top Hero Banner */}
        <ProfileHeader
          user={profileUser}
          onEditProfile={() => setIsEditModalOpen(true)}
        />

        {/* Account Overview & Quick Stats */}
        <section className="space-y-6">
          <ProfileOverview user={profileUser} />

          <ProfileStats
            totalOrders={myOrdersPagination?.totalElements ?? 0}
            wishlistItems={undefined}
            savedAddresses={address?.length ?? 0}
          />
        </section>

        {/* Personal Info & Security Split */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PersonalInformation user={profileUser} />

          <AccountSecurity
            onChangePassword={() => setIsPasswordModalOpen(true)}
          />
        </section>

        {/* Recent Orders Activity */}
        <section>
          <RecentActivity
            orders={myOrders}
            loading={myOrdersLoading}
            error={myOrdersError}
            onRetry={() => dispatch(getMyOrders(ordersQuery))}
          />
        </section>

        {/* Modals */}
        <EditProfileModal
          user={profileUser}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSaveProfile}
          isSaving={profileUpdating}
          error={profileUpdateError}
        />

        <ChangePasswordModal
          isOpen={isPasswordModalOpen}
          onClose={() => setIsPasswordModalOpen(false)}
          onSave={handleChangePassword}
          isSaving={passwordUpdating}
          error={passwordUpdateError}
        />
      </div>
    </main>
  );
}

export default Profile;