"use client";

import Checkout from "./Checkout";
import { Loader, Nav } from "./Chrome";
import Hero from "./Hero";
import LaserCursor from "./LaserCursor";
import { MiniReceipt, ReceiptProvider } from "./Receipt";
import { Academic, Ekip, SignOff, Stack } from "./Sections";
import Work from "./Work";

export default function Shop() {
  return (
    <ReceiptProvider>
      <Loader />
      <LaserCursor />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Ekip />
        <Academic />
        <Stack />
        <Checkout />
        <SignOff />
      </main>
      <MiniReceipt />
    </ReceiptProvider>
  );
}
