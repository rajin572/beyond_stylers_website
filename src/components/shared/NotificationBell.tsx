"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Dropdown } from "antd";
import { MdNotificationsActive } from "react-icons/md";
import { formatDateTime } from "@/utils/dateFormet";
import {
  getUnreadCount,
  getRecentNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} from "@/service/NotificationService/NotificationClientApi";
import { INotification } from "@/types";

const RECENT_LIMIT = 6;

const NotificationBell = () => {
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifications, setNotifications] = useState<INotification[]>([]);
  const [loading, setLoading] = useState(false);

  const loadUnread = useCallback(async () => {
    const res = await getUnreadCount();
    if (res?.success) setUnreadCount(res?.data?.unreadCount ?? 0);
  }, []);

  const loadRecent = useCallback(async () => {
    setLoading(true);
    const res = await getRecentNotifications(1, RECENT_LIMIT);
    if (res?.success) setNotifications(res?.data?.notification ?? []);
    setLoading(false);
  }, []);

  // Badge on mount + light polling so it stays fresh without a socket event.
  useEffect(() => {
    loadUnread();
    const interval = setInterval(loadUnread, 60_000);
    return () => clearInterval(interval);
  }, [loadUnread]);

  // Refresh the list (and count) whenever the dropdown opens.
  const handleOpenChange = (open: boolean) => {
    if (open) {
      loadRecent();
      loadUnread();
    }
  };

  const handleReadOne = async (n: INotification) => {
    if (n.isRead) return;
    // Optimistic: flip locally + drop the badge, then confirm with the server.
    setNotifications((prev) =>
      prev.map((item) => (item._id === n._id ? { ...item, isRead: true } : item))
    );
    setUnreadCount((c) => Math.max(0, c - 1));
    await markNotificationRead(n._id);
    loadUnread();
  };

  const handleReadAll = async () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
    setUnreadCount(0);
    await markAllNotificationsRead();
    loadUnread();
  };

  const dropdown = (
    <div
      className="flex flex-col w-[min(20rem,calc(100vw-1.5rem))] bg-white rounded-lg overflow-hidden"
      style={{ boxShadow: "0px 0px 5px rgba(0, 0, 0, 0.25)" }}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <p className="font-bold text-base-color">Notifications</p>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={handleReadAll}
            className="text-xs font-semibold text-secondary-color hover:underline cursor-pointer"
          >
            Mark all read
          </button>
        )}
      </div>

      <div className="max-h-96 overflow-y-auto">
        {loading && notifications.length === 0 && (
          <p className="text-center text-gray-400 text-sm py-8">Loading…</p>
        )}
        {!loading && notifications.length === 0 && (
          <p className="text-center text-gray-400 text-sm py-8">
            No notifications yet
          </p>
        )}
        {notifications.map((n) => (
          <button
            key={n._id}
            type="button"
            onClick={() => handleReadOne(n)}
            className={`w-full text-left flex items-start gap-2 px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${n.isRead ? "" : "bg-secondary-color/5"
              }`}
          >
            <div className="p-1 bg-secondary-color rounded-full w-fit h-fit mt-0.5 shrink-0">
              <MdNotificationsActive className="text-white text-sm" />
            </div>
            <div className="flex flex-col min-w-0">
              <p className="text-sm font-semibold text-base-color truncate">
                {n.message?.title}
              </p>
              <p className="text-xs text-gray-500 line-clamp-2">
                {n.message?.body}
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">
                {formatDateTime(n.createdAt)}
              </p>
            </div>
            {!n.isRead && (
              <span className="ml-auto mt-1 w-2 h-2 rounded-full bg-secondary-color shrink-0" />
            )}
          </button>
        ))}
      </div>

      <Link
        href="/notifications"
        className="text-center bg-secondary-color! text-primary-color! font-semibold py-2.5 hover:opacity-90 transition-opacity"
      >
        See More
      </Link>
    </div>
  );

  return (
    <Dropdown
      dropdownRender={() => dropdown}
      // touch screens have no hover — allow tap to open as well
      trigger={["click", "hover"]}
      onOpenChange={handleOpenChange}
      placement="bottomRight"
      className="cursor-pointer"
    >
      <div className="relative" role="button" aria-label="Notifications" tabIndex={0}>
        <MdNotificationsActive className="text-2xl cursor-pointer" />
        {unreadCount > 0 && (
          <div className="absolute -top-2.5 -right-1.5 bg-third-color text-primary-color rounded-full min-w-4.5 h-4.5 px-1 text-xs font-semibold flex justify-center items-center">
            {unreadCount > 99 ? "99+" : unreadCount}
          </div>
        )}
      </div>
    </Dropdown>
  );
};

export default NotificationBell;
