# Bulk UPI payment + Admin approval

- School dashboard (`dashboard.html`) calculates ₹170 × session student count.
- School scans `assets/upi-qr.png`, enters UTR and payment date/time, and submits one request per academic session.
- Admin dashboard (`ad.html`) has Bulk Fee Approvals. Admin must verify the actual UPI credit manually before approving.
- Approval marks each referenced school student as `status: approved` and `paymentStatus: approved`; rejection marks them `payment_rejected` / `rejected`.

## Required deployment steps
1. Deploy the whole extracted folder, including `assets/upi-qr.png`.
2. In Firebase Console → Realtime Database → Rules, publish `database.rules.json`.
3. The Admin page currently restricts the admin login to verified `kaushalap455@gmail.com`; the rules use that same verified email. If the admin email changes, update both `ad.html` and `database.rules.json`.
4. Run `npm install`, then `npm start` (Netlify Dev).

## Important payment safety
UPI QR payments are not automatically verified by this website. UTR is user-entered and may be forged; check the credit in the receiving bank/UPI app before clicking Approve. The school dashboard creates one request per school/session.
