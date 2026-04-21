import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us — UrbanGuest",
  description:
    "Get in touch with UrbanGuest. Based at F-27, Magarpatta City, Pune. Talk to us about rental management, lodging, or real estate.",
};

export default function ContactPage() {
  return <ContactClient />;
}
