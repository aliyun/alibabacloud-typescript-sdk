// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckResourcePermissionRequestCheckCommandResourceList extends $dara.Model {
  /**
   * @remarks
   * The resource ID.
   * 
   * This parameter is required.
   * 
   * @example
   * hadoop.300000806.data_distill.behavior_gameinfor_01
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

export class CheckResourcePermissionRequestCheckCommand extends $dara.Model {
  /**
   * @remarks
   * The operation type.
   * 
   * This parameter is required.
   * 
   * @example
   * UPDATE
   */
  operate?: string;
  /**
   * @remarks
   * The permission resources.
   * 
   * This parameter is required.
   */
  resourceList?: CheckResourcePermissionRequestCheckCommandResourceList[];
  /**
   * @remarks
   * The resource type. Valid values:
   * - PHYSICAL_TABLE: physical table
   * - PHYSICAL_FIELD: physical table field
   * - LOGICAL_TABLE: logical fact table
   * - LOGICAL_FIELD: logical fact table field
   * - LABEL_TABLE: logical label table
   * - LABEL_FIELD: logical label table field
   * - DATASOURCE: data source
   * - GLOBAL_PARAM: global parameter
   * - REALTIME_LOGICAL_TABLE: real-time logical table
   * - REALTIME_LOGICAL_FIELD: real-time logical table field
   * - REALTIME_MIRROR_TABLE: mirror table
   * - REALTIME_MIRROR_FIELD: real-time mirror table field
   * - FUNCTION: function
   * - FEATURE: feature permission
   * - PHYSICAL_VIEW: physical view
   * - LOGICAL_VIEW: logical view
   * - QD_SERVICE_FEATURE: service label
   * - QD_ADVANCED_FEATURE: advanced label
   * - QD_CLUSTER: group
   * - QD_EVENT: event
   * - QD_OFFLINE_SERVICE: offline label service task
   * - PHYSICAL_MATERIALIZED_VIEW: materialized view
   * 
   * This parameter is required.
   * 
   * @example
   * PHYSICAL_TABLE
   */
  resourceType?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 323231
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      operate: 'Operate',
      resourceList: 'ResourceList',
      resourceType: 'ResourceType',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operate: 'string',
      resourceList: { 'type': 'array', 'itemType': CheckResourcePermissionRequestCheckCommandResourceList },
      resourceType: 'string',
      userId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.resourceList)) {
      $dara.Model.validateArray(this.resourceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CheckResourcePermissionRequest extends $dara.Model {
  /**
   * @remarks
   * Checks the resource permissions of a user.
   * 
   * This parameter is required.
   */
  checkCommand?: CheckResourcePermissionRequestCheckCommand;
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
      checkCommand: 'CheckCommand',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkCommand: CheckResourcePermissionRequestCheckCommand,
      opTenantId: 'number',
      opUserId: 'string',
    };
  }

  validate() {
    if(this.checkCommand && typeof (this.checkCommand as any).validate === 'function') {
      (this.checkCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

