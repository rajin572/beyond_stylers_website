import "@ant-design/v5-patch-for-react-19";

// Auth screens (sign-in / join / forgot-password) should never be indexed.
export const metadata = {
  robots: { index: false, follow: false },
};

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <div>{children}</div>
    </div>
  );
};

export default AuthLayout;
