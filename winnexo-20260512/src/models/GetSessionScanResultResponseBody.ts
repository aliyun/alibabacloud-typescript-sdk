// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSessionScanResultResponseBodyCreditConfirmationCandidates extends $dara.Model {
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

export class GetSessionScanResultResponseBodyCreditConfirmation extends $dara.Model {
  /**
   * @remarks
   * The list of target skills available for selection.
   * 
   * @example
   * [{"skillCode":"sales-report","displayName":"Sales report"}]
   */
  candidates?: GetSessionScanResultResponseBodyCreditConfirmationCandidates[];
  /**
   * @remarks
   * The turn ID that generated the candidates, used as the confirmationTurnId during confirmation.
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
      candidates: { 'type': 'array', 'itemType': GetSessionScanResultResponseBodyCreditConfirmationCandidates },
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

export class GetSessionScanResultResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The technical name of the graph associated with the analysis.
   * 
   * @example
   * sales
   */
  graphName?: string;
  /**
   * @remarks
   * The handling status of the suggestion at the time of the query.
   * 
   * @example
   * PENDING
   */
  handlingStatus?: string;
  /**
   * @remarks
   * The technical name of the resource targeted by the suggestion.
   * 
   * @example
   * customer
   */
  resourceName?: string;
  /**
   * @remarks
   * The risk level of the suggestion. Valid values: LOW, MEDIUM, and HIGH.
   * 
   * @example
   * LOW
   */
  riskLevel?: string;
  /**
   * @remarks
   * The ID of the readable optimization suggestions associated with this execute.
   * 
   * @example
   * 81
   */
  suggestionId?: string;
  /**
   * @remarks
   * The content summary of the optimization suggestions.
   * 
   * @example
   * Supplement the statistical definition for active customers
   */
  suggestionSummary?: string;
  static names(): { [key: string]: string } {
    return {
      graphName: 'graphName',
      handlingStatus: 'handlingStatus',
      resourceName: 'resourceName',
      riskLevel: 'riskLevel',
      suggestionId: 'suggestionId',
      suggestionSummary: 'suggestionSummary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      graphName: 'string',
      handlingStatus: 'string',
      resourceName: 'string',
      riskLevel: 'string',
      suggestionId: 'string',
      suggestionSummary: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionScanResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query time for the suggestion handling status, in UTC.
   * 
   * @example
   * 2026-12-14T01:10:00Z
   */
  asOf?: string;
  /**
   * @remarks
   * The message ID of the assistant\"s response in the current turn.
   * 
   * @example
   * msg-22
   */
  assistantMessageId?: string;
  /**
   * @remarks
   * The identifier for the reason why the operation cannot be executed currently. This field is empty if the operation can be executed.
   * 
   * @example
   * ANALYSIS_RESULT_NOT_READY
   */
  blockedReason?: string;
  /**
   * @remarks
   * Indicates whether the current execution allows a new follow-up question. This value is always false for semantic optimization.
   * 
   * @example
   * true
   */
  canContinue?: boolean;
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. A backend error code (ERR.* or InvalidParameter.*) indicates failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The text content. This field is not empty and contains a maximum of 20,000 characters.
   * 
   * @example
   * Summarize the reasons by position
   */
  content?: string;
  /**
   * @remarks
   * The candidates and source turn returned when the user is required to select a skill.
   * 
   * @example
   * {"sourceTurnId":"gen-01","candidates":[{"skillCode":"sales-report","displayName":"Sales report"}]}
   */
  creditConfirmation?: GetSessionScanResultResponseBodyCreditConfirmation;
  /**
   * @remarks
   * The public failure reason. This field is empty if the request is successful.
   * 
   * @example
   * Analysis materials are unavailable
   */
  failureReason?: string;
  /**
   * @remarks
   * The turn ID for custom analysis, used to locate the response within the same execution.
   * 
   * @example
   * gen-01
   */
  generationId?: string;
  /**
   * @remarks
   * The generation status. Valid values:
   * - QUEUED: Queued.
   * - RUNNING: Running.
   * - SUCCESS: Successful.
   * - FAILED: Failed.
   * - CANCELLED: Canceled.
   * 
   * @example
   * SUCCESS
   */
  generationStatus?: string;
  /**
   * @remarks
   * The list of currently readable semantic suggestions.
   * 
   * @example
   * [{"suggestionId":"81","graphName":"sales","resourceName":"customer","suggestionSummary":"Supplement the statistical definition for active customers","riskLevel":"LOW","handlingStatus":"PENDING"}]
   */
  items?: GetSessionScanResultResponseBodyItems[];
  /**
   * @remarks
   * The error description. This field is empty if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * Indicates whether partial readable results are retained despite an unsuccessful execution.
   * 
   * @example
   * false
   */
  partial?: boolean;
  /**
   * @remarks
   * Indicates whether the queried content is ready. Stop polling if the status is failed or canceled.
   * 
   * @example
   * true
   */
  ready?: boolean;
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
   * The result category. Valid values: SUGGESTIONS (semantic suggestions), REPORT (initial report), and ANSWER (response for a specified turn).
   * 
   * @example
   * REPORT
   */
  resultKind?: string;
  /**
   * @remarks
   * The scan status. Valid values:
   * - QUEUED: queued
   * - RUNNING: running
   * - SUCCESS: successful
   * - FAILED: failed
   * - CANCELLED: cancelled
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The execution ID of a scan, which is returned by the run operation or the execution record list.
   * 
   * @example
   * SCAN-20261214-0123456789ab
   */
  taskKey?: string;
  /**
   * @remarks
   * The total number of records visible based on the current permissions and filter conditions.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      asOf: 'asOf',
      assistantMessageId: 'assistantMessageId',
      blockedReason: 'blockedReason',
      canContinue: 'canContinue',
      code: 'code',
      content: 'content',
      creditConfirmation: 'creditConfirmation',
      failureReason: 'failureReason',
      generationId: 'generationId',
      generationStatus: 'generationStatus',
      items: 'items',
      message: 'message',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      partial: 'partial',
      ready: 'ready',
      requestId: 'requestId',
      resultKind: 'resultKind',
      status: 'status',
      taskKey: 'taskKey',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asOf: 'string',
      assistantMessageId: 'string',
      blockedReason: 'string',
      canContinue: 'boolean',
      code: 'string',
      content: 'string',
      creditConfirmation: GetSessionScanResultResponseBodyCreditConfirmation,
      failureReason: 'string',
      generationId: 'string',
      generationStatus: 'string',
      items: { 'type': 'array', 'itemType': GetSessionScanResultResponseBodyItems },
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      partial: 'boolean',
      ready: 'boolean',
      requestId: 'string',
      resultKind: 'string',
      status: 'string',
      taskKey: 'string',
      total: 'number',
    };
  }

  validate() {
    if(this.creditConfirmation && typeof (this.creditConfirmation as any).validate === 'function') {
      (this.creditConfirmation as any).validate();
    }
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

