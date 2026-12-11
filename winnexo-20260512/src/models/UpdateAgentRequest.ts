// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAgentRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the digital employee. Use a decimal string.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  agentId?: string;
  /**
   * @remarks
   * The platform application token issued by the console. When using the application proxy identity, specify the proxied user through opsUserId or opsUserCode based on the application configuration.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The avatar URL of the digital employee. You can pass an empty string to restore the default avatar during editing.
   * 
   * @example
   * https://example.com/agent-avatar.png
   */
  avatarUrl?: string;
  /**
   * @remarks
   * The list of business analysis references. When modifying the graph object configuration, this list must be submitted together with the primary object type, related objects, and business logic.
   */
  businessAnalysis?: string[];
  /**
   * @remarks
   * The list of business logic references. When modifying the graph object configuration, this list must be submitted together with the primary object type, related objects, and business analysis.
   */
  businessLogics?: string[];
  /**
   * @remarks
   * Pass true to remove the department affiliation. You must not pass departmentId at the same time.
   * 
   * @example
   * true
   */
  clearDepartment?: boolean;
  /**
   * @remarks
   * The list of associated application connection codes. Pass an empty array to clear explicit bindings.
   */
  connectionCodes?: string[];
  /**
   * @remarks
   * The ID of a valid position department in the current tenant. Use a decimal string. This parameter is mutually exclusive with setting clearDepartment to true.
   * 
   * @example
   * 101
   */
  departmentId?: string;
  /**
   * @remarks
   * The business description of the digital employee. You can pass an empty string to clear it during editing.
   * 
   * @example
   * Compile sales weekly reports
   */
  description?: string;
  /**
   * @remarks
   * The unique display name of the digital employee within the tenant. Maximum length: 100 characters.
   * 
   * @example
   * Sales Assistant
   */
  displayName?: string;
  /**
   * @remarks
   * The technical name of the published graph. You can establish a binding for an employee who is not yet bound to a graph. If already bound, you can only pass the original technical name of the graph.
   * 
   * @example
   * sales_graph
   */
  graphName?: string;
  /**
   * @remarks
   * The responsibilities or job description of the digital employee. You can pass an empty string to clear it during editing.
   * 
   * @example
   * Follow up on sales opportunities
   */
  jobDescription?: string;
  /**
   * @remarks
   * The list of explicitly bound enterprise knowledge base root directory IDs. Pass an empty array to clear the bindings.
   */
  linkedDirectories?: string[];
  /**
   * @remarks
   * The user code of the proxied user within the tenant. This parameter is used only when the proxy identity type of the application is source_uid.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The WinNexo user ID of the proxied user. This parameter is used only when the proxy identity type of the application is winnexo_uid.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The technical name of the primary object type in the graph. When modifying the primary object, related objects, business logic, or business analysis, you must provide primaryObjectType, relationObjectTypes, businessLogics, and businessAnalysis simultaneously.
   * 
   * @example
   * customer
   */
  primaryObjectType?: string;
  /**
   * @remarks
   * The list of skill codes recommended for display, up to 6 items. The skills must be enabled and should be enterprise-public skills or skills already bound to the employee. You can pass an empty array to clear explicit recommendation configurations.
   */
  recommendedSkills?: string[];
  /**
   * @remarks
   * The list of technical names for related object types. When modifying the graph object configuration, this list must be submitted together with the primary object type, business logic, and business analysis. An empty list follows the graph derivation rules.
   */
  relationObjectTypes?: string[];
  /**
   * @remarks
   * The list of associated skill codes. You can pass an empty array to remove explicit skill bindings. When changing associated skills, the system removes invalid recommended skill configurations.
   */
  skills?: string[];
  /**
   * @remarks
   * The ID of the target tenant. If omitted, the default tenant of the caller is used. The caller must have access permissions for the tenant.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      appToken: 'appToken',
      avatarUrl: 'avatarUrl',
      businessAnalysis: 'businessAnalysis',
      businessLogics: 'businessLogics',
      clearDepartment: 'clearDepartment',
      connectionCodes: 'connectionCodes',
      departmentId: 'departmentId',
      description: 'description',
      displayName: 'displayName',
      graphName: 'graphName',
      jobDescription: 'jobDescription',
      linkedDirectories: 'linkedDirectories',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      primaryObjectType: 'primaryObjectType',
      recommendedSkills: 'recommendedSkills',
      relationObjectTypes: 'relationObjectTypes',
      skills: 'skills',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      appToken: 'string',
      avatarUrl: 'string',
      businessAnalysis: { 'type': 'array', 'itemType': 'string' },
      businessLogics: { 'type': 'array', 'itemType': 'string' },
      clearDepartment: 'boolean',
      connectionCodes: { 'type': 'array', 'itemType': 'string' },
      departmentId: 'string',
      description: 'string',
      displayName: 'string',
      graphName: 'string',
      jobDescription: 'string',
      linkedDirectories: { 'type': 'array', 'itemType': 'string' },
      opsUserCode: 'string',
      opsUserId: 'string',
      primaryObjectType: 'string',
      recommendedSkills: { 'type': 'array', 'itemType': 'string' },
      relationObjectTypes: { 'type': 'array', 'itemType': 'string' },
      skills: { 'type': 'array', 'itemType': 'string' },
      tenantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.businessAnalysis)) {
      $dara.Model.validateArray(this.businessAnalysis);
    }
    if(Array.isArray(this.businessLogics)) {
      $dara.Model.validateArray(this.businessLogics);
    }
    if(Array.isArray(this.connectionCodes)) {
      $dara.Model.validateArray(this.connectionCodes);
    }
    if(Array.isArray(this.linkedDirectories)) {
      $dara.Model.validateArray(this.linkedDirectories);
    }
    if(Array.isArray(this.recommendedSkills)) {
      $dara.Model.validateArray(this.recommendedSkills);
    }
    if(Array.isArray(this.relationObjectTypes)) {
      $dara.Model.validateArray(this.relationObjectTypes);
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

