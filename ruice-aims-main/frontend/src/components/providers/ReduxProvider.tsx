"use client";

import type React from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import Loading from "@/app/loading";
import { persistor, store } from "@/lib/redux/store";

export function ReduxProvider({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <Provider store={store}>
      <PersistGate loading={<Loading />} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}
