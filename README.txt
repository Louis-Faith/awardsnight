CHRIST EMBASSY AWARDS 2026 — GUEST SELFIE + LIVE PROJECTION BUILD

WHAT IS INCLUDED
- index.html: guest website, selfie/photo upload and share-event control.
- projection.html: full-screen projector gallery with realtime updates.
- admin.html: media-team sign-in dashboard, photo uploads and removal controls.
- supabase-setup.sql: SAFE COMPATIBILITY MIGRATION for the award_photos table already created in your Supabase project.
- config.js: configured with the Project URL and public publishable key you supplied.
- assets/: 2025 event memories and LoveWorld emblem.

IMPORTANT SETUP NOTES
1. In Supabase Storage, confirm that the PUBLIC bucket is named award-photos. Set allowed MIME types to image/jpeg, image/png and image/webp, and set the file-size limit to 8 MB.
2. In Supabase SQL Editor, run supabase-setup.sql. It adds the extra columns needed by this website to your existing award_photos table; it does not drop the table.
3. Realtime for award_photos was already enabled in Database > Publications > supabase_realtime.
4. In Supabase Authentication, create a user account for each authorised media-team member. Keep public sign-ups disabled. Do not share the password or secret/service_role key.
5. Host the entire folder on an HTTPS website. Camera access on phones requires HTTPS (or localhost during testing).
6. Open index.html on the hosted site and test a guest upload. Open projection.html on the laptop connected to the projector.
7. Share the hosted event page through WhatsApp. Create a QR code pointing to that same hosted page after the final website address is known.

INSTANT DISPLAY AND PRIVACY
Guest submissions are publicly visible and can appear on the projector immediately, as requested. A moderator should watch the wall continuously and use the media dashboard to remove unsuitable uploads. A removal cannot prevent a photo from appearing briefly before the moderator acts. Obtain consent before displaying identifiable people, especially minors.

SECURITY NOTES
- config.js contains only the public publishable key intended for browser use. Never add a service_role or secret key to the website.
- The SQL policies allow anonymous guest photo uploads to the award-photos bucket. The 8 MB file-size and image MIME restrictions must be set on the Storage bucket in the Supabase dashboard.
- The media dashboard requires an authenticated Supabase account. Keep account creation restricted to authorised media-team members.

CURRENT LIMITATIONS
- This build supports guest photo uploads, media-team uploads/removal and realtime projection.
- It does not include automated AI image moderation; instant publishing means unsuitable images may briefly appear until removed.
- WhatsApp sharing uses the device's share interface where supported. The final QR code must be generated after the site is hosted and its public URL is known.


LIVE SCREEN FIX
- The projector page now refreshes automatically every 5 seconds as a fallback, even if Supabase Realtime is not enabled.
- Realtime updates are also enabled when the Supabase project is configured for them.
- The projector supports both public_url and photo_url database fields.
- Run the updated supabase-setup.sql in Supabase SQL Editor to ensure the table is included in the supabase_realtime publication.
- Confirm the Storage bucket named award-photos exists and is set to PUBLIC. The SQL setup creates access policies but does not create the bucket itself.
- After uploading the updated website, hard-refresh projection.html (Ctrl+F5) on the projector laptop.


UNIFORM PROJECTOR PHOTO SIZING
- Projector gallery uses a fixed-height grid row for every photo (26vh desktop, 22vh mobile).
- Images fill equal-sized tiles with object-fit: cover, so different original photo dimensions do not resize the live wall.
- Some edges may be cropped to keep the grid neat and consistent.
- Hard refresh projection.html with Ctrl+F5 after uploading the updated files.


PREMIUM LIVE WALL APPEARANCE
- Updated projector page to navy blue and champagne-gold styling with existing church emblem.
- Added a pulsing LIVE indicator, refined event title, subtle gold accents and footer.
- New photos animate in once when first received; existing photos no longer replay their entrance animation on each five-second refresh.
- Existing Supabase upload and retrieval logic is retained.
- Upload all updated website files and hard-refresh projection.html (Ctrl+F5).


NEW PREMIUM FEATURES — BRANDED SELFIE BOOTH + EVENT HIGHLIGHTS
- Guest Selfies now includes a branded photo creator. After selecting/taking a photo, guests can create a navy-and-gold Christ Embassy Awards 2026 frame and download or share the finished JPEG where the phone/browser supports file sharing. The original photo upload flow remains unchanged; the framed download is created locally on the guest's device.
- The homepage now includes an Event Highlights cinematic slideshow. It starts with the ten bundled 2025 memory photographs and, when Supabase is configured, periodically adds the latest guest/event uploads from award_photos.
- Slideshow controls include previous, next, pause/play and fullscreen. It advances automatically every 4.5 seconds.
- These additions use the existing Supabase project and award_photos table; no new table or SQL migration is required.
- Upload the updated index.html, guest.js and styles.css together with the existing project files. Test photo creation on a phone and slideshow/live-photo loading on the hosted HTTPS site.


UPDATED GOLD & BLACK LOGO FRAME — AUTOMATIC ORIENTATION
- The Guest Selfie Booth now uses the approved gold-and-black Awards Night 2026 frame with the Christ Embassy LoveWorld Excel Centre logo on the lower-left branding panel.
- The frame opening is transparent, so guests' photos show through cleanly.
- Portrait uploads automatically create a vertical branded photo; landscape uploads automatically create a horizontal branded photo. The full original photo is fitted without cropping faces or important content.
- Upload the complete updated website folder, including assets/awards-night-frame.png and guest.js. Hard-refresh the guest page (Ctrl+F5) after deployment. No database or SQL changes are required.


2025 / 2026 MEMORY COLLECTIONS
- The homepage now keeps the 2025 archive separate from the 2026 memories collection.
- The 2025 archive now includes all 22 photographs in assets/memory-01.jpg through assets/memory-22.jpg. All 22 appear in the 2025 gallery and cinematic highlights slideshow.
- The dedicated 2026 section loads current event uploads from award_photos and refreshes every 12 seconds.
- The 2025 recap film at assets/2025-memories-film.mp4 includes 28 photographs (the original 22 plus six additional images), keeps portrait and landscape photographs fully visible without cropping, retains the existing title and end cards and original soundtrack, and runs for approximately 1 minute 41 seconds at 1600 × 900. The MP4 is approximately 20.7 MB to stay below the 25 MB GitHub target.
- Upload the complete updated folder so the new video and memory image assets are hosted alongside index.html.
