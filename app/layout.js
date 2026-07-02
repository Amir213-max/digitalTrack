import "./globals.css";

export const metadata = {
  title: "ديجيتال تراك — المسار الرقمي المتكامل للشركات",
  description: "ديجيتال تراك هي وكالة رقمية سعودية تجمع بين تطوير البرمجيات والتسويق الإلكتروني المتكامل لتمكين الشركات من التحول الرقمي الكامل.",
  keywords: "ديجيتال تراك, Digital Track, تطوير برمجيات, تسويق الكتروني, تصميم هوية بصرية, تحول رقمي السعودية, تطبيقات جوال, مواقع الكترونية",
  icons: {
    icon: "/favicon.ico",
  }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Montserrat:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Tajawal:wght@300;400;500;700;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
