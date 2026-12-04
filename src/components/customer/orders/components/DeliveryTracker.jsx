import { motion } from "framer-motion";
import {
  ShoppingBag,
  PackageCheck,
  Truck,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";

const getStepIndex = (status = "") => {
  const value = status.toLowerCase();

  if (value.includes("partially delivered")) return 2.5;
  if (value.includes("delivered")) return 3;
  if (value.includes("shipped")) return 2;
  if (value.includes("process") || value.includes("progress")) return 1;

  return 0;
};

export default function DeliveryTracker({ orderStatus = "Pending" }) {
  const isCancelled = orderStatus.toLowerCase().includes("cancel");
  const stepIndex = getStepIndex(orderStatus);

  const steps = [
    { label: "Placed", sub: "Confirmed", icon: ShoppingBag },
    { label: "Processing", sub: "Packing", icon: PackageCheck },
    { label: "Shipped", sub: "In Transit", icon: Truck },
    { label: "Delivered", sub: "Arrived", icon: CheckCircle2 },
  ];

  const progress = (stepIndex / 3) * 100;
  const isMoving = stepIndex > 0 && stepIndex < 3;
  const isDelivered = stepIndex === 3;

  if (isCancelled) {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
        <AlertCircle className="mt-0.5 shrink-0 text-rose-600" size={20} />
        <div>
          <p className="text-sm font-semibold text-rose-700">
            Order {orderStatus}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            This order has been cancelled. Any applicable refund will be
            processed according to the payment method.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-blue-100/80 bg-gradient-to-br from-blue-50/60 via-white to-indigo-50/40 px-3 pb-5 pt-9 shadow-sm sm:px-6">
      <div className="relative">
        {/* Progress line */}
        <div className="absolute left-[12.5%] right-[12.5%] top-[60px] h-[3px] rounded-full bg-slate-200/80">
          <motion.div
            className={`h-full rounded-full ${
              isDelivered
                ? "bg-emerald-500"
                : "bg-gradient-to-r from-blue-600 to-indigo-600"
            }`}
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 55, damping: 14 }}
          />
        </div>

        {/* Moving vehicle - floats above the milestone icons */}
        <motion.div
          className="absolute z-20"
          style={{ top: "-10px" }}
          initial={{ left: "12.5%" }}
          animate={{
            left: `calc(12.5% + ${progress * 0.75}%)`,
          }}
          transition={{ type: "spring", stiffness: 55, damping: 14 }}
        >
          <div className="flex -translate-x-1/2 flex-col items-center">
            <span
              className={`mb-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[9px] font-bold text-white shadow-sm ${
                isDelivered ? "bg-emerald-600" : "bg-blue-700"
              }`}
            >
              {isDelivered
                ? "Arrived!"
                : stepIndex >= 2
                ? "On the way"
                : stepIndex >= 1
                ? "Packing"
                : "Confirmed"}
            </span>

            <motion.div
              animate={isMoving ? { y: [0, -2, 0] } : { y: 0 }}
              transition={{
                repeat: Infinity,
                duration: 0.6,
                ease: "easeInOut",
              }}
              className={`flex h-8 w-8 items-center justify-center rounded-full border-2 bg-white shadow-md ${
                isDelivered
                  ? "border-emerald-200 text-emerald-600"
                  : "border-blue-200 text-blue-600"
              }`}
            >
              {isDelivered ? (
                <Sparkles size={15} />
              ) : (
                <Truck size={16} />
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* Milestone row */}
        <div className="relative grid grid-cols-4 pt-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const completed = stepIndex >= index;
            const current = Math.floor(stepIndex) === index;

            return (
              <div
                key={step.label}
                className="flex min-w-0 flex-col items-center"
              >
                <div className="relative flex h-8 items-center justify-center">
                  {current && !isDelivered && (
                    <motion.span
                      className="absolute h-10 w-10 rounded-full bg-blue-600/15"
                      animate={{ scale: [1, 1.5], opacity: [0.7, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    />
                  )}

                  <div
                    className={`z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors ${
                      completed
                        ? isDelivered
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-blue-600 bg-blue-600 text-white shadow-xs"
                        : "border-slate-200 bg-white text-slate-400"
                    }`}
                  >
                    <Icon size={14} />
                  </div>
                </div>

                <span
                  className={`mt-2 whitespace-nowrap text-center text-[10px] font-bold sm:text-xs ${
                    completed
                      ? isDelivered
                        ? "text-emerald-700"
                        : "text-blue-900"
                      : "text-slate-500"
                  }`}
                >
                  {step.label}
                </span>

                <span className="text-[9px] text-slate-400 sm:text-[10px]">
                  {step.sub}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}