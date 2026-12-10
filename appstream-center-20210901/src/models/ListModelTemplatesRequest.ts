// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListModelTemplatesRequest extends $dara.Model {
  /**
   * @remarks
   * The agent platform.
   * 
   * @example
   * ENTERPRISE_AGENTIC_COMPUTER
   */
  agentPlatform?: string;
  /**
   * @remarks
   * The list of agent platforms. This parameter supports Common. If both AgentPlatform and this list are specified, AgentPlatform takes precedence and this list is ignored. If no platform filter is specified, ENTERPRISE is used by default, and you must explicitly include COMMON to query Common model groups. If you also filter by provider, set the value to Common.
   * 
   * @example
   * ["ENTERPRISE"]
   */
  agentPlatformList?: string[];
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
   * The list of agent providers. This parameter supports Common. If both AgentProvider and this list are specified, AgentProvider takes precedence and this list is ignored. You must explicitly include COMMON in the platform filter when querying Common model groups.
   * 
   * @example
   * ["OpenClaw"]
   */
  agentProviderList?: string[];
  /**
   * @remarks
   * The business type.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  bizType?: number;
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
   * Specifies whether to include the system default group when querying User in the Enterprise and Commercial Edition COMMON or Common authorization list. Default value: false. Matched default groups are ranked after all tenant-created groups.
   * 
   * @example
   * true
   */
  includeSystemDefaultGroup?: boolean;
  /**
   * @remarks
   * The display language for the names and descriptions of system default groups. This parameter is also used for name-based searches. Valid values: zh-CN, en-US, ja-JP, and zh-TW. If this parameter is not specified or an unsupported value is provided, Simplified Chinese is used.
   * 
   * @example
   * en-US
   */
  language?: string;
  /**
   * @remarks
   * The list of template group IDs to filter.
   */
  modelTemplateIdList?: string[];
  /**
   * @remarks
   * The name of the model group. Fuzzy match is supported.
   * 
   * @example
   * coding-openai
   */
  name?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Specifying 0 or 1 returns the same result.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The authorization scope filter. Valid values: ALL_USER, USER_MIXED, and RESOURCE_MIXED in strict uppercase. Case variants and unknown values return an InvalidParameter error. If this parameter is not specified, no filtering is applied. Unlike the create and update operations, RESOURCE_MIXED is allowed in filter scenarios to filter non-Common model groups.
   * 
   * @example
   * ALL_USER
   */
  refScope?: string;
  /**
   * @remarks
   * The template source filter. Valid values: User for tenant-created templates (default if not specified) and System for system-preset templates.
   * 
   * @example
   * User
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      agentPlatform: 'AgentPlatform',
      agentPlatformList: 'AgentPlatformList',
      agentProvider: 'AgentProvider',
      agentProviderList: 'AgentProviderList',
      bizType: 'BizType',
      hasModel: 'HasModel',
      includeSystemDefaultGroup: 'IncludeSystemDefaultGroup',
      language: 'Language',
      modelTemplateIdList: 'ModelTemplateIdList',
      name: 'Name',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      refScope: 'RefScope',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentPlatform: 'string',
      agentPlatformList: { 'type': 'array', 'itemType': 'string' },
      agentProvider: 'string',
      agentProviderList: { 'type': 'array', 'itemType': 'string' },
      bizType: 'number',
      hasModel: 'boolean',
      includeSystemDefaultGroup: 'boolean',
      language: 'string',
      modelTemplateIdList: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      refScope: 'string',
      source: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.agentPlatformList)) {
      $dara.Model.validateArray(this.agentPlatformList);
    }
    if(Array.isArray(this.agentProviderList)) {
      $dara.Model.validateArray(this.agentProviderList);
    }
    if(Array.isArray(this.modelTemplateIdList)) {
      $dara.Model.validateArray(this.modelTemplateIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

