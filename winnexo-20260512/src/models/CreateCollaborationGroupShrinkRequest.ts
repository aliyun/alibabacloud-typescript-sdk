// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCollaborationGroupShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The technical names of the digital employees to bind. Submit 1 to 10 items.
   * 
   * This parameter is required.
   * 
   * @example
   * ["sales_assistant"]
   */
  agentNamesShrink?: string;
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
  memberUserIdsShrink?: string;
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
      agentNamesShrink: 'agentNames',
      appToken: 'appToken',
      goal: 'goal',
      memberUserIdsShrink: 'memberUserIds',
      name: 'name',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentNamesShrink: 'string',
      appToken: 'string',
      goal: 'string',
      memberUserIdsShrink: 'string',
      name: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

