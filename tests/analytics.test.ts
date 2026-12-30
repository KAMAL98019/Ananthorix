import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { contactEventFor } from "../app/lib/analytics";
import { whatsAppHref } from "../app/content/contact";

describe("contact click tracking", () => {
  test("recognises WhatsApp, phone and email links only", () => {
    assert.equal(contactEventFor(whatsAppHref("CRM software")), "whatsapp_click");
    assert.equal(contactEventFor("tel:+919842744566"), "phone_click");
    assert.equal(contactEventFor("mailto:info@anantorix.com"), "email_click");
    assert.equal(contactEventFor("/contact"), null);
    assert.equal(contactEventFor("https://sssfurniture.co.in/"), null);
  });
});
