import Container from "@/components/ui/Container";
import SectionBanner from "@/components/ui/SectionBanner";
import NotificationsList from "@/components/Notification/NotificationsList";
import { getMyNotifications } from "@/service/NotificationService/NotificationApi";
import { INotification } from "@/types";

export const metadata = {
  title: "Notifications",
  robots: { index: false, follow: false },
};

const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) => {
  const { page: pageParam } = await searchParams;
  const pageNum = Number(pageParam) || 1;

  const res = await getMyNotifications(pageNum, 10);
  const notifications: INotification[] = res?.data?.notification ?? [];
  const meta = res?.data?.meta ?? {
    page: pageNum,
    limit: 10,
    total: 0,
    totalPage: 0,
  };

  return (
    <div>
      <SectionBanner
        title="My"
        highlight="Notifications"
        wrapTitles
        description="Stay up to date with your latest activity."
      />
      <Container className="relative min-h-[80vh] pb-20 z-10 -mt-20">
        <NotificationsList notifications={notifications} meta={meta} />
      </Container>
    </div>
  );
};

export default page;
