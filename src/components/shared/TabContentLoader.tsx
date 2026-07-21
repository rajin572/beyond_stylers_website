import { Spin } from "antd";

// Suspense fallback for a single tab's content — shown while that tab's own
// Server Component fetches its data, independent of the tab bar itself.
const TabContentLoader = () => (
    <div className="flex justify-center py-20">
        <Spin size="large" />
    </div>
);

export default TabContentLoader;
