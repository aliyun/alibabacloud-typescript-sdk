// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSessionScanMessagesResponseBodyItemsCreditConfirmationCandidates extends $dara.Model {
  /**
   * @remarks
   * The display name of the skill.
   * 
   * @example
   * Sales report
   */
  displayName?: string;
  /**
   * @remarks
   * The unique code of the skill.
   * 
   * @example
   * sales-report
   */
  skillCode?: string;
  static names(): { [key: string]: string } {
    return {
      displayName: 'displayName',
      skillCode: 'skillCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      displayName: 'string',
      skillCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSessionScanMessagesResponseBodyItemsCreditConfirmation extends $dara.Model {
  /**
   * @remarks
   * The list of target skills available for selection.
   * 
   * @example
   * [{"skillCode":"sales-report","displayName":"Sales report"}]
   */
  candidates?: ListSessionScanMessagesResponseBodyItemsCreditConfirmationCandidates[];
  /**
   * @remarks
   * The turn ID that generated the candidates, which is used as the confirmationTurnId during confirmation.
   * 
   * @example
   * gen-01
   */
  sourceTurnId?: string;
  static names(): { [key: string]: string } {
    return {
      candidates: 'candidates',
      sourceTurnId: 'sourceTurnId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      candidates: { 'type': 'array', 'itemType': ListSessionScanMessagesResponseBodyItemsCreditConfirmationCandidates },
      sourceTurnId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.candidates)) {
      $dara.Model.validateArray(this.candidates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSessionScanMessagesResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The text content. The value cannot be empty and can contain up to 20,000 characters.
   * 
   * @example
   * Summarize reasons by position
   */
  content?: string;
  /**
   * @remarks
   * The time when the record was created. The time is displayed in UTC.
   * 
   * @example
   * 2026-12-14T01:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The candidates and source turn returned when the user is required to select a skill.
   * 
   * @example
   * {"sourceTurnId":"gen-01","candidates":[{"skillCode":"sales-report","displayName":"Sales report"}]}
   */
  creditConfirmation?: ListSessionScanMessagesResponseBodyItemsCreditConfirmation;
  /**
   * @remarks
   * The turn ID of the custom analysis, which is used to locate the answer within the same execution.
   * 
   * @example
   * gen-01
   */
  generationId?: string;
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * msg-22
   */
  messageId?: string;
  /**
   * @remarks
   * The message role. A value of user indicates the questioner, and assistant indicates the assistant.
   * 
   * @example
   * assistant
   */
  role?: string;
  /**
   * @remarks
   * The message status. A value of COMPLETED indicates that the message is completed.
   * 
   * @example
   * COMPLETED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      createdAt: 'createdAt',
      creditConfirmation: 'creditConfirmation',
      generationId: 'generationId',
      messageId: 'messageId',
      role: 'role',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      createdAt: 'string',
      creditConfirmation: ListSessionScanMessagesResponseBodyItemsCreditConfirmation,
      generationId: 'string',
      messageId: 'string',
      role: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.creditConfirmation && typeof (this.creditConfirmation as any).validate === 'function') {
      (this.creditConfirmation as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSessionScanMessagesResponseBodyUnacceptedGenerations extends $dara.Model {
  /**
   * @remarks
   * The message ID of the assistant\"s answer in the current turn.
   * 
   * @example
   * msg-22
   */
  assistantMessageId?: string;
  /**
   * @remarks
   * The time when the record was created. The time is displayed in UTC.
   * 
   * @example
   * 2026-12-14T01:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The public failure reason. This parameter is empty if the generation is successful.
   * 
   * @example
   * Analysis materials are unavailable
   */
  failureReason?: string;
  /**
   * @remarks
   * The turn ID of the custom analysis, which is used to locate the answer within the same execution.
   * 
   * @example
   * gen-01
   */
  generationId?: string;
  /**
   * @remarks
   * The generation status. Valid values: QUEUED (queued), RUNNING (generating), SUCCESS (successful), FAILED (failed), and CANCELLED (canceled).
   * 
   * @example
   * SUCCESS
   */
  generationStatus?: string;
  /**
   * @remarks
   * The processing phase of the generation in the current turn.
   * 
   * @example
   * PREPARING
   */
  phase?: string;
  /**
   * @remarks
   * The original question content, which is visible only to the original questioner.
   * 
   * @example
   * Summarize reasons by position
   */
  question?: string;
  /**
   * @remarks
   * The acceptance status of the generation request. A value of PENDING indicates pending acceptance, and ACCEPTED indicates accepted.
   * 
   * @example
   * ACCEPTED
   */
  submitStatus?: string;
  static names(): { [key: string]: string } {
    return {
      assistantMessageId: 'assistantMessageId',
      createdAt: 'createdAt',
      failureReason: 'failureReason',
      generationId: 'generationId',
      generationStatus: 'generationStatus',
      phase: 'phase',
      question: 'question',
      submitStatus: 'submitStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assistantMessageId: 'string',
      createdAt: 'string',
      failureReason: 'string',
      generationId: 'string',
      generationStatus: 'string',
      phase: 'string',
      question: 'string',
      submitStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSessionScanMessagesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The identifier of the reason why the operation cannot be performed currently. This parameter is empty if the operation can be performed.
   * 
   * @example
   * ANALYSIS_RESULT_NOT_READY
   */
  blockedReason?: string;
  /**
   * @remarks
   * Specifies whether the current execution allows a new round of follow-up questions. The value is always false for semantic optimization.
   * 
   * @example
   * true
   */
  canContinue?: boolean;
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. A backend error code such as ERR.* or InvalidParameter.* indicates failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * Specifies whether there are earlier messages.
   * 
   * @example
   * false
   */
  hasMore?: boolean;
  /**
   * @remarks
   * The initial report message ID of the current execution.
   * 
   * @example
   * msg-01
   */
  initialAssistantMessageId?: string;
  /**
   * @remarks
   * The list of result messages on the current page.
   * 
   * @example
   * [{"messageId":"msg-22","role":"assistant","content":"Summarize reasons by position","status":"COMPLETED","createdAt":"2026-12-14T01:00:00Z"}]
   */
  items?: ListSessionScanMessagesResponseBodyItems[];
  /**
   * @remarks
   * The error description. This parameter is empty if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The cursor used to retrieve earlier failed turns.
   * 
   * @example
   * gen-03
   */
  nextBeforeFailedGenerationId?: string;
  /**
   * @remarks
   * The cursor used to retrieve earlier messages.
   * 
   * @example
   * msg-21
   */
  nextBeforeMessageId?: string;
  /**
   * @remarks
   * The request tracking ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * The failed turns that are not accepted by the generation service.
   * 
   * @example
   * [{"generationId":"gen-01","assistantMessageId":"msg-22","generationStatus":"SUCCESS","submitStatus":"ACCEPTED"}]
   */
  unacceptedGenerations?: ListSessionScanMessagesResponseBodyUnacceptedGenerations[];
  static names(): { [key: string]: string } {
    return {
      blockedReason: 'blockedReason',
      canContinue: 'canContinue',
      code: 'code',
      hasMore: 'hasMore',
      initialAssistantMessageId: 'initialAssistantMessageId',
      items: 'items',
      message: 'message',
      nextBeforeFailedGenerationId: 'nextBeforeFailedGenerationId',
      nextBeforeMessageId: 'nextBeforeMessageId',
      requestId: 'requestId',
      unacceptedGenerations: 'unacceptedGenerations',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockedReason: 'string',
      canContinue: 'boolean',
      code: 'string',
      hasMore: 'boolean',
      initialAssistantMessageId: 'string',
      items: { 'type': 'array', 'itemType': ListSessionScanMessagesResponseBodyItems },
      message: 'string',
      nextBeforeFailedGenerationId: 'string',
      nextBeforeMessageId: 'string',
      requestId: 'string',
      unacceptedGenerations: { 'type': 'array', 'itemType': ListSessionScanMessagesResponseBodyUnacceptedGenerations },
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    if(Array.isArray(this.unacceptedGenerations)) {
      $dara.Model.validateArray(this.unacceptedGenerations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

