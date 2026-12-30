// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ApplyResourcePermissionRequestApplyCommandGrantToUsers extends $dara.Model {
  /**
   * @remarks
   * The account type.
   * 
   * This parameter is required.
   * 
   * @example
   * PERSONAL
   */
  accountType?: string;
  /**
   * @remarks
   * The expiration date of the permission. Format: yyyy-MM-dd.
   * 
   * @example
   * 2026-12-31
   */
  periodEnd?: string;
  /**
   * @remarks
   * The permission validity period type.
   * 
   * @example
   * DAYS_30
   */
  periodType?: string;
  /**
   * @remarks
   * The project ID of the production account. Required when the account type is set to PRODUCE.
   * 
   * @example
   * 7298904510790528
   */
  projectId?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 300001186
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      accountType: 'AccountType',
      periodEnd: 'PeriodEnd',
      periodType: 'PeriodType',
      projectId: 'ProjectId',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountType: 'string',
      periodEnd: 'string',
      periodType: 'string',
      projectId: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ApplyResourcePermissionRequestApplyCommandResourceListChildren extends $dara.Model {
  /**
   * @remarks
   * Required when submitting child resources of a rule.
   * 
   * @example
   * 101
   */
  resourceId?: string;
  static names(): { [key: string]: string } {
    return {
      resourceId: 'ResourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class ApplyResourcePermissionRequestApplyCommandResourceList extends $dara.Model {
  /**
   * @remarks
   * The selected child resources of the rule. Required only for row-level permission applications.
   */
  children?: ApplyResourcePermissionRequestApplyCommandResourceListChildren[];
  /**
   * @remarks
   * The list of column names specified for column-level permissions. Required when the granularity is set to COLUMN.
   */
  columnList?: string[];
  /**
   * @remarks
   * The resource ID. If you apply for row-level permissions, specify the row permission object ID. For tables, this is the table metadata GUID.
   * 
   * This parameter is required.
   * 
   * @example
   * dp_ds_table_xxx
   */
  resourceId?: string;
  static names(): { [key: string]: string } {
    return {
      children: 'Children',
      columnList: 'ColumnList',
      resourceId: 'ResourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      children: { 'type': 'array', 'itemType': ApplyResourcePermissionRequestApplyCommandResourceListChildren },
      columnList: { 'type': 'array', 'itemType': 'string' },
      resourceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.children)) {
      $dara.Model.validateArray(this.children);
    }
    if(Array.isArray(this.columnList)) {
      $dara.Model.validateArray(this.columnList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ApplyResourcePermissionRequestApplyCommand extends $dara.Model {
  /**
   * @remarks
   * The list of users to whom permissions are granted.
   * 
   * This parameter is required.
   */
  grantToUsers?: ApplyResourcePermissionRequestApplyCommandGrantToUsers[];
  /**
   * @remarks
   * The permission granularity. Required for table resources. Valid values: TABLE for table-level permissions, and COLUMN for column-level permissions.
   * 
   * @example
   * TABLE
   */
  granularity?: string;
  /**
   * @remarks
   * The list of operation types.
   * 
   * This parameter is required.
   */
  operateList?: string[];
  /**
   * @remarks
   * The reason for the application. Required. It cannot be empty or contain only whitespace characters.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  reason?: string;
  /**
   * @remarks
   * The resource environment. Required for function resources. Valid values: DEV and PROD.
   * 
   * @example
   * PROD
   */
  resourceEnv?: string;
  /**
   * @remarks
   * The list of resources for which permissions are applied.
   * 
   * This parameter is required.
   */
  resourceList?: ApplyResourcePermissionRequestApplyCommandResourceList[];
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
  static names(): { [key: string]: string } {
    return {
      grantToUsers: 'GrantToUsers',
      granularity: 'Granularity',
      operateList: 'OperateList',
      reason: 'Reason',
      resourceEnv: 'ResourceEnv',
      resourceList: 'ResourceList',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      grantToUsers: { 'type': 'array', 'itemType': ApplyResourcePermissionRequestApplyCommandGrantToUsers },
      granularity: 'string',
      operateList: { 'type': 'array', 'itemType': 'string' },
      reason: 'string',
      resourceEnv: 'string',
      resourceList: { 'type': 'array', 'itemType': ApplyResourcePermissionRequestApplyCommandResourceList },
      resourceType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.grantToUsers)) {
      $dara.Model.validateArray(this.grantToUsers);
    }
    if(Array.isArray(this.operateList)) {
      $dara.Model.validateArray(this.operateList);
    }
    if(Array.isArray(this.resourceList)) {
      $dara.Model.validateArray(this.resourceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ApplyResourcePermissionRequest extends $dara.Model {
  /**
   * @remarks
   * The permission application request.
   * 
   * This parameter is required.
   */
  applyCommand?: ApplyResourcePermissionRequestApplyCommand;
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
   * The ID of the operator.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  static names(): { [key: string]: string } {
    return {
      applyCommand: 'ApplyCommand',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyCommand: ApplyResourcePermissionRequestApplyCommand,
      opTenantId: 'number',
      opUserId: 'string',
    };
  }

  validate() {
    if(this.applyCommand && typeof (this.applyCommand as any).validate === 'function') {
      (this.applyCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

