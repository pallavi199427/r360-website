import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://revival365.health"),
  title: {
    default: "Revival365 | Doctor-Guided Diabetes Reversal Support",
    template: "%s | Revival365"
  },
  description:
    "Revival365 connects CGM data, biosensor insights, nutrition, activity, and clinician-guided progress into one remission-focused metabolic health program.",
  openGraph: {
    title: "Revival365 | Doctor-Guided Diabetes Reversal Support",
    description:
      "Find the right diabetes reversal support plan with CGM visibility, biosensor insights, labs, and clinician-guided review.",
    siteName: "Revival365",
    type: "website",
    url: "https://revival365.health"
  },
  twitter: {
    card: "summary_large_image",
    title: "Revival365 | Doctor-Guided Diabetes Reversal Support",
    description:
      "CGM visibility, biosensor insights, labs, and clinician-guided support for metabolic health improvement."
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
