
import React from "react";
import { FiTruck } from "react-icons/fi";
import DeliveryIllustration from "./DeliveryIllustration";

const AnimatedShoppingScene = () => {
  return (
    <div className="mt-5 flex items-center gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
        <FiTruck size={17} />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-extrabold text-slate-700">
          On its way to you!
        </p>
        <p className="text-[10px] text-slate-500">
          A little joy, delivered.
        </p>
      </div>

      <div className="ml-auto h-[76px] w-[150px] shrink-0 overflow-hidden rounded-xl">
        <DeliveryIllustration className="!h-[76px] !w-full !rounded-xl !border-0 !bg-transparent !shadow-none" />
      </div>
    </div>
  );
};

export default AnimatedShoppingScene;
