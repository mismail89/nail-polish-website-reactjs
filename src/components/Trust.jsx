import { useEffect, useRef } from "react";

function TrustindexWidget() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Create and append script only once
    const script = document.createElement("script");
    script.src = "https://cdn.trustindex.io/loader.js?45652c937392687e7f26e19e07e";
    script.async = true;
    script.defer = true;

    // Attach it directly inside our container (instead of body)
    if (containerRef.current) {
      containerRef.current.appendChild(script);
    }

    // Clean up on unmount (optional)
    return () => {
      if (containerRef.current?.contains(script)) {
        containerRef.current.removeChild(script);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="trustindex-widget-container"
      style={{ width: "100%", textAlign: "center" }}
    >
      {/* Optional placeholder */}
    </div>
  );
}

export default TrustindexWidget;
