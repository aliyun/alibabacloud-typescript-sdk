// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSessionScanTaskResponseBodyAnalysisSegments extends $dara.Model {
  /**
   * @remarks
   * The text content. This field cannot be empty and can contain up to 20,000 characters.
   * 
   * @example
   * Summarize the reasons by position
   */
  content?: string;
  /**
   * @remarks
   * The display name of the skill reference segment.
   * 
   * @example
   * Sales report
   */
  name?: string;
  /**
   * @remarks
   * The unique code of the skill.
   * 
   * @example
   * sales-report
   */
  skillCode?: string;
  /**
   * @remarks
   * The type of the reference segment. Valid values:
   * - text: text
   * - skill: skill
   * 
   * @example
   * text
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      name: 'name',
      skillCode: 'skillCode',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      name: 'string',
      skillCode: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionScanTaskResponseBodyAnalysis extends $dara.Model {
  /**
   * @remarks
   * The model tier. Valid values:
   * - LIGHT: lightweight
   * - STANDARD: standard. This is the default value.
   * - FLAGSHIP: flagship
   * 
   * @example
   * STANDARD
   */
  modelTier?: string;
  /**
   * @remarks
   * The analysis prompt. This field cannot be empty and can contain up to 20,000 characters.
   * 
   * @example
   * Summarize the reasons why users give a thumbs-down
   */
  prompt?: string;
  /**
   * @remarks
   * The IDs of the accessible reference files. You can specify up to 20 IDs.
   * 
   * @example
   * ["file-01"]
   */
  referenceFileIds?: string[];
  /**
   * @remarks
   * The analysis scenario. Valid values:
   * - GENERAL: general analysis. This is the default value.
   * - FEEDBACK: thumbs-up and thumbs-down analysis
   * - CREDIT: actual deduction analysis
   * 
   * @example
   * FEEDBACK
   */
  scenario?: string;
  /**
   * @remarks
   * The ordered text and skill reference segments. You can specify up to 100 segments.
   * 
   * @example
   * [{"type":"text","content":"Summarize the reasons by position"}]
   */
  segments?: GetSessionScanTaskResponseBodyAnalysisSegments[];
  /**
   * @remarks
   * The codes of the referenced skills. You can specify up to 20 codes, which must be consistent with the ordered reference segments.
   * 
   * @example
   * ["sales-report"]
   */
  skillCodes?: string[];
  /**
   * @remarks
   * The code of the skill to be analyzed. This field can be specified only for CREDIT analysis.
   * 
   * @example
   * sales-report
   */
  targetSkillCode?: string;
  static names(): { [key: string]: string } {
    return {
      modelTier: 'modelTier',
      prompt: 'prompt',
      referenceFileIds: 'referenceFileIds',
      scenario: 'scenario',
      segments: 'segments',
      skillCodes: 'skillCodes',
      targetSkillCode: 'targetSkillCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelTier: 'string',
      prompt: 'string',
      referenceFileIds: { 'type': 'array', 'itemType': 'string' },
      scenario: 'string',
      segments: { 'type': 'array', 'itemType': GetSessionScanTaskResponseBodyAnalysisSegments },
      skillCodes: { 'type': 'array', 'itemType': 'string' },
      targetSkillCode: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.referenceFileIds)) {
      $dara.Model.validateArray(this.referenceFileIds);
    }
    if(Array.isArray(this.segments)) {
      $dara.Model.validateArray(this.segments);
    }
    if(Array.isArray(this.skillCodes)) {
      $dara.Model.validateArray(this.skillCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionScanTaskResponseBodyFixedWindow extends $dara.Model {
  /**
   * @remarks
   * The exclusive end time in ISO 8601 format with time zone.
   * 
   * @example
   * 2026-12-13T00:00:00Z
   */
  end?: string;
  /**
   * @remarks
   * The inclusive start time in ISO 8601 format with time zone.
   * 
   * @example
   * 2026-12-12T00:00:00Z
   */
  start?: string;
  static names(): { [key: string]: string } {
    return {
      end: 'end',
      start: 'start',
    };
  }

  static types(): { [key: string]: any } {
    return {
      end: 'string',
      start: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionScanTaskResponseBodySchedule extends $dara.Model {
  /**
   * @remarks
   * The scheduling frequency. Valid values:
   * - DAILY: every day
   * - WEEKLY: every week
   * 
   * @example
   * WEEKLY
   */
  frequency?: string;
  /**
   * @remarks
   * The number of days to look back. Valid values: 1 to 30. The default value is 1 for daily plans and 7 for weekly plans.
   * 
   * @example
   * 7
   */
  lookbackDays?: number;
  /**
   * @remarks
   * The runtime in UTC+8. The format is HH:mm.
   * 
   * @example
   * 09:00
   */
  runTime?: string;
  /**
   * @remarks
   * The scheduling time zone. The value is fixed to Asia/Shanghai.
   * 
   * @example
   * Asia/Shanghai
   */
  timezone?: string;
  /**
   * @remarks
   * The day of the week. Valid values: 1 to 7, which represent Monday to Sunday. This field is required only for weekly plans.
   * 
   * @example
   * 1
   */
  weekday?: number;
  static names(): { [key: string]: string } {
    return {
      frequency: 'frequency',
      lookbackDays: 'lookbackDays',
      runTime: 'runTime',
      timezone: 'timezone',
      weekday: 'weekday',
    };
  }

  static types(): { [key: string]: any } {
    return {
      frequency: 'string',
      lookbackDays: 'number',
      runTime: 'string',
      timezone: 'string',
      weekday: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionScanTaskResponseBodyScopeGroupFeedbackUsers extends $dara.Model {
  /**
   * @remarks
   * The feedback channel. Valid values:
   * - PC: platform user
   * - DINGTALK: DingTalk user
   * 
   * @example
   * PC
   */
  channel?: string;
  /**
   * @remarks
   * The identifier of the feedback user within the channel.
   * 
   * @example
   * 123
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      channel: 'channel',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channel: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionScanTaskResponseBodyScopeGroup extends $dara.Model {
  /**
   * @remarks
   * The conversation types. Valid values:
   * - CHAT: regular conversation
   * - SKILL: skill conversation
   * - AUTOMATION: automation conversation
   * If you leave this field empty, all conversation types are included.
   * 
   * @example
   * ["CHAT"]
   */
  conversationTypes?: string[];
  /**
   * @remarks
   * Specifies whether to enable the personal scope. Default value: false.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The users who provide feedback for thumbs-up and thumbs-down analysis. You can specify up to 200 users. If you leave this field empty, all feedback users are included.
   * 
   * @example
   * [{"channel":"PC","userId":"123"}]
   */
  feedbackUsers?: GetSessionScanTaskResponseBodyScopeGroupFeedbackUsers[];
  /**
   * @remarks
   * The initiator identifiers. If you leave this field empty, all initiators are included. This field is disabled for thumbs-up and thumbs-down analysis.
   * 
   * @example
   * ["123"]
   */
  initiators?: string[];
  static names(): { [key: string]: string } {
    return {
      conversationTypes: 'conversationTypes',
      enabled: 'enabled',
      feedbackUsers: 'feedbackUsers',
      initiators: 'initiators',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conversationTypes: { 'type': 'array', 'itemType': 'string' },
      enabled: 'boolean',
      feedbackUsers: { 'type': 'array', 'itemType': GetSessionScanTaskResponseBodyScopeGroupFeedbackUsers },
      initiators: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.conversationTypes)) {
      $dara.Model.validateArray(this.conversationTypes);
    }
    if(Array.isArray(this.feedbackUsers)) {
      $dara.Model.validateArray(this.feedbackUsers);
    }
    if(Array.isArray(this.initiators)) {
      $dara.Model.validateArray(this.initiators);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionScanTaskResponseBodyScopePersonalFeedbackUsers extends $dara.Model {
  /**
   * @remarks
   * The feedback channel. Valid values:
   * - PC: platform user
   * - DINGTALK: DingTalk user
   * 
   * @example
   * PC
   */
  channel?: string;
  /**
   * @remarks
   * The identifier of the feedback user within the channel.
   * 
   * @example
   * 123
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      channel: 'channel',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channel: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionScanTaskResponseBodyScopePersonal extends $dara.Model {
  /**
   * @remarks
   * The conversation types. Valid values:
   * - CHAT: regular conversation
   * - SKILL: skill conversation
   * - AUTOMATION: automation conversation
   * If you leave this field empty, all conversation types are included.
   * 
   * @example
   * ["CHAT"]
   */
  conversationTypes?: string[];
  /**
   * @remarks
   * Specifies whether to enable the personal scope. Default value: false.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The users who provide feedback for thumbs-up and thumbs-down analysis. You can specify up to 200 users. If you leave this field empty, all feedback users are included.
   * 
   * @example
   * [{"channel":"PC","userId":"123"}]
   */
  feedbackUsers?: GetSessionScanTaskResponseBodyScopePersonalFeedbackUsers[];
  /**
   * @remarks
   * The initiator identifiers. If you leave this field empty, all initiators are included. This field is disabled for thumbs-up and thumbs-down analysis.
   * 
   * @example
   * ["123"]
   */
  initiators?: string[];
  static names(): { [key: string]: string } {
    return {
      conversationTypes: 'conversationTypes',
      enabled: 'enabled',
      feedbackUsers: 'feedbackUsers',
      initiators: 'initiators',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conversationTypes: { 'type': 'array', 'itemType': 'string' },
      enabled: 'boolean',
      feedbackUsers: { 'type': 'array', 'itemType': GetSessionScanTaskResponseBodyScopePersonalFeedbackUsers },
      initiators: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.conversationTypes)) {
      $dara.Model.validateArray(this.conversationTypes);
    }
    if(Array.isArray(this.feedbackUsers)) {
      $dara.Model.validateArray(this.feedbackUsers);
    }
    if(Array.isArray(this.initiators)) {
      $dara.Model.validateArray(this.initiators);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionScanTaskResponseBodyScope extends $dara.Model {
  /**
   * @remarks
   * The workspace session scope. If this parameter is not specified, the workspace scope is disabled.
   * 
   * @example
   * {"enabled":true,"feedbackUsers":[{"channel":"PC","userId":"123"}]}
   */
  group?: GetSessionScanTaskResponseBodyScopeGroup;
  /**
   * @remarks
   * The personal session scope. If this parameter is not specified, the personal scope is disabled.
   * 
   * @example
   * {"enabled":true,"feedbackUsers":[{"channel":"PC","userId":"123"}]}
   */
  personal?: GetSessionScanTaskResponseBodyScopePersonal;
  static names(): { [key: string]: string } {
    return {
      group: 'group',
      personal: 'personal',
    };
  }

  static types(): { [key: string]: any } {
    return {
      group: GetSessionScanTaskResponseBodyScopeGroup,
      personal: GetSessionScanTaskResponseBodyScopePersonal,
    };
  }

  validate() {
    if(this.group && typeof (this.group as any).validate === 'function') {
      (this.group as any).validate();
    }
    if(this.personal && typeof (this.personal as any).validate === 'function') {
      (this.personal as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionScanTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The technical names of the positions. If you pass an empty array, all positions are included by default.
   * 
   * @example
   * ["sales"]
   */
  agents?: string[];
  /**
   * @remarks
   * Specifies whether to select all positions. If no position is specified, this feature is enabled by default.
   * 
   * @example
   * true
   */
  allPositions?: boolean;
  /**
   * @remarks
   * The analysis configuration required for custom analysis. This field is disabled for semantic optimization.
   * 
   * @example
   * {"scenario":"FEEDBACK","prompt":"Summarize the reasons why users give a thumbs-down"}
   */
  analysis?: GetSessionScanTaskResponseBodyAnalysis;
  /**
   * @remarks
   * The analysis type. Valid values:
   * - SEMANTIC: semantic optimization
   * - CUSTOM_ANALYSIS: custom analysis
   * 
   * @example
   * CUSTOM_ANALYSIS
   */
  analysisType?: string;
  /**
   * @remarks
   * The identifier of the reason why the operation cannot be performed. This field is empty when the operation can be performed.
   * 
   * @example
   * ANALYSIS_RESULT_NOT_READY
   */
  blockedReason?: string;
  /**
   * @remarks
   * Specifies whether you are allowed to edit the current manual task.
   * 
   * @example
   * true
   */
  canEdit?: boolean;
  /**
   * @remarks
   * Specifies whether you are allowed to manually run the current manual task.
   * 
   * @example
   * true
   */
  canRun?: boolean;
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. A failure returns a backend error code, such as ERR.* or InvalidParameter.*.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The task definition ID returned by the create operation or the task list. The value must be a positive integer in string format.
   * 
   * @example
   * 1024
   */
  definitionId?: string;
  /**
   * @remarks
   * The execution mode. Valid values:
   * - MANUAL: manual execution
   * - SCHEDULED: scheduled execution
   * 
   * @example
   * MANUAL
   */
  executionMode?: string;
  /**
   * @remarks
   * The fixed time window required for manual tasks. The interval between the start time and the end time must be greater than zero and cannot exceed 30 days.
   * 
   * @example
   * {"start":"2026-12-12T00:00:00Z","end":"2026-12-13T00:00:00Z"}
   */
  fixedWindow?: GetSessionScanTaskResponseBodyFixedWindow;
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
   * Specifies whether to include collaboration groups. If no position is specified, this feature is enabled by default.
   * 
   * @example
   * true
   */
  includeCollaboration?: boolean;
  /**
   * @remarks
   * The number of additional retries after an execution failure. Valid values: 1 to 5. Default value: 1.
   * 
   * @example
   * 1
   */
  maxRetryCount?: number;
  /**
   * @remarks
   * The error description. This field is empty when the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The task name. The name must be 1 to 30 characters in length after leading and trailing spaces are removed.
   * 
   * @example
   * Weekly feedback analysis
   */
  name?: string;
  /**
   * @remarks
   * The next scheduled execution time in UTC. This field is empty when the scheduled plan is disabled.
   * 
   * @example
   * 2026-12-21T01:00:00Z
   */
  nextRunAt?: string;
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
   * Specifies whether you need to confirm the change in the data extraction criteria for historical tasks.
   * 
   * @example
   * false
   */
  requiresScopeConfirmation?: boolean;
  /**
   * @remarks
   * The analysis scenario. Valid values:
   * - GENERAL: general analysis. This is the default value.
   * - FEEDBACK: thumbs-up and thumbs-down analysis
   * - CREDIT: actual deduction analysis
   * 
   * @example
   * FEEDBACK
   */
  scenario?: string;
  /**
   * @remarks
   * The execution plan required for scheduled nodes. Scheduling is based on UTC+8.
   * 
   * @example
   * {"frequency":"WEEKLY","weekday":1,"runTime":"09:00","lookbackDays":7}
   */
  schedule?: GetSessionScanTaskResponseBodySchedule;
  /**
   * @remarks
   * Specifies whether the scheduled plan is enabled. If this feature is disabled, scheduled execution is not triggered.
   * 
   * @example
   * false
   */
  scheduleEnabled?: boolean;
  /**
   * @remarks
   * The session scope. The union of personal and workspace scopes is used. At least one scope must be enabled.
   * 
   * @example
   * {"personal":{"enabled":true,"feedbackUsers":[{"channel":"PC","userId":"123"}]}}
   */
  scope?: GetSessionScanTaskResponseBodyScope;
  /**
   * @remarks
   * The time criteria for data extraction. The time is calculated based on the conversation creation time, response time, or feedback time.
   * 
   * @example
   * FEEDBACK_TIME_V1
   */
  scopeSemantics?: string;
  /**
   * @remarks
   * The most recent update time of the configuration. The time is displayed in UTC.
   * 
   * @example
   * 2026-12-14T01:00:00Z
   */
  updatedAt?: string;
  /**
   * @remarks
   * The current task version. When you update the task, pass the version number returned by the most recent query.
   * 
   * @example
   * 1
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      agents: 'agents',
      allPositions: 'allPositions',
      analysis: 'analysis',
      analysisType: 'analysisType',
      blockedReason: 'blockedReason',
      canEdit: 'canEdit',
      canRun: 'canRun',
      code: 'code',
      definitionId: 'definitionId',
      executionMode: 'executionMode',
      fixedWindow: 'fixedWindow',
      graphName: 'graphName',
      includeCollaboration: 'includeCollaboration',
      maxRetryCount: 'maxRetryCount',
      message: 'message',
      name: 'name',
      nextRunAt: 'nextRunAt',
      requestId: 'requestId',
      requiresScopeConfirmation: 'requiresScopeConfirmation',
      scenario: 'scenario',
      schedule: 'schedule',
      scheduleEnabled: 'scheduleEnabled',
      scope: 'scope',
      scopeSemantics: 'scopeSemantics',
      updatedAt: 'updatedAt',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agents: { 'type': 'array', 'itemType': 'string' },
      allPositions: 'boolean',
      analysis: GetSessionScanTaskResponseBodyAnalysis,
      analysisType: 'string',
      blockedReason: 'string',
      canEdit: 'boolean',
      canRun: 'boolean',
      code: 'string',
      definitionId: 'string',
      executionMode: 'string',
      fixedWindow: GetSessionScanTaskResponseBodyFixedWindow,
      graphName: 'string',
      includeCollaboration: 'boolean',
      maxRetryCount: 'number',
      message: 'string',
      name: 'string',
      nextRunAt: 'string',
      requestId: 'string',
      requiresScopeConfirmation: 'boolean',
      scenario: 'string',
      schedule: GetSessionScanTaskResponseBodySchedule,
      scheduleEnabled: 'boolean',
      scope: GetSessionScanTaskResponseBodyScope,
      scopeSemantics: 'string',
      updatedAt: 'string',
      version: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.agents)) {
      $dara.Model.validateArray(this.agents);
    }
    if(this.analysis && typeof (this.analysis as any).validate === 'function') {
      (this.analysis as any).validate();
    }
    if(this.fixedWindow && typeof (this.fixedWindow as any).validate === 'function') {
      (this.fixedWindow as any).validate();
    }
    if(this.schedule && typeof (this.schedule as any).validate === 'function') {
      (this.schedule as any).validate();
    }
    if(this.scope && typeof (this.scope as any).validate === 'function') {
      (this.scope as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

