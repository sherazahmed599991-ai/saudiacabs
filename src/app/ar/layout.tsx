import "@fontsource/noto-sans-arabic/arabic-400.css";
import "@fontsource/noto-sans-arabic/arabic-500.css";
import "@fontsource/noto-sans-arabic/arabic-700.css";

// Arabic section: right-to-left, Arabic font. The <html lang> attribute is set
// once for the whole site in the root layout, so language and direction are
// set on this wrapper instead (search engines also get hreflang tags).
export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div dir="rtl" lang="ar" className="ar-root">
      {children}
    </div>
  );
}
