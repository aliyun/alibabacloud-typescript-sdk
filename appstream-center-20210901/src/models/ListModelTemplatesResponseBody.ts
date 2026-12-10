// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListModelTemplatesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The Agent platform, such as ENTERPRISE or ENTERPRISE_JVS.
   * 
   * @example
   * ENTERPRISE_AGENTIC_COMPUTER
   */
  agentPlatform?: string;
  /**
   * @remarks
   * The name of the agent provider.
   * 
   * @example
   * OpenClaw
   */
  agentProvider?: string;
  /**
   * @remarks
   * The JSON object for the model group configuration.
   * 
   * @example
   * {
   * 	"defaults": {
   * 		"model": {
   * 			"primary": "bailian/qwen3.5-plus"
   * 		}
   * 	}
   * }
   */
  config?: string;
  /**
   * @remarks
   * The description of the template group.
   * 
   * @example
   * Test model group
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether a model is configured in the group.
   * 
   * @example
   * true
   */
  hasModel?: boolean;
  /**
   * @remarks
   * The number of models in the model group, including the number of referenced system provider models.
   * 
   * @example
   * 8
   */
  modelCount?: number;
  /**
   * @remarks
   * The ID of the model group.
   * 
   * @example
   * mt-xxxx
   */
  modelTemplateId?: string;
  /**
   * @remarks
   * The name of the template group.
   * 
   * @example
   * model-template-001
   */
  name?: string;
  /**
   * @remarks
   * The authorization scope of the group. Valid values: ALL_USER: all users. USER_MIXED: a mix of user groups and users, which applies only to Common groups.
   * 
   * @example
   * ALL_USER
   */
  refScope?: string;
  /**
   * @remarks
   * The source of the group. A value of User indicates a custom group, and a value of System indicates a system group.
   * 
   * @example
   * System
   */
  source?: string;
  /**
   * @remarks
   * The number of authorized users in the group. This parameter is returned only when ListModelTemplates is called and refScope is set to USER_MIXED. Otherwise, null is returned.
   * 
   * @example
   * 1
   */
  userCount?: number;
  /**
   * @remarks
   * The number of authorized user groups in the group. This parameter is returned only when ListModelTemplates is called and refScope is set to USER_MIXED. Otherwise, null is returned.
   * 
   * @example
   * 2
   */
  userGroupCount?: number;
  static names(): { [key: string]: string } {
    return {
      agentPlatform: 'AgentPlatform',
      agentProvider: 'AgentProvider',
      config: 'Config',
      description: 'Description',
      hasModel: 'HasModel',
      modelCount: 'ModelCount',
      modelTemplateId: 'ModelTemplateId',
      name: 'Name',
      refScope: 'RefScope',
      source: 'Source',
      userCount: 'UserCount',
      userGroupCount: 'UserGroupCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentPlatform: 'string',
      agentProvider: 'string',
      config: 'string',
      description: 'string',
      hasModel: 'boolean',
      modelCount: 'number',
      modelTemplateId: 'string',
      name: 'string',
      refScope: 'string',
      source: 'string',
      userCount: 'number',
      userGroupCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListModelTemplatesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of returned data objects.
   */
  data?: ListModelTemplatesResponseBodyData[];
  /**
   * @remarks
   * The current page number of the query results.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of query results per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of query results.
   * 
   * @example
   * 30
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListModelTemplatesResponseBodyData },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

