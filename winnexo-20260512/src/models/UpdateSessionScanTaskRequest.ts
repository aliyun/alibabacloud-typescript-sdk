// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSessionScanTaskRequestAnalysisSegments extends $dara.Model {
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
   * The type of the reference segment. Valid values: text for text and skill for skill.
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

export class UpdateSessionScanTaskRequestAnalysis extends $dara.Model {
  /**
   * @remarks
   * The model tier. Valid values: LIGHT for lightweight, STANDARD for standard (default), and FLAGSHIP for flagship.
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
   * The IDs of the accessible reference files. A maximum of 20 IDs can be specified.
   * 
   * @example
   * ["file-01"]
   */
  referenceFileIds?: string[];
  /**
   * @remarks
   * The analysis scenario. Valid values: GENERAL for general analysis (default), FEEDBACK for thumbs-up and thumbs-down analysis, and CREDIT for actual deduction analysis.
   * 
   * @example
   * FEEDBACK
   */
  scenario?: string;
  /**
   * @remarks
   * The ordered text and skill reference segments. A maximum of 100 segments can be specified.
   * 
   * @example
   * [{"type":"text","content":"Summarize the reasons by position"}]
   */
  segments?: UpdateSessionScanTaskRequestAnalysisSegments[];
  /**
   * @remarks
   * The codes of the referenced skills. A maximum of 20 codes can be specified, which must be consistent with the ordered reference segments.
   * 
   * @example
   * ["sales-report"]
   */
  skillCodes?: string[];
  /**
   * @remarks
   * The code of the skill to be analyzed. This parameter can be specified only for CREDIT analysis.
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
      segments: { 'type': 'array', 'itemType': UpdateSessionScanTaskRequestAnalysisSegments },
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

export class UpdateSessionScanTaskRequestFixedWindow extends $dara.Model {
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

export class UpdateSessionScanTaskRequestScopeGroupFeedbackUsers extends $dara.Model {
  /**
   * @remarks
   * The feedback channel. Valid values: PC for platform users and DINGTALK for DingTalk users.
   * 
   * This parameter is required.
   * 
   * @example
   * PC
   */
  channel?: string;
  /**
   * @remarks
   * The identifier of the user who provides feedback within the channel.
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

export class UpdateSessionScanTaskRequestScopeGroup extends $dara.Model {
  /**
   * @remarks
   * The conversation types. Valid values: CHAT for regular conversations, SKILL for skill conversations, and AUTOMATION for automation conversations. If left empty, all types are included.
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
   * The users who provide feedback for thumbs-up and thumbs-down analysis. A maximum of 200 users can be specified. If left empty, all users are included.
   * 
   * @example
   * [{"channel":"PC","userId":"123"}]
   */
  feedbackUsers?: UpdateSessionScanTaskRequestScopeGroupFeedbackUsers[];
  /**
   * @remarks
   * The identifiers of the initiators. If left empty, all initiators are included. This parameter is disabled for thumbs-up and thumbs-down analysis.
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
      feedbackUsers: { 'type': 'array', 'itemType': UpdateSessionScanTaskRequestScopeGroupFeedbackUsers },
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

export class UpdateSessionScanTaskRequestScopePersonalFeedbackUsers extends $dara.Model {
  /**
   * @remarks
   * The feedback channel. Valid values: PC for platform users and DINGTALK for DingTalk users.
   * 
   * This parameter is required.
   * 
   * @example
   * PC
   */
  channel?: string;
  /**
   * @remarks
   * The identifier of the user who provides feedback within the channel.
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

export class UpdateSessionScanTaskRequestScopePersonal extends $dara.Model {
  /**
   * @remarks
   * The conversation types. Valid values: CHAT for regular conversations, SKILL for skill conversations, and AUTOMATION for automation conversations. If left empty, all types are included.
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
   * The users who provide feedback for thumbs-up and thumbs-down analysis. A maximum of 200 users can be specified. If left empty, all users are included.
   * 
   * @example
   * [{"channel":"PC","userId":"123"}]
   */
  feedbackUsers?: UpdateSessionScanTaskRequestScopePersonalFeedbackUsers[];
  /**
   * @remarks
   * The identifiers of the initiators. If left empty, all initiators are included. This parameter is disabled for thumbs-up and thumbs-down analysis.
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
      feedbackUsers: { 'type': 'array', 'itemType': UpdateSessionScanTaskRequestScopePersonalFeedbackUsers },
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

export class UpdateSessionScanTaskRequestScope extends $dara.Model {
  /**
   * @remarks
   * The workspace session scope. If not specified, this scope is disabled.
   * 
   * @example
   * {"enabled":true,"feedbackUsers":[{"channel":"PC","userId":"123"}]}
   */
  group?: UpdateSessionScanTaskRequestScopeGroup;
  /**
   * @remarks
   * The personal session scope. If not specified, this scope is disabled.
   * 
   * @example
   * {"enabled":true,"feedbackUsers":[{"channel":"PC","userId":"123"}]}
   */
  personal?: UpdateSessionScanTaskRequestScopePersonal;
  static names(): { [key: string]: string } {
    return {
      group: 'group',
      personal: 'personal',
    };
  }

