"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MdNotificationsActive } from "react-icons/md";
import { toast } from "sonner";
import { formatDateTime } from "@/utils/dateFormet";
import ReusePagination, { IMeta } from "@/components/ui/ReusePagination";
import {
  markNotificationRead,
  markAllNotificationsRead,
} from "@/service/NotificationService/NotificationClientApi";
import { INotification } from "@/types";

interface Props {
  notifications: INotification[];
  meta: IMeta;
}

const NotificationsList = ({ notifications, meta }: Props) => {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const hasUnread = notifications.some((n) => !n.isRead);

  const handleReadOne = async (n: INotification) => {
    if (n.isRead) return;
    await markNotificationRead(n._id);
    router.refresh();
  };

  const handleReadAll = async () => {
    setBusy(true);
    const res = await markAllNotificationsRead();
    setBusy(false);
    if (res?.success) {
      toast.success("All notifications marked as read");
      router.refresh();
    } else {
      toast.error("Could not mark all as read");
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {hasUnread && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleReadAll}
            disabled={busy}
            className="text-sm font-semibold text-secondary-color hover:underline cursor-pointer disabled:opacity-50"
          >
            {busy ? "Marking…" : "Mark all as read"}
          </button>
        </div>
      )}

      {notifications.length === 0 ? (
        <p className="text-center text-gray-400 py-16">No notifications yet</p>
      ) : (
        <div className="flex flex-col gap-2">
          {notifications.map((n) => (
            <button
              key={n._id}
              type="button"
              onClick={() => handleReadOne(n)}
              className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border transition-colors ${n.isRead
                ? "bg-white border-gray-100"
                : "bg-secondary-color/5 border-secondary-color/20 cursor-pointer hover:bg-secondary-color/10"
                }`}
            >
              <div className="p-1.5 bg-secondary-color rounded-full w-fit h-fit shrink-0">
                <MdNotificationsActive className="text-white" />
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <p className="text-sm sm:text-base font-semibold text-base-color">
                  {n.message?.title}
                </p>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {n.message?.body}
                </p>
                <p className="text-[11px] text-gray-400 mt-1">
                  {formatDateTime(n.createdAt)}
                </p>
              </div>
              {!n.isRead && (
                <span className="mt-1.5 w-2.5 h-2.5 rounded-full bg-secondary-color shrink-0" />
              )}
            </button>
          ))}
        </div>
      )}

      <ReusePagination meta={meta} />
    </div>
  );
};

export default NotificationsList;
