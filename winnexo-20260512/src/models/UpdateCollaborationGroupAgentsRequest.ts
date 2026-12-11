// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCollaborationGroupAgentsRequest extends $dara.Model {
  /**
   * @remarks
   * The technical names of the digital employees. Submit 1 to 10 items.
   * 
   * This parameter is required.
   * 
   * @example
   * ["sales_assistant"]
   */
  agentNames?: string[];
  /**
   * @remarks
   * The platform application token issued by the console. When using the application proxy identity, specify the proxied user by using opsUserId or opsUserCode based on the application configuration.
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
   * The user code of the proxied user within the tenant. This parameter is used only when the application is configured to proxy by external user code.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The WinNexo platform user ID of the proxied user. This parameter is used only when the application is configured to proxy by platform user ID.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The ID of the target tenant. The caller must have access permissions for the target tenant. If this parameter is omitted, a valid tenant is resolved based on existing identity rules.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      agentNames: 'agentNames',
      appToken: 'appToken',
      collaborationGroupId: 'collaborationGroupId',
      expectedVersion: 'expectedVersion',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentNames: { 'type': 'array', 'itemType': 'string' },
      appToken: 'string',
      collaborationGroupId: 'string',
      expectedVersion: 'number',
      opsUserCode: 'string',
      opsUserId: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.agentNames)) {
      $dara.Model.validateArray(this.agentNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

