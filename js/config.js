/* ------------------------------------------------------------------
   Site configuration — edit this file only; no need to touch form.js

   TEXT values (names, addresses, bank name …) can be written three ways:
     "plain text"                                  → shown as-is in every language
     { hant: "繁體", hans: "简体", en: "English" } → one version per language
   If you leave hans empty it is converted automatically from hant.
   If you leave a language out it falls back to the others.
   Numbers (phone, fax, account no.) and e-mail are plain strings.
   ------------------------------------------------------------------ */
window.JNU_CONFIG = {
  // Receiver URL. Either the Cloudflare Worker  https://<worker-or-api-domain>/api/apply
  // (preferred, see ~/Claude/jinan/worker/README.md) or a Google Apps Script /exec URL.
  // Leave empty to run in DEMO mode (nothing is sent anywhere).
  ENDPOINT: "https://jnuhkaa-join-api.folliciahaircare.workers.dev/api/apply",

  // Cloudflare Turnstile site key (public). Leave empty to disable the human check.
  // The matching secret lives in the Worker (TURNSTILE_SECRET).
  TURNSTILE_SITEKEY: "0x4AAAAAAFMxOmvnCk0ahLAY",

  // Logo: the association mark (same file as the website, src/assets/brand/logo-mark.png)
  LOGO: "assets/logo.png",

  // Association name (header, footer, browser tab title)
  ORG: {
    hant: "暨南大學香港校友會",
    hans: "暨南大学香港校友会",
    en: "Jinan University Hong Kong Alumni Association"
  },

  FEE_BASIC: 100,            // HK$ — basic member
  MAX_FILE_MB: 5,

  // Contact shown on the success page and in the data statement.
  // From the association's website (聯絡我們), filled 2026-12-17. Fax is also where bank pay-in slips go.
  CONTACT: {
    address: {
      hant: "九龍尖沙咀彌敦道58號\n美麗都大廈9字D1室",   // \n = line break on the success page and in the data statement
      hans: "",
      en: "Flat D1, 9/F, Mirador Mansion,\n58 Nathan Road, Tsim Sha Tsui, Kowloon"
    },
    phone: "2367 6211", fax: "2367 6216", whatsapp: "+852 6826 2802", email: "jinanhk@yahoo.com",
    // The current site has no HTTPS; switch to https:// when the new site is live.
    website: "http://www.jnuhkaa.org"
  },

  // Payment details. TODO: fill in when received. Empty values show "to be confirmed".
  // Never commit private account details to a public repo — see README.
  PAYMENT: {
    // 轉數快 FPS and 微信支付 WeChat Pay: put the QR images in assets/ (PNG/JPG) and set the paths.
    // Until a file exists the form shows a "QR code to be provided" placeholder.
    fpsQr: "assets/qr-fps.png",
    wechatQr: "assets/qr-wechat.png",
    fps: "",                                   // 轉數快 FPS ID / phone (optional, shown under the QR)
    // 銀行入數 Bank deposit (the pay-in slip is faxed to CONTACT.fax)
    payee:   { hant: "", hans: "", en: "" },   // 存入戶口名稱 account name (also shown under the QR codes)
    bank:    { hant: "", hans: "", en: "" },   // 銀行 bank
    account: ""                                // 帳號 account number
  }
};
