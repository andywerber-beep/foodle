"use client";

import React from "react";
import AppShell from "../../components/AppShell";
import VenueDetailsForm from "../../components/VenueDetailsForm";

export default function RegisterPage() {
  return (
    <AppShell subHeader="Apply to Join">
      <VenueDetailsForm />
    </AppShell>
  );
}