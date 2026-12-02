export enum Application {
  VIBER = 1,
  RCS = 2,
  SMS = 3,
  APPLE = 4,
  TELEGRAM = 5,
  FACEBOOK = 6,
  ZALO = 7,
  ZALO_ZNS = 8,
  VIBER_BUSINESS = 9, // Not use now
  VIBER_BOT = 10, // Not use now
  WHATSAPP = 11,
  GOOGLE_BUSINESS = 12,
  LIVE_CHAT = 14,
  MMS = 15,
  TELEGRAM_GATEWAY = 16,
  INSTAGRAM = 17,
  // WECOM_CUSTOMER = 18, not use
  // WECOM_CUSTOMER_GROUP = 19, not use
  // WECOM_INTERNAL = 20, not use
  // WECHAT = 21, not use
  // WECOM_COMPANY = 22, not use
  LINE = 23,
  EMAIL = 24
}

export const applicationStr = (id?: number) => {
  switch (id) {
    case Application.RCS:
      return 'RCS';
    case Application.SMS:
      return 'SMS';
    case Application.VIBER:
      return 'VIBER';
    case Application.VIBER_BOT:
      return 'VIBER BOT';
    case Application.VIBER_BUSINESS:
      return 'VIBER BUSINESS';
    case Application.APPLE:
      return 'APPLE';
    case Application.TELEGRAM:
      return 'TELEGRAM';
    case Application.FACEBOOK:
      return 'FACEBOOK';
    case Application.GOOGLE_BUSINESS:
      return 'Google Business Message';
    case Application.ZALO:
      return 'Zalo Official Account';
    case Application.ZALO_ZNS:
      return 'Zalo ZNS';
    case Application.WHATSAPP:
      return 'WHATSAPP';
    case Application.LIVE_CHAT:
      return 'LIVE CHAT';
    case Application.MMS:
      return 'MMS';
    case Application.TELEGRAM_GATEWAY:
      return 'TELEGRAM GATEWAY';
    case Application.INSTAGRAM:
      return 'INSTAGRAM';
    // not use
    // case Application.WECOM_CUSTOMER:
    //   return 'WECOM CUSTOMER';
    // case Application.WECOM_CUSTOMER_GROUP:
    //   return 'WECOM CUSTOMER GROUP'
    // case Application.WECOM_INTERNAL:
    //   return 'WECOM INTERNAL'
    // case Application.WECHAT:
    //   return 'WECHAT';
    // case Application.WECOM_COMPANY:
    //   return 'WECOM COMPANY'
    case Application.LINE:
      return 'LINE'
    default:
      return `${id || ''}`;
  }
};

export enum PARTNER {
  PEACOM = 1,
  GOOGLE = 2,
  GMS = 3,
  VIBER = 4,
  APPLE = 5,
  SINCH = 6,
  ZALO = 7,
  FACEBOOK = 8,
  TELEGRAM = 9,
  // DATALYTIS = 10, not use
  CM = 11,
  BRAND_SMS = 12,
  VIET_GUY = 13,
  INFO_BIP = 14,
  CHATWOOT = 15,
  TILEDESK = 16,
  TSEL = 17,
  IRIS = 18,
  IC = 19,
  EUTOPIA = 20,
  ALIBABA = 21,
  TELIN = 22,
  VFIRST = 23,
  DOTGO = 24,
  AURA = 25,
  GAPIT = 26,
  // WECOM = 27, not use
  MMP_MULTI_ROUTE = 28,
  YULORE = 29,
  VIET_GUY_SMPP = 30,
  TANLA = 31,
  CAKRA = 32,
  SMS_INTERNATIONAL_VIETGUY = 33,
  MIKA = 34,
  SMPP = 35,
  METFONE = 36,
  RADICA = 37,
  INTERNATIONAL_AURA = 38,
  VIHAT = 39,
  IOH = 40,
  TENCENT = 41,
  SGLOBAL = 42,
  LINE = 43,
  BYTE_DANCE = 44,
  VAS = 45,
  PA = 46,
  XL_SMART = 47
}

