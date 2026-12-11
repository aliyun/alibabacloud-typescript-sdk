// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCollaborationGroupRequest extends $dara.Model {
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
   * The ID of the collaboration workspace, such as cg_123456.
   * 
   * This parameter is required.
   * 
   * @example
   * cg_123456
   */
  collaborationGroupId?: string;
  /**
   * @remarks
   * The workspace version in the management summary.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  expectedVersion?: number;
  /**
   * @remarks
   * The new workspace goal. Pass an empty string to clear it. If omitted, the current value is retained.
   * 
   * @example
   * Follow up on key opportunities weekly
   */
  goal?: string;
  /**
   * @remarks
   * The new workspace name. If omitted, the current value is retained.
   * 
   * @example
   * Sales collaboration workspace
   */
  name?: string;
  /**
   * @remarks
   * The user code of the proxied user within the tenant. Used only when the application is configured for external user code proxy.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The WinNexo platform user ID of the proxied user. Used only when the application is configured for platform user ID proxy.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The ID of the target tenant. The caller must have access permissions for the target tenant. If omitted, the valid tenant is resolved based on existing identity rules.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      collaborationGroupId: 'collaborationGroupId',
      expectedVersion: 'expectedVersion',
      goal: 'goal',
      name: 'name',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      collaborationGroupId: 'string',
      expectedVersion: 'number',
      goal: 'string',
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

