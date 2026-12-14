import "./globals.css";

export const metadata = {
  title: "InsureCore | Insurance Operations",
  description: "Digital insurance policy, underwriting and claims workspace"
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
