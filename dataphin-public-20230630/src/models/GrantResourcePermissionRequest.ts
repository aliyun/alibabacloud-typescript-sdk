// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GrantResourcePermissionRequestGrantCommandResourceList extends $dara.Model {
  /**
   * @remarks
   * The authorization environment for the current project or data block. Valid values: DEV and PROD. This field takes precedence over GrantCommand.ResourceEnv. For example, if DEV is specified at the request level and PROD is specified for a specific resource item, the item is authorized in the PROD environment. To grant both DEV and PROD permissions for the same project or block, include two identical ResourceIds in ResourceList and specify DEV and PROD for each. Example: `{"ResourceId":"20001","ResourceEnv":"PROD"}` authorizes the item in the PROD environment.
   * 
   * @example
   * DEV
   */
  resourceEnv?: string;
  /**
   * @remarks
   * The resource ID.
   * 
   * @example
   * hadoop.300000806.data_distill.behavior_gameinfor_01
   */
  resourceId?: string;
  static names(): { [key: string]: string } {
    return {
      resourceEnv: 'ResourceEnv',
      resourceId: 'ResourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceEnv: 'string',
      resourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GrantResourcePermissionRequestGrantCommand extends $dara.Model {
  /**
   * @remarks
   * Specifies the account type for the entire UserIdList. Valid values: PERSONAL for individual accounts, USER_GROUP for user groups, and PRODUCE for production accounts. If omitted, the server identifies individual and production accounts one by one. When granting permissions to a user group, you must explicitly pass USER_GROUP. For full-scope authorization, you can omit this field or pass PRODUCE, and the server will still verify the actual account type for each ID. Example: `"PRODUCE"` corresponds to a production account, `"USER_GROUP"` corresponds to a user group, and `"PERSONAL"` corresponds to an individual account.
   * 
   * @example
   * PRODUCE
   */
  accountType?: string;
  /**
   * @remarks
   * If omitted, permissions are granted based on the specific resources listed in ResourceList. For single-engine tenants, you can pass projectAllTable to grant permissions on all tables in the selected environment of the project, or pass bizUnitAllLogicTable to grant permissions on all logical tables in the selected environment of the data block. Both full-scope authorizations require that every ID in UserIdList corresponds to a real production account. If any account does not meet this requirement, the entire batch is rejected. Example: `"projectAllTable"` grants full-scope permissions for the project, `"bizUnitAllLogicTable"` grants full-scope permissions for the block, and this field can be omitted when authorizing only a single table.
   * 
   * @example
   * projectAllTable
   */
  authScope?: string;
  /**
   * @remarks
   * The expiration timestamp in milliseconds.
   * 
   * @example
   * 1717343597000
   */
  effectiveEnd?: string;
  /**
   * @remarks
   * The operation type.
   * 
   * This parameter is required.
   */
  operateList?: string[];
  /**
   * @remarks
   * The reason for authorization.
   * 
   * @example
   * Required for business data analytics
   */
  reason?: string;
  /**
   * @remarks
   * The request-level default environment for full-scope authorization of a project or block. Valid values: DEV for the development environment and PROD for the production environment. Each resource item prioritizes its own ResourceEnv. If omitted at the item level, this field is used. If omitted in both places, PROD is used. Example: `"DEV"` authorizes resources without item-specific environments to the development environment, and `"PROD"` authorizes them to the production environment.
   * 
   * @example
   * PROD
   */
  resourceEnv?: string;
  /**
   * @remarks
   * The resources.
   * 
   * This parameter is required.
   */
  resourceList?: GrantResourcePermissionRequestGrantCommandResourceList[];
  /**
   * @remarks
   * The resource type.
   * 
   * This parameter is required.
   * 
   * @example
   * PHYSICAL_TABLE
   */
  resourceType?: string;
  /**
   * @remarks
   * The users pending authorization.
   * 
   * This parameter is required.
   */
  userIdList?: string[];
  static names(): { [key: string]: string } {
    return {
      accountType: 'AccountType',
      authScope: 'AuthScope',
      effectiveEnd: 'EffectiveEnd',
      operateList: 'OperateList',
      reason: 'Reason',
      resourceEnv: 'ResourceEnv',
      resourceList: 'ResourceList',
      resourceType: 'ResourceType',
      userIdList: 'UserIdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountType: 'string',
      authScope: 'string',
      effectiveEnd: 'string',
      operateList: { 'type': 'array', 'itemType': 'string' },
      reason: 'string',
      resourceEnv: 'string',
      resourceList: { 'type': 'array', 'itemType': GrantResourcePermissionRequestGrantCommandResourceList },
      resourceType: 'string',
      userIdList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.operateList)) {
      $dara.Model.validateArray(this.operateList);
    }
    if(Array.isArray(this.resourceList)) {
      $dara.Model.validateArray(this.resourceList);
    }
    if(Array.isArray(this.userIdList)) {
      $dara.Model.validateArray(this.userIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GrantResourcePermissionRequest extends $dara.Model {
  /**
   * @remarks
   * The grant request.
   * 
   * This parameter is required.
   */
  grantCommand?: GrantResourcePermissionRequestGrantCommand;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The operator ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  static names(): { [key: string]: string } {
    return {
      grantCommand: 'GrantCommand',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      grantCommand: GrantResourcePermissionRequestGrantCommand,
      opTenantId: 'number',
      opUserId: 'string',
    };
  }

  validate() {
    if(this.grantCommand && typeof (this.grantCommand as any).validate === 'function') {
      (this.grantCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

