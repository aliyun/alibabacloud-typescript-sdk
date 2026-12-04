// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateEvaluatorSkillRequestFiles extends $dara.Model {
  /**
   * @remarks
   * The content of the skill file.
   * 
   * This parameter is required.
   * 
   * @example
   * # Trace Context Loader
   */
  content?: string;
  /**
   * @remarks
   * The name of the skill file.
   * 
   * This parameter is required.
   * 
   * @example
   * SKILL.md
   */
  name?: string;
  /**
   * @remarks
   * The remark of the file.
   * 
   * @example
   * Primary skill description
   */
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      name: 'name',
      remark: 'remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      name: 'string',
      remark: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEvaluatorSkillRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the AgentSpace.
   * 
   * This parameter is required.
   * 
   * @example
   * prod-agentspace
   */
  agentSpace?: string;
  /**
   * @remarks
   * The description of the skill.
   * 
   * @example
   * Reads trace context to assist evaluation
   */
  description?: string;
  /**
   * @remarks
   * The display name of the skill.
   * 
   * @example
   * Trace Context Reader
   */
  displayName?: string;
  /**
   * @remarks
   * Specifies whether to enable the skill.
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * The target evaluator version for updating the skill. If omitted, the latestVersion of the evaluator is used.
   * 
   * @example
   * v2
   */
  evaluatorVersion?: string;
  /**
   * @remarks
   * The list of skill files. The content of the skill files is updated when this parameter is specified.
   * 
   * @example
   * [{"name":"SKILL.md","content":"# Trace Context Loader","remark":"Primary skill description"}]
   */
  files?: UpdateEvaluatorSkillRequestFiles[];
  /**
   * @remarks
   * The idempotency token. This query parameter is declared in CloudSpec, but the backend does not currently perform idempotency checks.
   * 
   * @example
   * a1b2c3d4-1234-5678-90ab-cdef12345678
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      agentSpace: 'agentSpace',
      description: 'description',
      displayName: 'displayName',
      enable: 'enable',
      evaluatorVersion: 'evaluatorVersion',
      files: 'files',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentSpace: 'string',
      description: 'string',
      displayName: 'string',
      enable: 'boolean',
      evaluatorVersion: 'string',
      files: { 'type': 'array', 'itemType': UpdateEvaluatorSkillRequestFiles },
      clientToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.files)) {
      $dara.Model.validateArray(this.files);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

