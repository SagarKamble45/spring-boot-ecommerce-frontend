
import Skeleton from "@mui/material/Skeleton";
import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import {
  MdErrorOutline,
  MdRefresh,
} from "react-icons/md";

import AddressForm from "../shared/AddressForm";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import {
  addUpdateUserAddress,
  getUserAddresses,
} from "../../store/action";

import AddressList from "./AddressList";

const EMPTY_FORM = {
  fullName: "",
  phone: "",
  pincode: "",
  address: "",
  city: "",
  state: "",
};

function Address({
  selectedAddress,
  handleSelectAddress,
  validationError,
}) {
  const dispatch = useDispatch();

  const {
    address,
    addressLoading,
    addressError,
  } = useSelector((state) => state.auth);

  const savedAddresses = Array.isArray(address) ? address : [];

  const [mode, setMode] = useState("list");
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingAddress, setEditingAddress] = useState(null);
  const [formError, setFormError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    dispatch(getUserAddresses());
  }, [dispatch]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  const isFormValid = Boolean(
    formData.fullName.trim() &&
    formData.phone.trim() &&
    formData.pincode.trim() &&
    formData.address.trim() &&
    formData.city.trim() &&
    formData.state.trim()
  );

  const handleEditAddress = (addr) => {
    setEditingAddress(addr);

    setFormData({
      fullName: addr.fullName || "",
      phone: addr.phone || "",
      pincode: addr.pincode || "",
      address: addr.address || "",
      city: addr.city || "",
      state: addr.state || "",
    });

    setFormError("");
    setMode("form");
  };

  const handleSaveAddress = async () => {
    if (!isFormValid) {
      setFormError("Please fill in all the required address fields.");
      return;
    }

    try {
      setIsSaving(true);
      setFormError("");

      const addressToSave = editingAddress
        ? { ...editingAddress, ...formData }
        : { ...formData, country: "India" };

      // Save or update the address.
      const saveSuccess = await dispatch(
        addUpdateUserAddress(addressToSave, toast)
      );

      if (!saveSuccess) {
        setFormError(
          "Unable to save your address. Please check the details and try again."
        );
        return;
      }

      // Fetch the saved address with its actual addressId.
      const refreshedAddresses = await dispatch(getUserAddresses());

      if (!Array.isArray(refreshedAddresses)) {
        setFormError(
          "Your address was saved, but we couldn't refresh the address list. Please try refreshing."
        );
        return;
      }

      // Find the actual saved address instead of selecting
      // the temporary object without an addressId.
      const savedAddress = editingAddress
        ? refreshedAddresses.find(
            (addr) => addr.addressId === editingAddress.addressId
          )
        : [...refreshedAddresses]
            .reverse()
            .find(
              (addr) =>
                addr.fullName === formData.fullName &&
                addr.phone === formData.phone &&
                addr.pincode === formData.pincode &&
                addr.address === formData.address &&
                addr.city === formData.city &&
                addr.state === formData.state
            );

      if (!savedAddress?.addressId) {
        setFormError(
          "Address saved, but we couldn't select it. Please select it from your address list."
        );

        setMode("list");
        return;
      }

      handleSelectAddress(savedAddress);

      setEditingAddress(null);
      setFormData(EMPTY_FORM);
      setFormError("");
      setMode("list");
    } catch (error) {
      console.error("Address save error:", error);

      setFormError(
        "Something went wrong while saving your address. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditingAddress(null);
    setFormData(EMPTY_FORM);
    setFormError("");
    setMode("list");
  };

  const handleRetry = () => {
    dispatch(getUserAddresses());
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

      {/* Section heading */}
      <div className="flex items-center gap-3 mb-1">
        <span className="h-7 w-7 rounded-full bg-blue-100 text-blue-600 text-sm font-bold flex items-center justify-center">
          1
        </span>

        <h2 className="text-lg font-bold text-slate-900">
          Shipping Address
        </h2>
      </div>

      <p className="text-gray-500 text-sm ml-10 mb-6">
        {savedAddresses.length > 0
          ? "Choose a delivery address"
          : "Add a new delivery address"}
      </p>

      {/* Checkout address validation */}
      {validationError && mode === "list" && (
        <div className="flex items-start gap-2 p-3 mb-5 rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm">
          <MdErrorOutline size={20} className="shrink-0 mt-0.5" />

          <p>{validationError}</p>
        </div>
      )}

      {/* Address form validation */}
      {formError && (
        <div className="flex items-start gap-2 p-3 mb-5 rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm">
          <MdErrorOutline size={20} className="shrink-0 mt-0.5" />

          <p>{formError}</p>
        </div>
      )}

      {mode === "list" ? (
        <div>
          {addressLoading ? (
            <Box sx={{ width: "100%" }}>
              <Skeleton height={65} />
              <Skeleton animation="wave" height={65} />
              <Skeleton animation={false} height={65} />
            </Box>
          ) : addressError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5">
              <div className="flex items-start gap-3">
                <MdErrorOutline
                  size={22}
                  className="text-red-600 shrink-0 mt-0.5"
                />

                <div className="flex-1">
                  <p className="font-semibold text-red-800">
                    Unable to load saved addresses
                  </p>

                  <p className="text-sm text-red-700 mt-1">
                    {addressError}
                  </p>

                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex items-center gap-2 mt-3 text-sm font-semibold text-red-700 hover:text-red-900 cursor-pointer"
                  >
                    <MdRefresh size={18} />
                    Try Again
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <AddressList
              addresses={savedAddresses}
              selectedAddress={selectedAddress}
              handleSelectAddress={handleSelectAddress}
              setMode={setMode}
              onEditAddress={handleEditAddress}
            />
          )}
        </div>
      ) : (
        <AddressForm
          formData={formData}
          handleFormChange={handleFormChange}
          isFormValid={isFormValid && !isSaving}
          handleSaveAddress={handleSaveAddress}
          savedAddresses={savedAddresses}
          handleCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default Address;
