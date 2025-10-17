import { useEffect, useState } from "react";

export default function LiveChatWidget() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Fade-in animation delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1200);

    // Inject AnyChat script
    const scriptId = "contactus-jssdk";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = `https://api.anychat.one/widget/687fe0b6-f26a-37a0-ae56-efed70c36254?r=${encodeURIComponent(
        window.location
      )}`;
      document.body.appendChild(script);
    }

    // Auto minimize on scroll
    const handleScroll = () => {
      const chatButton = document.querySelector(".contactus-widget-button");
      if (chatButton) {
        if (window.scrollY > 100) {
          chatButton.style.opacity = "0.6";
          chatButton.style.transform = "scale(0.9)";
        } else {
          chatButton.style.opacity = "1";
          chatButton.style.transform = "scale(1)";
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 transition-all duration-700 ease-in-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Invisible container for AnyChat widget */}
    </div>
  );
}
