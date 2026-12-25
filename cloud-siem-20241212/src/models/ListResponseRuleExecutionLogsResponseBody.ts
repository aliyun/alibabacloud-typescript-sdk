// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListResponseRuleExecutionLogsResponseBodyResponseRuleExecutionLogsConditionResults extends $dara.Model {
  /**
   * @remarks
   * The actual value recorded during evaluation. For the value stage, see ValueStage.
   * 
   * @example
   * other
   */
  actual?: any;
  /**
   * @remarks
   * The expected value set by the rule.
   * 
   * @example
   * malware
   */
  expected?: any;
  /**
   * @remarks
   * The index of the input record, starting from 0.
   * 
   * @example
   * 0
   */
  inputIndex?: number;
  /**
   * @remarks
   * The ID of the condition item.
   * 
   * @example
   * 1
   */
  itemId?: number;
  /**
   * @remarks
   * The name of the field referenced by the condition.
   * 
   * @example
   * alert_type
   */
  key?: string;
  /**
   * @remarks
   * The comparison operator. "equals" indicates equality.
   * 
   * @example
   * equals
   */
  operator?: string;
  /**
   * @remarks
   * Specifies whether the condition details are desensitized. Valid values:
   * 
   * - **true**: Sensitive content is masked.
   * - **false**: Sensitive content is not masked.
   * 
   * @example
   * false
   */
  redacted?: boolean;
  /**
   * @remarks
   * The condition evaluation result. Valid values:
   * 
   * - **TRUE**: The condition is met.
   * - **FALSE**: The condition is not met.
   * - **NOT_EVALUATED**: Not evaluated.
   * - **UNKNOWN**: Unknown.
   * - **ERROR**: Evaluation error.
   * 
   * @example
   * FALSE
   */
  result?: string;
  /**
   * @remarks
   * Specifies whether the condition details are truncated. Valid values:
   * 
   * - **true**: Truncated.
   * - **false**: Not truncated.
   * 
   * @example
   * false
   */
  truncated?: boolean;
  /**
   * @remarks
   * The value stage. Valid values:
   * 
   * - **NORMALIZED_INPUT**: The normalized input value.
   * - **ENGINE_OPERAND**: The actual value compared by the engine.
   * - **NOT_EVALUATED**: The condition was not evaluated.
   * 
   * @example
   * ENGINE_OPERAND
   */
  valueStage?: string;
  static names(): { [key: string]: string } {
    return {
      actual: 'Actual',
      expected: 'Expected',
      inputIndex: 'InputIndex',
      itemId: 'ItemId',
      key: 'Key',
      operator: 'Operator',
      redacted: 'Redacted',
      result: 'Result',
      truncated: 'Truncated',
      valueStage: 'ValueStage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actual: 'any',
      expected: 'any',
      inputIndex: 'number',
      itemId: 'number',
      key: 'string',
      operator: 'string',
      redacted: 'boolean',
      result: 'string',
      truncated: 'boolean',
      valueStage: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListResponseRuleExecutionLogsResponseBodyResponseRuleExecutionLogs extends $dara.Model {
  /**
   * @remarks
   * The completeness of condition details. Valid values:
   * 
   * - **COMPLETE**: Complete.
   * - **PARTIAL**: Only some conditions are recorded.
   * - **UNAVAILABLE**: No details are available.
   * 
   * @example
   * COMPLETE
   */
  conditionCoverage?: string;
  /**
   * @remarks
   * The evaluation results of each condition.
   */
  conditionResults?: ListResponseRuleExecutionLogsResponseBodyResponseRuleExecutionLogsConditionResults[];
  /**
   * @remarks
   * The time when the log was generated. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1767311940000
   */
  createTime?: number;
  /**
   * @remarks
   * The unique identifier of a single evaluation.
   * 
   * @example
   * 8b706bde-f9fb-4cf0-b4af-a1eb2c980ac7
   */
  evaluationId?: string;
  /**
   * @remarks
   * The execution mode during evaluation. Valid values:
   * 
   * - **EXECUTE**: Formal execution.
   * - **WATCH**: Records only the evaluation results without executing actions.
   * 
   * @example
   * EXECUTE
   */
  executionMode?: string;
  /**
   * @remarks
   * The summary of action configurations planned to be executed when matched. A maximum of 10 items are included. This list is empty when not matched.
   */
  intendedActionDetails?: any[];
  /**
   * @remarks
   * The list of action types planned to be executed when matched. This list is empty when not matched.
   */
  intendedActions?: string[];
  /**
   * @remarks
   * The match result. Valid values:
   * 
   * - **MATCHED**: Matched.
   * - **NOT_MATCHED**: Not matched.
   * - **UNKNOWN**: Unknown.
   * - **ERROR**: Evaluation error.
   * 
   * @example
   * NOT_MATCHED
   */
  matchResult?: string;
  /**
   * @remarks
   * The evaluation reason code. Valid values:
   * 
   * - **CONDITION_TRUE**: The condition is met.
   * - **CONDITION_FALSE**: The condition is not met.
   * - **DEDUP_SUPPRESSED**: Blocked due to deduplication and counted as not matched.
   * - **EVALUATION_FAILED**: The evaluation failed.
   * - **MISSING_TRIGGER_CONTEXT**: The trigger context is missing.
   * - **UNKNOWN**: The reason is unknown.
   * 
   * @example
   * CONDITION_FALSE
   */
  reasonCode?: string;
  /**
   * @remarks
   * The ID of the automatic response rule.
   * 
   * @example
   * 100001
   */
  responseRuleId?: number;
  /**
   * @remarks
   * The alert ID or event ID.
   * 
   * @example
   * siem_0123456789abcdef0123456789abcdef
   */
  sourceId?: string;
  /**
   * @remarks
   * The trigger type. Valid values:
   * 
   * - **alert**: An alert occurred.
   * - **event**: An event occurred.
   * - **event_update**: An event was updated.
   * 
   * @example
   * alert
   */
  triggerType?: string;
  static names(): { [key: string]: string } {
    return {
      conditionCoverage: 'ConditionCoverage',
      conditionResults: 'ConditionResults',
      createTime: 'CreateTime',
      evaluationId: 'EvaluationId',
      executionMode: 'ExecutionMode',
      intendedActionDetails: 'IntendedActionDetails',
      intendedActions: 'IntendedActions',
      matchResult: 'MatchResult',
      reasonCode: 'ReasonCode',
      responseRuleId: 'ResponseRuleId',
      sourceId: 'SourceId',
      triggerType: 'TriggerType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditionCoverage: 'string',
      conditionResults: { 'type': 'array', 'itemType': ListResponseRuleExecutionLogsResponseBodyResponseRuleExecutionLogsConditionResults },
      createTime: 'number',
      evaluationId: 'string',
      executionMode: 'string',
      intendedActionDetails: { 'type': 'array', 'itemType': 'any' },
      intendedActions: { 'type': 'array', 'itemType': 'string' },
      matchResult: 'string',
      reasonCode: 'string',
      responseRuleId: 'number',
      sourceId: 'string',
      triggerType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.conditionResults)) {
      $dara.Model.validateArray(this.conditionResults);
    }
    if(Array.isArray(this.intendedActionDetails)) {
      $dara.Model.validateArray(this.intendedActionDetails);
    }
    if(Array.isArray(this.intendedActions)) {
      $dara.Model.validateArray(this.intendedActions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListResponseRuleExecutionLogsResponseBodySummary extends $dara.Model {
  /**
   * @remarks
   * The number of evaluations in the formal execution mode, including mismatched records.
   * 
   * @example
   * 5
   */
  executeCount?: number;
  /**
   * @remarks
   * The number of matches.
   * 
   * @example
   * 0
   */
  matched?: number;
  /**
   * @remarks
   * The number of mismatches, excluding records with evaluation errors or unknown results.
   * 
   * @example
   * 5
   */
  notMatched?: number;
  /**
   * @remarks
   * The total number of evaluations.
   * 
   * @example
   * 5
   */
  total?: number;
  /**
   * @remarks
   * The number of evaluations in the monitor pattern.
   * 
   * @example
   * 0
   */
  watchCount?: number;
  static names(): { [key: string]: string } {
    return {
      executeCount: 'ExecuteCount',
      matched: 'Matched',
      notMatched: 'NotMatched',
      total: 'Total',
      watchCount: 'WatchCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      executeCount: 'number',
      matched: 'number',
      notMatched: 'number',
      total: 'number',
      watchCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListResponseRuleExecutionLogsResponseBody extends $dara.Model {
  /**
   * @remarks
   * A compatibility field. The number of entries per page is subject to PageSize.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * A compatibility field. Use PageNumber to turn pages.
   * 
   * @example
   * AAAAAUqc****
   */
  nextToken?: string;
  /**
   * @remarks
   * The current page number, starting from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000002
   */
  requestId?: string;
  /**
   * @remarks
   * The execution logs on the current page.
   */
  responseRuleExecutionLogs?: ListResponseRuleExecutionLogsResponseBodyResponseRuleExecutionLogs[];
  /**
   * @remarks
   * The statistics of all entries that meet the query conditions, including all pages.
   */
  summary?: ListResponseRuleExecutionLogsResponseBodySummary;
  /**
   * @remarks
   * The total number of entries that meet the query conditions.
   * 
   * @example
   * 5
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      responseRuleExecutionLogs: 'ResponseRuleExecutionLogs',
      summary: 'Summary',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      responseRuleExecutionLogs: { 'type': 'array', 'itemType': ListResponseRuleExecutionLogsResponseBodyResponseRuleExecutionLogs },
      summary: ListResponseRuleExecutionLogsResponseBodySummary,
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.responseRuleExecutionLogs)) {
      $dara.Model.validateArray(this.responseRuleExecutionLogs);
    }
    if(this.summary && typeof (this.summary as any).validate === 'function') {
      (this.summary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

