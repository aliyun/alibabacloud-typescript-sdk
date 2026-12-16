// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentResponseBodyAgentExpertSuites extends $dara.Model {
  /**
   * @remarks
   * The artifact version of the official suite.
   * 
   * @example
   * 0.1.0.202610211408
   */
  packageVersion?: string;
  /**
   * @remarks
   * The source of the expert suite.
   * 
   * @example
   * OFFICIAL
   */
  source?: string;
  /**
   * @remarks
   * The ID of the expert suite.
   * 
   * @example
   * dataworks-data-analysis-extension
   */
  suiteId?: string;
  /**
   * @remarks
   * The release version number of the custom suite.
   * 
   * @example
   * 1
   */
  version?: number;
  /**
   * @remarks
   * The version selection expression.
   * 
   * @example
   * ^1.2.3
   */
  versionSelector?: string;
  static names(): { [key: string]: string } {
    return {
      packageVersion: 'PackageVersion',
      source: 'Source',
      suiteId: 'SuiteId',
      version: 'Version',
      versionSelector: 'VersionSelector',
    };
  }

  static types(): { [key: string]: any } {
    return {
      packageVersion: 'string',
      source: 'string',
      suiteId: 'string',
      version: 'number',
      versionSelector: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentResponseBodyAgentInitialConfigOptions extends $dara.Model {
  /**
   * @remarks
   * The default execution mode.
   * 
   * @example
   * plan
   */
  mode?: string;
  /**
   * @remarks
   * The default model identifier.
   * 
   * @example
   * qwen4-max
   */
  model?: string;
  /**
   * @remarks
   * The default reasoning effort.
   * 
   * @example
   * high
   */
  reasoningEffort?: string;
  static names(): { [key: string]: string } {
    return {
      mode: 'Mode',
      model: 'Model',
      reasoningEffort: 'ReasoningEffort',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      model: 'string',
      reasoningEffort: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentResponseBodyAgentSkills extends $dara.Model {
  /**
   * @remarks
   * The name of the custom skill.
   * 
   * @example
   * my-business-skill
   */
  name?: string;
  /**
   * @remarks
   * The artifact version of the official skill.
   * 
   * @example
   * 0.6.0.202608201110
   */
  packageVersion?: string;
  /**
   * @remarks
   * The ID of the official skill.
   * 
   * @example
   * dataworks-semantic
   */
  skillId?: string;
  /**
   * @remarks
   * The source of the skill.
   * 
   * @example
   * OFFICIAL
   */
  source?: string;
  /**
   * @remarks
   * The published version number of the custom skill.
   * 
   * @example
   * 1
   */
  version?: number;
  /**
   * @remarks
   * The version selection expression.
   * 
   * @example
   * ^1.2.3
   */
  versionSelector?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      packageVersion: 'PackageVersion',
      skillId: 'SkillId',
      source: 'Source',
      version: 'Version',
      versionSelector: 'VersionSelector',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      packageVersion: 'string',
      skillId: 'string',
      source: 'string',
      version: 'number',
      versionSelector: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentResponseBodyAgent extends $dara.Model {
  /**
   * @remarks
   * The associated expert suites.
   */
  expertSuites?: CreateAgentResponseBodyAgentExpertSuites[];
  /**
   * @remarks
   * The time when the agent was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1780555634000
   */
  gmtCreateTime?: number;
  /**
   * @remarks
   * The time when the agent was last modified. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1780555634000
   */
  gmtModifiedTime?: number;
  /**
   * @remarks
   * The default configurations of the agent after this save operation. Sessions and single-turn prompts can overwrite the settings by field.
   */
  initialConfigOptions?: CreateAgentResponseBodyAgentInitialConfigOptions;
  /**
   * @remarks
   * The agent name.
   * 
   * @example
   * my-agent
   */
  name?: string;
  /**
   * @remarks
   * The associated skills.
   */
  skills?: CreateAgentResponseBodyAgentSkills[];
  static names(): { [key: string]: string } {
    return {
      expertSuites: 'ExpertSuites',
      gmtCreateTime: 'GmtCreateTime',
      gmtModifiedTime: 'GmtModifiedTime',
      initialConfigOptions: 'InitialConfigOptions',
      name: 'Name',
      skills: 'Skills',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expertSuites: { 'type': 'array', 'itemType': CreateAgentResponseBodyAgentExpertSuites },
      gmtCreateTime: 'number',
      gmtModifiedTime: 'number',
      initialConfigOptions: CreateAgentResponseBodyAgentInitialConfigOptions,
      name: 'string',
      skills: { 'type': 'array', 'itemType': CreateAgentResponseBodyAgentSkills },
    };
  }

  validate() {
    if(Array.isArray(this.expertSuites)) {
      $dara.Model.validateArray(this.expertSuites);
    }
    if(this.initialConfigOptions && typeof (this.initialConfigOptions as any).validate === 'function') {
      (this.initialConfigOptions as any).validate();
    }
    if(Array.isArray(this.skills)) {
      $dara.Model.validateArray(this.skills);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the created agent.
   */
  agent?: CreateAgentResponseBodyAgent;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 824F80BA-1778-5D8A-BAFF-668A4D9C4CC7
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      agent: 'Agent',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agent: CreateAgentResponseBodyAgent,
      requestId: 'string',
    };
  }

  validate() {
    if(this.agent && typeof (this.agent as any).validate === 'function') {
      (this.agent as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

