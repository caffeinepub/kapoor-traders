# Specification

## Summary
**Goal:** Fix the WhatsApp click-to-chat flow to use the correct business phone number (6284051657) everywhere in the frontend.

**Planned changes:**
- Update `frontend/src/config/whatsapp.ts` so `WHATSAPP_CONFIG.phoneNumber` is set to `"6284051657"`.
- Ensure all WhatsApp actions (e.g., header “Chat on WhatsApp” and booking confirmation “Complete Order on WhatsApp”) build `wa.me` links using `WHATSAPP_CONFIG.phoneNumber` rather than any hard-coded number.
- Remove/replace any remaining hard-coded WhatsApp phone numbers in the frontend so all WhatsApp links consistently reference the config value.

**User-visible outcome:** Clicking any WhatsApp button in the app opens a chat link starting with `https://wa.me/6284051657`.
