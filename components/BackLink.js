import { useEffect, useState } from "react";

/**
 * Back to the home page, except for someone who came from the phone app
 * (?app, remembered for the tab): the stores don't let the app lead to a page
 * that sells plans.
 */
export default function BackLink() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("app")) {
      sessionStorage.setItem("fromApp", "1");
    }
    setShow(!sessionStorage.getItem("fromApp"));
  }, []);
  return show ? (
    <a href="/" className="back-btn">← Back</a>
  ) : null;
}
