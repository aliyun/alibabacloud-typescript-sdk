// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the digital worker, represented as a decimal string.
   * 
   * @example
   * 123456
   */
  agentId?: string;
  /**
   * @remarks
   * The authorization mode for using the worker. SPECIFIED_USERS indicates specified users, and ALL_USERS indicates all users.
   * 
   * @example
   * SPECIFIED_USERS
   */
  authMode?: string;
  /**
   * @remarks
   * The avatar URL of the digital worker. This field is an empty string if no custom avatar is set.
   * 
   * @example
   * https://example.com/agent-avatar.png
   */
  avatarUrl?: string;
  /**
   * @remarks
   * The list of configured business analysis references.
   */
  businessAnalysis?: string[];
  /**
   * @remarks
   * The list of configured business logic references.
   */
  businessLogics?: string[];
  /**
   * @remarks
   * The business execution status code. The value is 200 if the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of codes of associated application connections. If the name bindings of historical workers with the same name cannot be distinguished, this list does not return valid binding values.
   */
  connectionCodes?: string[];
  /**
   * @remarks
   * The ID of the valid position department to which the worker belongs, represented as a decimal string. This field is empty if the worker does not belong to a valid department.
   * 
   * @example
   * 101
   */
  departmentId?: string;
  /**
   * @remarks
   * The business description of the digital worker.
   * 
   * @example
   * Compile weekly sales reports
   */
  description?: string;
  /**
   * @remarks
   * The display name of the digital worker.
   * 
   * @example
   * Sales Assistant
   */
  displayName?: string;
  /**
   * @remarks
   * The creation time of the digital worker, in RFC 3339 format in the UTC time zone, ending with Z.
   * 
   * @example
   * 2026-11-24T04:30:00Z
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The time when the digital worker was last modified, in RFC 3339 format in the UTC time zone, ending with Z.
   * 
   * @example
   * 2026-11-24T04:40:00Z
   */
  gmtModified?: string;
  /**
   * @remarks
   * The technical name of the graph bound to the worker. This field is empty if no graph is bound.
   * 
   * @example
   * sales_graph
   */
  graphName?: string;
  /**
   * @remarks
   * Indicates whether the digital worker is enabled.
   * 
   * @example
   * true
   */
  isActive?: boolean;
  /**
   * @remarks
   * The responsibility or job description of the digital worker.
   * 
   * @example
   * Follow up on sales opportunities
   */
  jobDescription?: string;
  /**
   * @remarks
   * The list of root directory IDs of the enterprise knowledge base explicitly bound to the worker.
   */
  linkedDirectories?: string[];
  /**
   * @remarks
   * The business result description.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The technical name of the digital worker.
   * 
   * @example
   * sales_assistant
   */
  operatingObjectName?: string;
  /**
   * @remarks
   * The technical name of the configured primary object type.
   * 
   * @example
   * customer
   */
  primaryObjectType?: string;
  /**
   * @remarks
   * The list of codes of skills recommended for display. If the name bindings of historical workers with the same name cannot be distinguished, this list does not return valid binding values.
   */
  recommendedSkills?: string[];
  /**
   * @remarks
   * The list of technical names of associated object types.
   */
  relationObjectTypes?: string[];
  /**
   * @remarks
   * The unique identifier of the request, which can be used for troubleshooting.
   * 
   * @example
   * 01900000-0000-7000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * The list of codes of associated skills. If the name bindings of historical workers with the same name cannot be distinguished, this list does not return valid binding values.
   */
  skills?: string[];
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      authMode: 'authMode',
      avatarUrl: 'avatarUrl',
      businessAnalysis: 'businessAnalysis',
      businessLogics: 'businessLogics',
      code: 'code',
      connectionCodes: 'connectionCodes',
      departmentId: 'departmentId',
      description: 'description',
      displayName: 'displayName',
      gmtCreate: 'gmtCreate',
      gmtModified: 'gmtModified',
      graphName: 'graphName',
      isActive: 'isActive',
      jobDescription: 'jobDescription',
      linkedDirectories: 'linkedDirectories',
      message: 'message',
      operatingObjectName: 'operatingObjectName',
      primaryObjectType: 'primaryObjectType',
      recommendedSkills: 'recommendedSkills',
      relationObjectTypes: 'relationObjectTypes',
      requestId: 'requestId',
      skills: 'skills',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      authMode: 'string',
      avatarUrl: 'string',
      businessAnalysis: { 'type': 'array', 'itemType': 'string' },
      businessLogics: { 'type': 'array', 'itemType': 'string' },
      code: 'string',
      connectionCodes: { 'type': 'array', 'itemType': 'string' },
      departmentId: 'string',
      description: 'string',
      displayName: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      graphName: 'string',
      isActive: 'boolean',
      jobDescription: 'string',
      linkedDirectories: { 'type': 'array', 'itemType': 'string' },
      message: 'string',
      operatingObjectName: 'string',
      primaryObjectType: 'string',
      recommendedSkills: { 'type': 'array', 'itemType': 'string' },
      relationObjectTypes: { 'type': 'array', 'itemType': 'string' },
      requestId: 'string',
      skills: { 'type': 'array', 'itemType': 'string' },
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

