export enum API_PARTNER {
  PEACOM = 1,
  // VNA = 2, not use
  // K_PLUS = 3, not use
  OpenAI = 4,
  GeminiAI = 5,
  GoogleGeocoding = 6
}

export enum API {
  GET = 'get', POST = 'post',
  // K_PLUS_VALIDATE_SMART_CARD = 'kplusValidateSmartCard', not use
  // K_PLUS_GET_SMART_CARD = 'kplusGetSmartCard', not use
  SET_VARIABLE = 'setVariable',
  // OPEN_AI_GET_MESSAGE = 'getMessageByOpenAICompletion', not use
  // OPEN_AI_GET_IMAGE = 'getImageByOpenAI', not use
  TICKET_TAG = 'ticketTagByTemplateApi',
  TICKET_TAG_AND_ASSIGN = 'ticketAssignAndTagByTemplateApi',
  TICKET_CLOSE = 'closeTicketByTemplateApi'
}
