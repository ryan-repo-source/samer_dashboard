import React, { useEffect } from "react";

const Translator = React.memo(() => {
  useEffect(() => {
    if (!document.querySelector('script[src="https://cdn.gtranslate.net/widgets/latest/dropdown.js"]')) {
      const script = document.createElement("script");
      script.src = "https://cdn.gtranslate.net/widgets/latest/dropdown.js";
      script.defer = true;
      document.body.appendChild(script);

      window.gtranslateSettings = {
        default_language: "en",
        languages: ["en", "ar"],
        wrapper_selector: ".gtranslate_wrapper",
      };

      return () => {
        document.body.removeChild(script);
      };
    }
  }, []);

  return <div className="gtranslate_wrapper">
    <i className="fa-light fa-globe"></i>
  </div>;
});

export default Translator;
