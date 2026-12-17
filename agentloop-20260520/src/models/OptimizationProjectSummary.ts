// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OptimizationProjectSummary extends $dara.Model {
  /**
   * @remarks
   * The name of the associated AgentSpace.
   * 
   * @example
   * wx-coding
   */
  agentSpaceName?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-11-30T07:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the optimization project.
   * 
   * @example
   * Improve issue troubleshooting and answer accuracy
   */
  description?: string;
  /**
   * @remarks
   * The display name of the optimization project.
   * 
   * @example
   * DingTalk Q&A optimization
   */
  displayName?: string;
  /**
   * @remarks
   * The ID of the optimization project.
   * 
   * @example
   * optproj_8829da60c21d48189a2c058fd61d83db
   */
  projectId?: string;
  /**
   * @remarks
   * The name of the optimization project.
   * 
   * @example
   * dingtalk-qa
   */
  projectName?: string;
  /**
   * @remarks
   * The ID of the region where the project is located.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The status of the optimization project. Projects that can be queried are in the Active state.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The runtime mode, filter scope, and automation summary.
   */
  summary?: { [key: string]: any };
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 2026-11-30T08:00:00Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      agentSpaceName: 'agentSpaceName',
      createTime: 'createTime',
      description: 'description',
      displayName: 'displayName',
      projectId: 'projectId',
      projectName: 'projectName',
      regionId: 'regionId',
      status: 'status',
      summary: 'summary',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentSpaceName: 'string',
      createTime: 'string',
      description: 'string',
      displayName: 'string',
      projectId: 'string',
      projectName: 'string',
      regionId: 'string',
      status: 'string',
      summary: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      updateTime: 'string',
    };
  }

  validate() {
    if(this.summary) {
      $dara.Model.validateMap(this.summary);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

