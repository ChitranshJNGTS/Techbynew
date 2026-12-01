
import { useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";

const INACTIVITY_LIMIT = 60 * 60 * 1000; // 1 hour
const ACTIVITY_KEY = "adminLastActivityAt";

export default function AdminSessionGuard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    let timeout;

    const logout = () => {
      localStorage.removeItem("adminToken");
      localStorage.removeItem(ACTIVITY_KEY);
      navigate("/admin/login", { replace: true });
    };

    const resetTimer = () => {
      const lastActivity = Number(
        localStorage.getItem(ACTIVITY_KEY) || 0
      );

      const elapsed = Date.now() - lastActivity;

      if (lastActivity && elapsed >= INACTIVITY_LIMIT) {
        logout();
        return;
      }

      localStorage.setItem(ACTIVITY_KEY, String(Date.now()));

      clearTimeout(timeout);
      timeout = setTimeout(logout, INACTIVITY_LIMIT);
    };

    const handleActivity = () => {
      resetTimer();
    };

    const handleStorage = (event) => {
      if (event.key === "adminToken" && !event.newValue) {
        navigate("/admin/login", { replace: true });
      }

      if (event.key === ACTIVITY_KEY && event.newValue) {
        clearTimeout(timeout);

        const elapsed = Date.now() - Number(event.newValue);
        const remaining = INACTIVITY_LIMIT - elapsed;

        if (remaining <= 0) {
          logout();
        } else {
          timeout = setTimeout(logout, remaining);
        }
      }
    };

    // Initialize activity time for existing sessions
    if (!localStorage.getItem(ACTIVITY_KEY)) {
      localStorage.setItem(ACTIVITY_KEY, String(Date.now()));
    }

    resetTimer();

    const events = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ];

    events.forEach((event) =>
      window.addEventListener(event, handleActivity, { passive: true })
    );

    window.addEventListener("storage", handleStorage);

    return () => {
      clearTimeout(timeout);

      events.forEach((event) =>
        window.removeEventListener(event, handleActivity)
      );

      window.removeEventListener("storage", handleStorage);
    };
  }, [navigate]);

  if (!localStorage.getItem("adminToken")) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
