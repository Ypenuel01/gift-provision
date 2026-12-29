# Donation Payment — React + USSD

A small, responsive React website that lets a donor choose MTN MoMo or Airtel Money and requests that the phone open its USSD dialer.

## Payment flow

- MTN: `*182*1*1*0795376954#`
- Airtel: `*182*1*2*0795376954#`
- Recipient number: `0795376954`

The donor enters the donation amount inside the operator's USSD session if the operator menu asks for it. The website does not collect a Mobile Money PIN.

## Requirements

- Node.js 20.19+ (or a newer compatible LTS release)
- npm
- A modern browser
- For a real USSD test: a mobile phone with the correct SIM and network service

## Run locally

1. Extract the project ZIP.
2. Open the extracted `donation-payment` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Run:

   ```bash
   npm install
   npm run check:config
   npm run dev
   ```

5. Open the local URL printed by Vite, normally `http://localhost:5173`.

To create a production build:

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Important USSD compatibility note

The page uses links in the form `tel:*...%23`, where `%23` represents the final `#` character. This is a request to the operating system to hand the USSD string to a phone application. Browser, operating-system, carrier and device behaviour can differ. Some devices may show a confirmation or SIM-selection prompt; desktop computers and some iOS/browser combinations may not handle USSD links.

A successful page build does **not** prove that the operator accepts the USSD code. Test each link on a real phone with the intended SIM before publishing. If a device does not open the USSD session, the donor can copy the displayed code and dial it manually.

## Payment and security limitations

This project is a USSD launcher, not a payment gateway.

- It cannot confirm that a donation was completed.
- It cannot read the USSD session or verify a transaction.
- It does not receive payment callbacks or store payment records.
- It must never ask the donor to enter a Mobile Money PIN on the website.
- Do not display a success message implying that payment has been received.

For automatic payment confirmation, integrate an official merchant API with server-side credentials, transaction-status verification and provider callbacks/webhooks.

## Before publishing

1. Confirm both USSD codes and the recipient number with the relevant mobile-money operators or account owner.
2. Test both links on Android devices with the appropriate SIM(s), and test any target iPhone devices separately.
3. Verify the on-screen USSD menu, recipient identity and amount flow before asking donors to confirm.
4. Deploy the `dist/` output to a static hosting provider using HTTPS.
5. Add a real organisation name and support contact if donors need help.

## Main files

- `src/paymentConfig.js` — recipient number and network USSD configuration.
- `src/App.jsx` — page layout and payment selection.
- `src/styles.css` — responsive styling.
- `scripts/check-config.mjs` — checks that the supplied codes and dial links remain in the configuration.
