import { PARTNER } from '../../Application';

export const RCS_MAX_RICH_CARD = 10
export const RCS_MIN_RICH_CARD = 2
export const RCS_STANDALONE_RICH_CARD_LENGTH = 1
export const SUGGESTION_TEXT_MAX_LENGTH = 25;

export enum RcsRichCardType {
  STANDALONE = "STANDALONE",
  CAROUSEL = "CAROUSEL",
}

export enum RcsRichCardOrientation {
  UNSPECIFIED = "CARD_ORIENTATION_UNSPECIFIED",
  HORIZONTAL = "HORIZONTAL",
  VERTICAL = "VERTICAL",
}

export enum RcsRichCardImageAlign {
  UNSPECIFIED = "THUMBNAIL_IMAGE_ALIGNMENT_UNSPECIFIED",
  LEFT = "LEFT",
  RIGHT = "RIGHT",
}

export enum RcsCardWidth {
  CARD_WIDTH_UNSPECIFIED = 'CARD_WIDTH_UNSPECIFIED',
  SMALL = 'SMALL',
  MEDIUM = 'MEDIUM'
}

export enum RcsCardHeight {
  HEIGHT_UNSPECIFIED = 'HEIGHT_UNSPECIFIED',
  SHORT = 'SHORT',
  MEDIUM = 'MEDIUM',
  TALL = 'TALL'
}

export const RCS_TANLA_IOH_PARTNERS: number[] = [PARTNER.TANLA, PARTNER.IOH];

export const RCS_VIEW_LOCATION_PARTNERS: number[] = [PARTNER.GOOGLE, PARTNER.TANLA, PARTNER.IOH];

export const RCS_TYPING_INDICATOR_PARTNERS: number[] = [PARTNER.GOOGLE, PARTNER.TANLA, PARTNER.IOH];

export const RCS_READ_RECEIPT_PARTNERS: number[] = [PARTNER.GOOGLE, PARTNER.TANLA, PARTNER.IOH];

export const RCS_VIEW_LOCATION_POSTBACK_MAX = {
  GOOGLE: 2048,
  TANLA_IOH: 120,
};

export const isRcsTanlaIohPartner = (partnerId?: number | string | null): boolean =>
  RCS_TANLA_IOH_PARTNERS.includes(Number(partnerId));

export const isRcsViewLocationSupported = (partnerId?: number | string | null): boolean =>
  RCS_VIEW_LOCATION_PARTNERS.includes(Number(partnerId));

export const rcsViewLocationPostbackMax = (partnerId?: number | string | null): number =>
  isRcsTanlaIohPartner(partnerId)
    ? RCS_VIEW_LOCATION_POSTBACK_MAX.TANLA_IOH
    : RCS_VIEW_LOCATION_POSTBACK_MAX.GOOGLE;

export enum RcsSuggestionResponseType {
  REPLY = 'REPLY',
  ACTION = 'ACTION',
}

export interface RcsSuggestionResponse {
  type: RcsSuggestionResponseType;
  text: string;
  postbackData: string;
}

export enum RcsRevokeResult {
  REVOKED = 'REVOKED',
  REQUESTED = 'REQUESTED',
}

export enum RcsReadReceiptResult {
  READ_SENT = 'READ_SENT',
}

export enum RcsMultipartOrder {
  TEXT_FILE = 'text,file',
  FILE_TEXT = 'file,text',
}

export const RCS_MULTIPART_PARTNERS: number[] = [PARTNER.TANLA, PARTNER.IOH];

export const RCS_MULTIPART_FILE_MAX_SIZE = 10 * 1024 * 1024;

export const RCS_MULTIPART_TEXT_MAX_LENGTH = 2500;

export const isRcsMultipartSupported = (partnerId?: number | string | null): boolean =>
  RCS_MULTIPART_PARTNERS.includes(Number(partnerId));
