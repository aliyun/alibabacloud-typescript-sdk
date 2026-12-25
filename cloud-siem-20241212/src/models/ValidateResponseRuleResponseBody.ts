// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ValidateResponseRuleResponseBodyDataResultsConditionResults extends $dara.Model {
  /**
   * @remarks
   * The path of the condition in the expression. The array index starts from 0.
   * 
   * @example
   * $.conditions[0]
   */
  path?: string;
  /**
   * @remarks
   * The reason code for the condition evaluation.
   * 
   * - **BACKEND_CONDITION_EVALUATED**: The evaluation is completed.
   * - **ENGINE_SHORT_CIRCUIT_OR_INPUT_UNAVAILABLE**: Logic short-circuit or input unavailable.
   * - **CONDITION_EVALUATION_UNAVAILABLE**: The condition cannot be evaluated.
   * 
   * @example
   * BACKEND_CONDITION_EVALUATED
   */
  reasonCode?: string;
  /**
   * @remarks
   * The condition evaluation result.
   * 
   * - **TRUE**: The condition is met.
   * - **FALSE**: The condition is not met.
   * - **NOT_EVALUATED**: Not evaluated.
   * - **UNKNOWN**: Unknown.
   * 
   * @example
   * TRUE
   */
  result?: string;
  static names(): { [key: string]: string } {
    return {
      path: 'Path',
      reasonCode: 'ReasonCode',
      result: 'Result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      path: 'string',
      reasonCode: 'string',
      result: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ValidateResponseRuleResponseBodyDataResults extends $dara.Model {
  /**
   * @remarks
   * The evaluation results of each condition.
   */
  conditionResults?: ValidateResponseRuleResponseBodyDataResultsConditionResults[];
  /**
   * @remarks
   * The evaluation result of the action execution condition.
   * 
   * - **DRAFT_NOT_SAVED**: The rule is not saved.
   * - **RULE_DISABLED**: The rule is disabled.
   * - **WATCH_ONLY**: The rule is in the monitor pattern.
   * - **EXECUTION_NOT_VERIFIED**: Matched, but the action execution is not authenticated.
   * - **CONDITION_NOT_MATCHED**: The condition is not matched.
   * - **CONDITION_UNKNOWN**: It cannot be determined whether the condition is met.
   * 
   * @example
   * DRAFT_NOT_SAVED
   */
  eligibility?: string;
  /**
   * @remarks
   * The list of action types configured in the rule. This parameter may also be returned when the rule is not matched.
   */
  intendedActions?: string[];
  /**
   * @remarks
   * The reason code for the simulation.
   * 
   * - **BACKEND_CONDITION_EVALUATED**: The condition evaluation is completed.
   * - **ACTION_COMPATIBILITY_NOT_EVALUATED**: The action type is missing.
   * - **REGEXP_RUNTIME_NOT_BOUNDED**: The regular expression is not executed during simulation.
   * - **UPDATE_TRIGGER_CONTEXT_UNAVAILABLE**: The event update context is missing.
   * - **MISSING_NORMALIZED_INPUT**: The sample is missing required fields.
   * - **ENGINE_RESULT_UNKNOWN**: The engine cannot determine the result.
   * - **EVALUATION_FAILED**: The evaluation failed.
   * - **SOURCE_UNAVAILABLE**: The source is unavailable.
   * 
   * @example
   * BACKEND_CONDITION_EVALUATED
   */
  reasonCode?: string;
  /**
   * @remarks
   * The simulation result.
   * 
   * - **MATCHED**: Matched.
   * - **NOT_MATCHED**: Not matched.
   * - **UNKNOWN**: Unknown.
   * 
   * @example
   * MATCHED
   */
  result?: string;
  /**
   * @remarks
   * The sample index, starting from 0. The value is -1 when the source has no available samples.
   * 
   * @example
   * 0
   */
  sampleIndex?: number;
  /**
   * @remarks
   * The source index in Sources, starting from 0. This parameter is returned only when you simulate by source ID.
   * 
   * @example
   * 0
   */
  sourceIndex?: number;
  static names(): { [key: string]: string } {
    return {
      conditionResults: 'ConditionResults',
      eligibility: 'Eligibility',
      intendedActions: 'IntendedActions',
      reasonCode: 'ReasonCode',
      result: 'Result',
      sampleIndex: 'SampleIndex',
      sourceIndex: 'SourceIndex',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditionResults: { 'type': 'array', 'itemType': ValidateResponseRuleResponseBodyDataResultsConditionResults },
      eligibility: 'string',
      intendedActions: { 'type': 'array', 'itemType': 'string' },
      reasonCode: 'string',
      result: 'string',
      sampleIndex: 'number',
      sourceIndex: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.conditionResults)) {
      $dara.Model.validateArray(this.conditionResults);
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

export class ValidateResponseRuleResponseBodyDataSources extends $dara.Model {
  /**
   * @remarks
   * The reason code for sample retrieval.
   * 
   * - **PRODUCTION_INPUT_PREPARATION**: Prepares samples in the same way as during rule execution.
   * - **BOUNDED_SAMPLE_LIMIT**: The maximum number of samples is reached.
   * - **SOURCE_UNAVAILABLE**: The source is unavailable.
   * 
   * @example
   * PRODUCTION_INPUT_PREPARATION
   */
  reasonCode?: string;
  /**
   * @remarks
   * The number of samples provided by the source.
   * 
   * @example
   * 1
   */
  recordCount?: number;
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
   * The availability status of the sample.
   * 
   * - **AVAILABLE**: Available.
   * - **PARTIAL**: Partially available.
   * - **UNAVAILABLE**: Unavailable.
   * 
   * @example
   * AVAILABLE
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      reasonCode: 'ReasonCode',
      recordCount: 'RecordCount',
      sourceId: 'SourceId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      reasonCode: 'string',
      recordCount: 'number',
      sourceId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ValidateResponseRuleResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The hash of the rule configuration before temporary adjustments. This parameter can be empty when you simulate a new rule.
   * 
   * @example
   * 67cccd8f5393d70e534061284e053768da9fd87b8d4cd8797a518695e449096f
   */
  baseContentHash?: string;
  /**
   * @remarks
   * The time when the source snapshot is read. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1767225600000
   */
  capturedAt?: number;
  /**
   * @remarks
   * The hash of the rule configuration used in this simulation.
   * 
   * @example
   * 79d1105872aee994c65b5a14498ce0d3888f8d5bd038ceac253788aa7413ec65
   */
  contentHash?: string;
  /**
   * @remarks
   * The simulation coverage.
   * 
   * - **COMPLETE_SELECTED_INPUT**: All selected inputs are covered.
   * - **PARTIAL**: Only some inputs are covered.
   * 
   * @example
   * COMPLETE_SELECTED_INPUT
   */
  coverage?: string;
  /**
   * @remarks
   * The simulation engine. backend indicates the server-side rule engine.
   * 
   * @example
   * backend
   */
  engine?: string;
  /**
   * @remarks
   * Specifies whether any samples are excluded from the simulation due to quantity limits.
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * false
   */
  hasMore?: boolean;
  /**
   * @remarks
   * The sample field parsing mode.
   * 
   * - **PRESERVE_EXPLICIT_KEYS**: Retains the original field names.
   * - **LEGACY_JSONPATH**: Parses fields by using JSONPath.
   * 
   * @example
   * PRESERVE_EXPLICIT_KEYS
   */
  inputNormalizationMode?: string;
  /**
   * @remarks
   * The result type. The value is fixed as SIMULATION, which indicates simulation.
   * 
   * @example
   * SIMULATION
   */
  kind?: string;
  /**
   * @remarks
   * The number of matched samples.
   * 
   * @example
   * 1
   */
  matchedCount?: number;
  /**
   * @remarks
   * The number of unmatched samples.
   * 
   * @example
   * 1
   */
  notMatchedCount?: number;
  /**
   * @remarks
   * The individual simulation results. An UNKNOWN record is also returned for sources without available samples.
   */
  results?: ValidateResponseRuleResponseBodyDataResults[];
  /**
   * @remarks
   * The ID of the saved rule. This parameter can be empty when you simulate a new rule.
   * 
   * @example
   * 100001
   */
  ruleId?: string;
  /**
   * @remarks
   * The number of samples involved in the simulation.
   * 
   * @example
   * 2
   */
  sampleCount?: number;
  /**
   * @remarks
   * The list of normalized samples. This parameter is returned only when ReturnSamples is set to true.
   */
  samples?: any[];
  /**
   * @remarks
   * The sample source.
   * 
   * - **CALLER_NORMALIZED_INPUT**: Normalized samples passed by the caller.
   * - **CURRENT_STORED_SNAPSHOT**: Current snapshot read by source ID.
   * 
   * @example
   * CALLER_NORMALIZED_INPUT
   */
  sourceState?: string;
  /**
   * @remarks
   * The list of results for retrieving samples by source ID.
   */
  sources?: ValidateResponseRuleResponseBodyDataSources[];
  /**
   * @remarks
   * The number of results that cannot be determined, including sources that failed to provide samples.
   * 
   * @example
   * 0
   */
  unknownCount?: number;
  static names(): { [key: string]: string } {
    return {
      baseContentHash: 'BaseContentHash',
      capturedAt: 'CapturedAt',
      contentHash: 'ContentHash',
      coverage: 'Coverage',
      engine: 'Engine',
      hasMore: 'HasMore',
      inputNormalizationMode: 'InputNormalizationMode',
      kind: 'Kind',
      matchedCount: 'MatchedCount',
      notMatchedCount: 'NotMatchedCount',
      results: 'Results',
      ruleId: 'RuleId',
      sampleCount: 'SampleCount',
      samples: 'Samples',
      sourceState: 'SourceState',
      sources: 'Sources',
      unknownCount: 'UnknownCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      baseContentHash: 'string',
      capturedAt: 'number',
      contentHash: 'string',
      coverage: 'string',
      engine: 'string',
      hasMore: 'boolean',
      inputNormalizationMode: 'string',
      kind: 'string',
      matchedCount: 'number',
      notMatchedCount: 'number',
      results: { 'type': 'array', 'itemType': ValidateResponseRuleResponseBodyDataResults },
      ruleId: 'string',
      sampleCount: 'number',
      samples: { 'type': 'array', 'itemType': 'any' },
      sourceState: 'string',
      sources: { 'type': 'array', 'itemType': ValidateResponseRuleResponseBodyDataSources },
      unknownCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    if(Array.isArray(this.samples)) {
      $dara.Model.validateArray(this.samples);
    }
    if(Array.isArray(this.sources)) {
      $dara.Model.validateArray(this.sources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ValidateResponseRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The simulation statistics and individual results.
   */
  data?: ValidateResponseRuleResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ValidateResponseRuleResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

