export enum AclActionType {
  OWNER = 1,
  PARTIAL = 2,
  FULL = 3,
  BACK_OFFICE = 4,
  SYSTEM_ADMIN = 5,
}

// max=267

export const PERMISSION = {
  COMPANY: {
    READ: 1,
    CREATE: 2,
    UPDATE: 3,
    DELETE: 4,
    TOPUP: 23,
    EDIT_BILLING: 24,
    TRANSACTION_HISTORY: 25,
    VERIFY_KYC: 73,
    SETTING: 146,
  },
  OWN_COMPANY: {
    PROFILE: 161,
    RESET_PASSWORD: 214
  },
  CONTACT: {
    READ: 5,
    CREATE: 6,
    UPDATE: 7,
    DELETE: 8,
    VISIBLE_PHONE: 196,
    SECURE: 202,
    EXPORT: 267, // Export contacts to a file (background task)
  },
  BOT: {
    READ: 15,
    CREATE: 16,
    UPDATE: 17,
    DELETE: 18,
    START_STOP: 44,
    SETTING: 159,
    SYNC_CONVERSATION: 177,
  },
  OFFICIAL_ACCOUNT: {
    READ: 19,
    CREATE: 20,
    UPDATE: 21,
    DELETE: 22,
    START_STOP: 39,
    SETTING: 160,
  },
  // not use
  // AIRLINE_DASHBOARD: {
  //   GENERAL: 26,
  // },
  // not use
  // INTERNAL_AIRLINE: {
  //   READ: 27,
  //   CREATE: 28, // NOT USED
  //   UPDATE: 29, // NOT USED
  //   DELETE: 30, // NOT USED
  //   IMPORT: 62,
  //   SEND_MESSAGE: 63,
  //   SETTING: 64,
  //   EDIT_PASSENGER: 65,
  //   BROADCAST: 72,
  // },
  PHONE_BULK_CHECK: {
    READ: 31,
    CREATE: 32,
  },
  TEMPLATE: {
    READ: 33,
    CREATE: 34,
    UPDATE: 35,
    DELETE: 36,
    BACK_OFFICE_REVIEW: 37,
    BACK_OFFICE_APPROVE: 38, // TODO: NO NEED, because BO only approve when they have review
  },
  USER_MANAGEMENT: {
    READ: 40,
    CREATE: 41,
    INVITE: 41,
    UPDATE: 42,
    DISABLE: 43,
    DELETE: 82,
  },
  BULK_CAMPAIGN: {
    READ: 45,
    CREATE: 46,
    UPDATE: 47,
    DELETE: 48,
    DELETE_CONTACT: 83,
    IMPORT_PARTNER_CONTACT: 203,
    BROADCAST: 239,
    UPLOAD_FILE: 240
  },
  BLACK_LIST: {
    READ: 52,
    CREATE: 53,
    UPDATE: 54,
    DELETE: 55,
    GLOBAL: 57,
  },
  LABEL: {
    READ: 58,
    CREATE: 59,
    UPDATE: 60,
    DELETE: 61,
  },
  CHAT: {
    READ: 66,
    LIVE_AGENT: 67, // Join and Leave,
    DASHBOARD: 186,
    REPORT: 237,
    INTERNAL: 265, // Send and view internal messages (message.sendType = SEND_TYPE.INTERNAL)
    TRANSFER_TEAM_MEMBER: 266, // Ticket owner assigns a Team Manager of an agent group to the ticket
  },
  COMPLIANCE: {
    READ: 68,
    CREATE: 69,
    UPDATE: 70,
    DELETE: 71,
  },
  LEAD: {
    READ: 74,
    CREATE: 75,
    UPDATE: 76,
    DELETE: 77,
  },
  TEMPLATE_LIBRARY: {
    READ: 78, // NOT USE, because everyone can show this page
    CREATE: 79,
    UPDATE: 80,
    DELETE: 81,
  },
  DASHBOARD: {
    REPORT_BALANCE_CHANNEL: 49, // Show company balance, and detail cost of each channel
    REPORT_OFFICIAL_ACCOUNT: 50, // Show summary information of each channel like last send, delivery, receive
    REPORT_COMPANY: 51,
    REPORT_BULK_CAMPAIGN: 56,
  },
  SYSTEM_SETTING: {
    RESET: 84,
    LADING_PAGE: 112,
    CDR: 191
  },
  ONBOARDING_MANAGEMENT: {
    // Not use now for onboarding
    READ: 85,
    BACK_OFFICE_REVIEW: 86,
    BACK_OFFICE_APPROVE: 87,
  },
  BILLING_CDR: {
    READ: 88,
    CREATE: 89,
    DELETE: 90,
    SETTING: 145,
    CREATE_SMS: 227,
    MONTHLY_BILLING: 238
  },
  API_KEY: {
    READ: 91,
    CREATE: 92,
    UPDATE: 93,
    DELETE: 94,
  },
  CUSTOMER: {
    READ: 95,
    CREATE: 96,
    UPDATE: 97,
    DELETE: 98,
    SETTING: 111,
  },
  TICKET: {
    READ: 99,
    CREATE: 100,
    UPDATE: 101,
    DELETE: 102,
    ASSIGN: 147,
    TRANSFER: 148,
    DASHBOARD: 185,
    CREATE_PIN: 187,
    DELETE_PIN: 188,
  },
  AGENT_GROUP: {
    READ: 103,
    CREATE: 104,
    UPDATE: 105,
    DELETE: 106,
  },
  TICKET_CATEGORY: {
    READ: 107,
    CREATE: 108,
    UPDATE: 109,
    DELETE: 110,
  },
  SEGMENT: {
    READ: 113,
    CREATE: 114,
    UPDATE: 115,
    DELETE: 116,
  },
  // not use
  // PRODUCT: {
  //   READ: 117,
  //   CREATE: 118,
  //   UPDATE: 119,
  //   DELETE: 120,
  //   SETTING: 176,
  //   IMPORT_SYSTEM: 220
  // },
  // not use
  // INVOICE: {
  //   READ: 121,
  //   CREATE: 122,
  //   UPDATE: 123,
  //   DELETE: 124,
  // },
  BRANCH: {
    READ: 125,
    CREATE: 126,
    UPDATE: 127,
    DELETE: 128,
  },
  REPLY_TEMPLATE: {
    READ: 129,
    CREATE: 130,
    UPDATE: 131,
    DELETE: 132,
  },
  COMPANY_ROLE: {
    READ: 133,
    CREATE: 134,
    UPDATE: 135,
    DELETE: 136,
  },
  // not use
  // PRODUCT_CATEGORY: {
  //   READ: 137,
  //   CREATE: 138,
  //   UPDATE: 139,
  //   DELETE: 140,
  // },
  COMPANY_MEMBER: {
    READ: 141,
    CREATE: 142,
    UPDATE: 143,
    DELETE: 144,
    SETTING: 153,
    DISABLE: 190,
    INVITE: 219,
  },
  CRM_PROFILE: {
    READ: 149,
    CREATE: 150,
    UPDATE: 151,
    DELETE: 152,
  },
  SLA: {
    READ: 154,
    CREATE: 155,
    UPDATE: 156,
    DELETE: 157,
    SETTING: 158,
  },
  // not use
  // PAYMENT: {
  //   READ: 162,
  //   SETTING: 163,
  //   CREATE: 168,
  //   UPDATE: 169,
  //   DELETE: 170,
  // },
  // not use
  // BROADCAST: {
  //   CREATE: 164,
  //   UPDATE: 166,
  //   DELETE: 167,
  //   READ: 165,
  // },
  AUDIT: {
    READ: 171,
  },
  // not use
  // ORDER: {
  //   READ: 172,
  //   CREATE: 173,
  //   UPDATE: 174,
  //   DELETE: 175,
  // },
  FUNCTION_TARIFF: {
    READ: 178,
    CREATE: 179,
    DELETE: 180,
  },
  COMPANY_FUNCTION: {
    READ: 181,
    CREATE: 182,
    UPDATE: 183,
    DELETE: 184,
  },
  CHANNEL: {
    REQUEST: 189,
    READ: 192,
    CREATE: 193,
    UPDATE: 194,
    DELETE: 195,
    LIVE_MESSAGE: 197,
    REVIEW: 246,
    RCS_LAUNCH: 255,
    SYNC_CONVERSATION: 256
  },
  // not use
  // PRODUCT_PARTNER: {
  //   READ: 198,
  //   CREATE: 199,
  //   UPDATE: 200,
  //   DELETE: 201,
  //   DASHBOARD_ESIM: 213
  // },
  MONITOR: {
    BULK: 204
  },
  // not use
  // LANDING_PAGE: {
  //   READ: 205,
  //   CREATE: 206,
  //   UPDATE: 207,
  //   DELETE: 208
  // },
  // not use
  // INVENTORY: {
  //   READ: 209,
  //   CREATE: 210,
  //   UPDATE: 211,
  //   DELETE: 212
  // },
  COUPON: {
    READ: 215,
    CREATE: 216,
    UPDATE: 217,
    DELETE: 218
  },
  MULTI_ROUTE: {
    READ: 221,
    CREATE: 222,
    UPDATE: 223,
    DELETE: 224
  },
  CARRIER: {
    REPORT: 225,
    REPORT_SMS: 226,
    CDR: 236
  },
  MONITOR_PROFILE: {
    READ: 228,
    CREATE: 229,
    UPDATE: 230,
    DELETE: 231
  },
  MONITOR_ALERT: {
    READ: 232,
    CREATE: 233,
    UPDATE: 234,
    DELETE: 235
  },
  SMPP: {
    READ: 241,
    CREATE: 242,
    UPDATE: 243,
    DELETE: 244
  },
  STORAGE:{
    VIEW: 247,
    DELETE: 248
  },
  FINANCE:{
    MARGIN: 245
  },
  // not use
  // ECOMMERCE_ORDER: {
  //   READ: 249,
  //   UPDATE: 250,
  // },
  // not use
  // PRODUCT_SERVICE: {
  //   READ: 251,
  //   CREATE: 252,
  //   UPDATE: 253,
  //   DELETE: 254
  // },
  SURVEY: {
    READ: 257,
    CREATE: 258,
    UPDATE: 259,
    DELETE: 260
  },
  // not use
  // EC_WAREHOUSE: {
  //   READ: 261,
  //   CREATE: 262,
  //   UPDATE: 263,
  //   DELETE: 264
  // }
};

// MAX= 264
export interface ActionDescription {
  actionId: number;
  name: string;
  enableType: boolean;
  maxType?: number;
  listType?: Array<AclActionType>;
  description?: string;
}
