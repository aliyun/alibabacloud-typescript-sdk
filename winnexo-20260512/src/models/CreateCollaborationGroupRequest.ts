// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCollaborationGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The technical names of the digital employees to bind. Submit 1 to 10 items.
   * 
   * This parameter is required.
   * 
   * @example
   * ["sales_assistant"]
   */
  agentNames?: string[];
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
   * The workspace goal. If omitted, no goal is set.
   * 
   * @example
   * Follow up on key opportunities weekly
   */
  goal?: string;
  /**
   * @remarks
   * The platform user IDs of additional human members.
   * 
   * @example
   * ["10101","10102"]
   */
  memberUserIds?: string[];
  /**
   * @remarks
   * The workspace name. The length must be 1 to 128 characters after leading and trailing whitespaces are removed.
   * 
   * This parameter is required.
   * 
   * @example
   * Sales collaboration workspace
   */
  name?: string;
  /**
   * @remarks
   * The user code of the proxied user within the tenant. Use this parameter only when the application is configured to proxy by external user code.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The WinNexo platform user ID of the proxied user. Use this parameter only when the application is configured to proxy by platform user ID.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The ID of the target tenant. The caller must have access permissions for the target tenant. If omitted, a valid tenant is resolved based on existing identity rules.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      agentNames: 'agentNames',
      appToken: 'appToken',
      goal: 'goal',
      memberUserIds: 'memberUserIds',
      name: 'name',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentNames: { 'type': 'array', 'itemType': 'string' },
      appToken: 'string',
      goal: 'string',
      memberUserIds: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.agentNames)) {
      $dara.Model.validateArray(this.agentNames);
    }
    if(Array.isArray(this.memberUserIds)) {
      $dara.Model.validateArray(this.memberUserIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