  static types(): { [key: string]: any } {
    return {
      group: UpdateSessionScanTaskRequestScopeGroup,
      personal: UpdateSessionScanTaskRequestScopePersonal,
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

export class UpdateSessionScanTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The technical names of the positions. If an empty array is passed, all positions are included by default.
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
   * The analysis configuration required for custom analysis. This parameter is disabled for semantic optimization.
   * 
   * @example
   * {"scenario":"FEEDBACK","prompt":"Summarize the reasons for user thumbs-down"}
   */
  analysis?: UpdateSessionScanTaskRequestAnalysis;
  /**
   * @remarks
   * The analysis type. Valid values: SEMANTIC for semantic optimization and CUSTOM_ANALYSIS for custom analysis.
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
   * Specifies whether to confirm the upgrade of the data extraction criteria for historical scans. Default value: false. This feature is enabled only after confirmation.
   * 
   * @example
   * false
   */
  confirmScopeChange?: boolean;
  /**
   * @remarks
   * The ID of the task definition, which is returned by the create or list task operation. The value is a positive integer in text format.
   * 
   * This parameter is required.
   * 
   * @example
   * 1024
   */
  definitionId?: string;
  /**
   * @remarks
   * The execution mode. Only manual tasks can be updated. Set the value to MANUAL.
   * 
   * This parameter is required.
   * 
   * @example
   * MANUAL
   */
  executionMode?: string;
  /**
   * @remarks
   * The fixed time window required for manual tasks. The interval between the start time and end time must be greater than zero and no more than 30 days.
   * 
   * This parameter is required.
   * 
   * @example
   * {"start":"2026-12-12T00:00:00Z","end":"2026-12-13T00:00:00Z"}
   */
  fixedWindow?: UpdateSessionScanTaskRequestFixedWindow;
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
   * The name of the task. The name must be 1 to 30 characters in length after leading and trailing spaces are removed.
   * 
   * This parameter is required.
   * 
   * @example
   * Weekly feedback analysis
   */
  name?: string;
  /**
   * @remarks
   * The identifier value of the proxy user, which corresponds to the identifier configured in the application credentials, such as winnexo_uid, source_uid, or user attribute code. Specify either this parameter or opsUserId. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The identifier value of the proxy user, which corresponds to the identifier configured in the application credentials, such as winnexo_uid, source_uid, or user attribute code. Specify either this parameter or opsUserCode. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The session scope. The union of personal and workspace scopes. At least one scope must be enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * {"personal":{"enabled":true,"feedbackUsers":[{"channel":"PC","userId":"123"}]}}
   */
  scope?: UpdateSessionScanTaskRequestScope;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. If not specified, the default tenant of the caller is used.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  /**
   * @remarks
   * The current version of the task. When updating, pass the version number returned by the most recent query.
   * 
   * This parameter is required.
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
      appToken: 'appToken',
      confirmScopeChange: 'confirmScopeChange',
      definitionId: 'definitionId',
      executionMode: 'executionMode',
      fixedWindow: 'fixedWindow',
      graphName: 'graphName',
      includeCollaboration: 'includeCollaboration',
      maxRetryCount: 'maxRetryCount',
      name: 'name',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      scope: 'scope',
      tenantId: 'tenantId',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agents: { 'type': 'array', 'itemType': 'string' },
      allPositions: 'boolean',
      analysis: UpdateSessionScanTaskRequestAnalysis,
      analysisType: 'string',
      appToken: 'string',
      confirmScopeChange: 'boolean',
      definitionId: 'string',
      executionMode: 'string',
      fixedWindow: UpdateSessionScanTaskRequestFixedWindow,
      graphName: 'string',
      includeCollaboration: 'boolean',
      maxRetryCount: 'number',
      name: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      scope: UpdateSessionScanTaskRequestScope,
      tenantId: 'string',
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
    if(this.scope && typeof (this.scope as any).validate === 'function') {
      (this.scope as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