export const partnerStr = (id: PARTNER | null) => {
  switch (id) {
    case PARTNER.PEACOM:
      return 'MMP';
    case PARTNER.GOOGLE:
      return 'GOOGLE';
    case PARTNER.GMS:
      return 'GMS';
    case PARTNER.VIBER:
      return 'VIBER';
    case PARTNER.APPLE:
      return 'APPLE';
    case PARTNER.SINCH:
      return 'SINCH';
    case PARTNER.ZALO:
      return 'ZALO';
    case PARTNER.FACEBOOK:
      return 'FACEBOOK';
    case PARTNER.TELEGRAM:
      return 'TELEGRAM';
    case PARTNER.CM:
      return 'CM';
    case PARTNER.BRAND_SMS:
      return 'BRAND SMS (VMG)';
    case PARTNER.VIET_GUY:
      return 'VIET GUY';
    case PARTNER.INFO_BIP:
      return 'INFOBIP';
    case PARTNER.CHATWOOT:
      return 'CHATWOOT';
    case PARTNER.TILEDESK:
      return 'TILEDESK';
    case PARTNER.TSEL:
      return 'TSEL';
    case PARTNER.IRIS:
      return 'IRIS';
    case PARTNER.IC:
      return 'INTER CONNECTION';
    case PARTNER.EUTOPIA:
      return 'EUTOPIA';
    case PARTNER.ALIBABA:
      return 'ALIBABA';
    case PARTNER.VFIRST:
      return 'VFIRST';
    case PARTNER.TELIN:
      return 'TELIN';
    case PARTNER.DOTGO:
      return 'DOTGO';
    // not use
    // case PARTNER.DATALYTIS:
    //   return 'DATALYTIS';
    case PARTNER.AURA:
      return 'AURA';
    case PARTNER.GAPIT:
      return 'GAPIT';
    case PARTNER.MMP_MULTI_ROUTE:
      return 'MMP Multi Route'
    case PARTNER.YULORE:
      return 'YULORE'
    case PARTNER.VIET_GUY_SMPP:
      return 'VIET GUY SMPP'
    case PARTNER.TANLA:
      return 'TANLA'
    case PARTNER.CAKRA:
      return 'CAKRA'
    case PARTNER.SMS_INTERNATIONAL_VIETGUY:
      return 'SMS INTERNATIONAL VIETGUY'
    case PARTNER.MIKA:
      return 'MIKA'
    case PARTNER.SMPP:
      return 'SMPP'
    case PARTNER.METFONE:
      return 'METFONE'
    case PARTNER.RADICA:
      return 'RADICA'
    case PARTNER.INTERNATIONAL_AURA:
      return 'INTERNATIONAL AURA'
    case PARTNER.VIHAT:
      return 'VIHAT'
    case PARTNER.IOH:
      return 'IOH'
    case PARTNER.TENCENT:
      return 'TENCENT'
    case PARTNER.SGLOBAL:
      return 'SGLOBAL'
    // not use
    // case PARTNER.WECOM:
    //   return 'WECOM'
    case PARTNER.LINE:
      return 'LINE'
    case PARTNER.VAS:
      return 'VAS'
    case PARTNER.XL_SMART:
      return 'XL SMART'
    default:
      return '';
  }
};

export const isBotApplication = (appId: string | number) => {
  return [
    Application.VIBER_BOT,
    Application.APPLE,
    Application.TELEGRAM,
    Application.FACEBOOK,
    Application.ZALO,
    Application.GOOGLE_BUSINESS,
    Application.LIVE_CHAT,
    Application.INSTAGRAM,
    // not use
    // Application.WECOM_CUSTOMER,
    // Application.WECOM_CUSTOMER_GROUP,
    // Application.WECOM_INTERNAL,
    // Application.WECHAT,
    // Application.WECOM_COMPANY,
    Application.LINE
  ].includes(Number(appId));
};

export const isOAApplication = (appId: string | number) => {
  return [
    Application.RCS,
    Application.SMS,
    Application.ZALO_ZNS,
    Application.ZALO,
    Application.WHATSAPP,
    Application.MMS,
    Application.VIBER_BUSINESS,
    Application.VIBER,
    Application.VIBER_BOT,
    Application.TELEGRAM_GATEWAY,
    Application.TELEGRAM,
  ].includes(Number(appId));
};

export interface ApplicationInfo {
  setting?: Record<string, unknown>;
  applicationId: Application;
  id: string; // Official Account username - Mapping with Partner OfficialAccount ID, or bot uri
  publicId?: string; // Public ID of Application Channel
  partnerId: PARTNER;
}

export enum PLATFORM {
  PEACOM = "PEACOM",
  TSEL = "TSEL",
  TNG = "TNG",
  MSH_VNA = "MSH_VNA",
  GTS = "GTS",
  SINGTEL = "SINGTEL",
  TELIN = "TELIN",
  GO_MESSAGE = "GOMESSAGE",
  MOBIFONE_GLOBAL = "MOBIFONE_GLOBAL",
  MESSAVY = "MESSAVY",
  RADICA = "RADICA",
  METFONE = "METFONE",
}
