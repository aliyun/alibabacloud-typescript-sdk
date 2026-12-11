// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentRequest extends $dara.Model {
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
   * The custom avatar URL of the digital employee. If omitted, the default avatar is used.
   * 
   * @example
   * https://example.com/agent-avatar.png
   */
  avatarUrl?: string;
  /**
   * @remarks
   * The list of business analysis references, such as business.analysis.customer_sales.
   */
  businessAnalysis?: string[];
  /**
   * @remarks
   * The list of business logic references, such as business.logic.customer_status.
   */
  businessLogics?: string[];
  /**
   * @remarks
   * The list of application connection codes to be bound. The connections must be within the configurable scope of the current tenant.
   */
  connectionCodes?: string[];
  /**
   * @remarks
   * The ID of a valid department in the current tenant, represented as a decimal string.
   * 
   * @example
   * 101
   */
  departmentId?: string;
  /**
   * @remarks
   * The business description of the digital employee.
   * 
   * @example
   * Compile weekly sales reports
   */
  description?: string;
  /**
   * @remarks
   * The unique display name of the digital employee in the tenant, with a maximum of 100 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Sales Assistant
   */
  displayName?: string;
  /**
   * @remarks
   * The technical name of the published graph. It can be omitted if no graph is bound, but must be provided when primaryObjectType is specified.
   * 
   * @example
   * sales_graph
   */
  graphName?: string;
  /**
   * @remarks
   * The responsibilities or job description of the digital employee.
   * 
   * @example
   * Follow up on sales opportunities
   */
  jobDescription?: string;
  /**
   * @remarks
   * The list of root directory IDs of the enterprise knowledge base to be bound. The directories must be within the configurable scope of the current tenant.
   */
  linkedDirectories?: string[];
  /**
   * @remarks
   * The unique technical name of the digital employee in the tenant. It must start with a lowercase letter and can be followed by lowercase letters, digits, underscores, or hyphens, with a maximum of 100 characters. graph_schema_ is a reserved prefix for graphs.
   * 
   * This parameter is required.
   * 
   * @example
   * sales_assistant
   */
  operatingObjectName?: string;
  /**
   * @remarks
   * The user code of the proxied user in the tenant. Used only when the proxy identity type of the application is source_uid.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The WinNexo user ID of the proxied user. Used only when the proxy identity type of the application is winnexo_uid.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The technical name of the primary object type in the graph. It must be provided when associated object types, business logics, or business analyses are specified.
   * 
   * @example
   * customer
   */
  primaryObjectType?: string;
  /**
   * @remarks
   * The list of skill codes recommended for display, with a maximum of 6 items. The skills must be enabled and should be enterprise-public skills or skills already bound to the employee.
   */
  recommendedSkills?: string[];
  /**
   * @remarks
   * The list of technical names for associated object types. An empty list follows the graph inference rules.
   */
  relationObjectTypes?: string[];
  /**
   * @remarks
   * The list of skill codes to be bound. The skills must be within the configurable scope of the current tenant.
   */
  skills?: string[];
  /**
   * @remarks
   * The ID of the target tenant. If omitted, the default tenant of the caller is used, and the caller must have access permissions for the tenant.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      avatarUrl: 'avatarUrl',
      businessAnalysis: 'businessAnalysis',
      businessLogics: 'businessLogics',
      connectionCodes: 'connectionCodes',
      departmentId: 'departmentId',
      description: 'description',
      displayName: 'displayName',
      graphName: 'graphName',
      jobDescription: 'jobDescription',
      linkedDirectories: 'linkedDirectories',
      operatingObjectName: 'operatingObjectName',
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
      appToken: 'string',
      avatarUrl: 'string',
      businessAnalysis: { 'type': 'array', 'itemType': 'string' },
      businessLogics: { 'type': 'array', 'itemType': 'string' },
      connectionCodes: { 'type': 'array', 'itemType': 'string' },
      departmentId: 'string',
      description: 'string',
      displayName: 'string',
      graphName: 'string',
      jobDescription: 'string',
      linkedDirectories: { 'type': 'array', 'itemType': 'string' },
      operatingObjectName: 'string',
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

