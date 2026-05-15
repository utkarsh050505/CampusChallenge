import React, { useMemo, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { AppNavigator } from "./navigation/AppNavigator";

export default function App() {
  const [session, setSession] = useState(null);

  const auth = useMemo(
    () => ({
      session,
      login: (payload) => setSession(payload),
      logout: () => setSession(null)
    }),
    [session]
  );

  return (
    <NavigationContainer>
      <AppNavigator auth={auth} />
    </NavigationContainer>
  );
}
