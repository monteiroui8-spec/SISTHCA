import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

export function PageLoader() {
  const status = useRouterState({ select: (s) => s.status });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (status === "pending") setVisible(true);
    else {
      const t = setTimeout(() => setVisible(false), 250);
      return () => clearTimeout(t);
    }
  }, [status]);

  return (
    <div
      className={`fixed left-0 right-0 top-0 z-[60] h-0.5 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="relative h-full w-full overflow-hidden bg-primary/15">
        <div
          className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-primary to-transparent"
          style={{ animation: "progress 1.2s ease-in-out infinite" }}
        />
      </div>
    </div>
  );
}
