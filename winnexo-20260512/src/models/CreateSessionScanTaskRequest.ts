// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSessionScanTaskRequestAnalysisSegments extends $dara.Model {
  /**
   * @remarks
   * The text content. This parameter cannot be empty and can contain up to 20,000 characters.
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
   * The reference segment type. Valid values:
   * - text: Text.
   * - skill: Skill.
   * 
   * This parameter is required.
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

export class CreateSessionScanTaskRequestAnalysis extends $dara.Model {
  /**
   * @remarks
   * The model tier. Valid values:
   * - LIGHT: Lightweight.
   * - STANDARD: Standard (default).
   * - FLAGSHIP: Flagship.
   * 
   * @example
   * STANDARD
   */
  modelTier?: string;
  /**
   * @remarks
   * The analysis prompt. This parameter cannot be empty and can contain up to 20,000 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Summarize the reasons for user thumbs-down
   */
  prompt?: string;
  /**
   * @remarks
   * The IDs of the accessible reference files. Maximum: 20.
   * 
   * @example
   * ["file-01"]
   */
  referenceFileIds?: string[];
  /**
   * @remarks
   * The analysis scenario. Valid values:
   * - GENERAL: General analysis (default).
   * - FEEDBACK: Thumbs-up/thumbs-down analysis.
   * - CREDIT: Actual deduction analysis.
   * 
   * @example
   * FEEDBACK
   */
  scenario?: string;
  /**
   * @remarks
   * The ordered text and skill reference segments. Maximum: 100.
   * 
   * @example
   * [{"type":"text","content":"Summarize the reasons by position"}]
   */
  segments?: CreateSessionScanTaskRequestAnalysisSegments[];
  /**
   * @remarks
   * The referenced skill codes. Maximum: 20. Must be consistent with the ordered reference segments.
   * 
   * @example
   * ["sales-report"]
   */
  skillCodes?: string[];
  /**
   * @remarks
   * The skill code to be analyzed. Can only be specified for CREDIT analysis.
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
      segments: { 'type': 'array', 'itemType': CreateSessionScanTaskRequestAnalysisSegments },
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

export class CreateSessionScanTaskRequestFixedWindow extends $dara.Model {
  /**
   * @remarks
   * The exclusive end time in ISO 8601 format with time zone.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-12-13T00:00:00Z
   */
  end?: string;
  /**
   * @remarks
   * The inclusive start time in ISO 8601 format with time zone.
   * 
   * This parameter is required.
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

export class CreateSessionScanTaskRequestSchedule extends $dara.Model {
  /**
   * @remarks
   * The schedule frequency. Valid values:
   * - DAILY: Daily.
   * - WEEKLY: Weekly.
   * 
   * This parameter is required.
   * 
   * @example
   * WEEKLY
   */
  frequency?: string;
  /**
   * @remarks
   * The number of days to look back. Valid values: 1 to 30. Default value: 1 for daily schedules and 7 for weekly schedules.
   * 
   * @example
   * 7
   */
  lookbackDays?: number;
  /**
   * @remarks
   * The runtime in UTC+8. Format: HH:mm.
   * 
   * This parameter is required.
   * 
   * @example
   * 09:00
   */
  runTime?: string;
  /**
   * @remarks
   * The schedule time zone. Fixed to Asia/Shanghai.
   * 
   * @example
   * Asia/Shanghai
   */
  timezone?: string;
  /**
   * @remarks
   * The day of the week. Valid values: 1 to 7, which represent Monday to Sunday. Required only for weekly schedules.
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

export class CreateSessionScanTaskRequestScopeGroupFeedbackUsers extends $dara.Model {
  /**
   * @remarks
   * The feedback channel. Valid values:
   * - PC: Platform user.
   * - DINGTALK: DingTalk user.
   * 
   * This parameter is required.
   * 
   * @example
   * PC
   */
  channel?: string;
  /**
   * @remarks
   * The feedback user identifier within the channel.
   * 
   * This parameter is required.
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

export class CreateSessionScanTaskRequestScopeGroup extends $dara.Model {
  /**
   * @remarks
   * The conversation types. Valid values:
   * - CHAT: Regular conversation.
   * - SKILL: Skill conversation.
   * - AUTOMATION: Automation conversation.
   * If left empty, no restrictions apply.
   * 
   * @example
   * ["CHAT"]
   */
  conversationTypes?: string[];
  /**
   * @remarks
   * Specifies whether to enable this scope. Default value: false.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The feedback users for thumbs-up/thumbs-down analysis. Maximum: 200. If left empty, no restrictions apply.
   * 
   * @example
   * [{"channel":"PC","userId":"123"}]
   */
  feedbackUsers?: CreateSessionScanTaskRequestScopeGroupFeedbackUsers[];
  /**
   * @remarks
   * The initiator identifiers. If left empty, no restrictions apply. This parameter is disabled for thumbs-up/thumbs-down analysis.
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
      feedbackUsers: { 'type': 'array', 'itemType': CreateSessionScanTaskRequestScopeGroupFeedbackUsers },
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

export class CreateSessionScanTaskRequestScopePersonalFeedbackUsers extends $dara.Model {
  /**
   * @remarks
   * The feedback channel. Valid values:
   * - PC: Platform user.
   * - DINGTALK: DingTalk user.
   * 
   * This parameter is required.
   * 
   * @example
   * PC
   */
  channel?: string;
  /**
   * @remarks
   * The feedback user identifier within the channel.
   * 
   * This parameter is required.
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

export class CreateSessionScanTaskRequestScopePersonal extends $dara.Model {
  /**
   * @remarks
   * The conversation types. Valid values:
   * - CHAT: Regular conversation.
   * - SKILL: Skill conversation.
   * - AUTOMATION: Automation conversation.
   * If left empty, no restrictions apply.
   * 
   * @example
   * ["CHAT"]
   */
  conversationTypes?: string[];
  /**
   * @remarks
   * Specifies whether to enable this scope. Default value: false.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The feedback users for thumbs-up/thumbs-down analysis. Maximum: 200. If left empty, no restrictions apply.
   * 
   * @example
   * [{"channel":"PC","userId":"123"}]
   */
  feedbackUsers?: CreateSessionScanTaskRequestScopePersonalFeedbackUsers[];
  /**
   * @remarks
   * The initiator identifiers. If left empty, no restrictions apply. This parameter is disabled for thumbs-up/thumbs-down analysis.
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
      feedbackUsers: { 'type': 'array', 'itemType': CreateSessionScanTaskRequestScopePersonalFeedbackUsers },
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

export class CreateSessionScanTaskRequestScope extends $dara.Model {
  /**
   * @remarks
   * The workspace session scope. If not specified, this scope is disabled.
   * 
   * @example
   * {"enabled":true,"feedbackUsers":[{"channel":"PC","userId":"123"}]}
   */
  group?: CreateSessionScanTaskRequestScopeGroup;
  /**
   * @remarks
   * The personal session scope. If not specified, this scope is disabled.
   * 
   * @example
   * {"enabled":true,"feedbackUsers":[{"channel":"PC","userId":"123"}]}
   */
  personal?: CreateSessionScanTaskRequestScopePersonal;
  static names(): { [key: string]: string } {
    return {
      group: 'group',
      personal: 'personal',
    };
  }

  static types(): { [key: string]: any } {
    return {
      group: CreateSessionScanTaskRequestScopeGroup,
      personal: CreateSessionScanTaskRequestScopePersonal,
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

export class CreateSessionScanTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The technical names of the positions. An empty array indicates no restrictions on positions.
   * 
   * @example
   * ["sales"]
   */
  agents?: string[];
  /**
   * @remarks
   * Specifies whether to select all positions. Default value: true when no positions are specified.
   * 
   * @example
   * true
   */
  allPositions?: boolean;
  /**
   * @remarks
   * The analysis configuration. Required for custom analysis. Disabled for semantic optimization.
   * 
   * @example
   * {"scenario":"FEEDBACK","prompt":"Summarize the reasons for user thumbs-down"}
   */
  analysis?: CreateSessionScanTaskRequestAnalysis;
  /**
   * @remarks
   * The analysis type. Valid values:
   * - SEMANTIC: Semantic optimization.
   * - CUSTOM_ANALYSIS: Custom analysis.
   * 
   * This parameter is required.
   * 
   * @example
   * CUSTOM_ANALYSIS
   */
  analysisType?: string;
  /**
   * @remarks
   * The platform application token issued by the console. If specified, the task is executed as the user identified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The execution mode. Valid values:
   * - MANUAL: Manual.
   * - SCHEDULED: Scheduled.
   * 
   * This parameter is required.
   * 
   * @example
   * MANUAL
   */
  executionMode?: string;
  /**
   * @remarks
   * The fixed time window. Required for manual tasks. The interval between the start and end time must be greater than zero and no more than 30 days.
   * 
   * @example
   * {"start":"2026-12-12T00:00:00Z","end":"2026-12-13T00:00:00Z"}
   */
  fixedWindow?: CreateSessionScanTaskRequestFixedWindow;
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
   * Specifies whether to include collaboration groups. Default value: true when no positions are specified.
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
   * The task name. The name must be 1 to 30 characters in length after leading and trailing spaces are removed.
   * 
   * This parameter is required.
   * 
   * @example
   * Weekly feedback analysis
   */
  name?: string;
  /**
   * @remarks
   * The proxy user identifier that corresponds to the identifier configured in the application credential, such as winnexo_uid, source_uid, or a user attribute code. Specify either this parameter or opsUserId. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user identifier that corresponds to the identifier configured in the application credential, such as winnexo_uid, source_uid, or a user attribute code. Specify either this parameter or opsUserCode. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The idempotency key for the same submission. Must be 1 to 128 characters in length. Use the original value for retries and a new value for new operations.
   * 
   * This parameter is required.
   * 
   * @example
   * b67af4b4-23e9-4384-8bb1-1199fd2b67c4
   */
  requestKey?: string;
  /**
   * @remarks
   * The scheduling plan required for scheduled nodes. Scheduling is based on UTC+8.
   * 
   * @example
   * {"frequency":"WEEKLY","weekday":1,"runTime":"09:00","lookbackDays":7}
   */
  schedule?: CreateSessionScanTaskRequestSchedule;
  /**
   * @remarks
   * The session scope. The union of personal and workspace scopes. At least one scope must be enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * {"personal":{"enabled":true,"feedbackUsers":[{"channel":"PC","userId":"123"}]}}
   */
  scope?: CreateSessionScanTaskRequestScope;
  /**
   * @remarks
   * Specifies whether to submit the task for immediate first execution after creation. Default value: false. Can only be enabled for manual tasks.
   * 
   * @example
   * false
   */
  startImmediately?: boolean;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. If not specified, the default tenant of the caller is used.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      agents: 'agents',
      allPositions: 'allPositions',
      analysis: 'analysis',
      analysisType: 'analysisType',
      appToken: 'appToken',
      executionMode: 'executionMode',
      fixedWindow: 'fixedWindow',
      graphName: 'graphName',
      includeCollaboration: 'includeCollaboration',
      maxRetryCount: 'maxRetryCount',
      name: 'name',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      requestKey: 'requestKey',
      schedule: 'schedule',
      scope: 'scope',
      startImmediately: 'startImmediately',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agents: { 'type': 'array', 'itemType': 'string' },
      allPositions: 'boolean',
      analysis: CreateSessionScanTaskRequestAnalysis,
      analysisType: 'string',
      appToken: 'string',
      executionMode: 'string',
      fixedWindow: CreateSessionScanTaskRequestFixedWindow,
      graphName: 'string',
      includeCollaboration: 'boolean',
      maxRetryCount: 'number',
      name: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      requestKey: 'string',
      schedule: CreateSessionScanTaskRequestSchedule,
      scope: CreateSessionScanTaskRequestScope,
      startImmediately: 'boolean',
      tenantId: 'string',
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

