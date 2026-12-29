/**
 * Payment instructions supplied for this project.
 * Confirm these codes and the receiving account with the relevant operators
 * before publishing the site for real donations.
 */
export const PAYMENT_CONFIG = {
  recipientNumber: "0795376954",
  networks: {
    mtn: {
      id: "mtn",
      name: "MTN MoMo",
      shortName: "MTN",
      code: "*182*1*1*0795376954#",
      // Encode # so it is not interpreted as a URL fragment.
      dialUrl: "tel:*182*1*1*0795376954%23",
      className: "mtn",
    },
    airtel: {
      id: "airtel",
      name: "Airtel Money",
      shortName: "Airtel",
      code: "*182*1*2*0795376954#",
      dialUrl: "tel:*182*1*2*0795376954%23",
      className: "airtel",
    },
  },
};