"use client";

import EntrancePage from "../entrance/entrance-page";

/** Keep the original interactive water login and the existing /login destination. */
export default function LoginClient() {
  return <EntrancePage defaultReturnTo="/profile" redirectAuthenticated />;
}
