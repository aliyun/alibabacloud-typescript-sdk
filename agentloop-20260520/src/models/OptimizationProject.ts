// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { OptimizationProjectResource } from "./OptimizationProjectResource";


export class OptimizationProject extends $dara.Model {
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
   * The project configuration, including the trajectoryFilter object.
   */
  config?: { [key: string]: any };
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
   * The optimization project description.
   * 
   * @example
   * Improve issue identification and answer accuracy
   */
  description?: string;
  /**
   * @remarks
   * The optimization project display name.
   * 
   * @example
   * DingTalk Q&A optimization
   */
  displayName?: string;
  /**
   * @remarks
   * The optimization project ID.
   * 
   * @example
   * optproj_8829da60c21d48189a2c058fd61d83db
   */
  projectId?: string;
  /**
   * @remarks
   * The optimization project name.
   * 
   * @example
   * dingtalk-qa
   */
  projectName?: string;
  /**
   * @remarks
   * The region where the project is located.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The directly associated resources.
   */
  resources?: OptimizationProjectResource[];
  /**
   * @remarks
   * Projects that can be queried are in the Active state.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The execution mode, filter scope, and automated summary.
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
      config: 'config',
      createTime: 'createTime',
      description: 'description',
      displayName: 'displayName',
      projectId: 'projectId',
      projectName: 'projectName',
      regionId: 'regionId',
      resources: 'resources',
      status: 'status',
      summary: 'summary',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentSpaceName: 'string',
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      createTime: 'string',
      description: 'string',
      displayName: 'string',
      projectId: 'string',
      projectName: 'string',
      regionId: 'string',
      resources: { 'type': 'array', 'itemType': OptimizationProjectResource },
      status: 'string',
      summary: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      updateTime: 'string',
    };
  }

  validate() {
    if(this.config) {
      $dara.Model.validateMap(this.config);
    }
    if(Array.isArray(this.resources)) {
      $dara.Model.validateArray(this.resources);
    }
    if(this.summary) {
      $dara.Model.validateMap(this.summary);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

