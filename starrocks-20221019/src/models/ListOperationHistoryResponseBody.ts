// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOperationHistoryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The value after the operation.
   * 
   * @example
   * FE enable = true
   */
  afterValue?: string;
  /**
   * @remarks
   * The value before the operation.
   * 
   * @example
   * FE enable = false
   */
  beforeValue?: string;
  /**
   * @remarks
   * The start time of the operation.
   * 
   * @example
   * 1742179008000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The end time of the operation.
   * 
   * @example
   * 1742179008000
   */
  gmtEnd?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * c-cd7a3a6f2186d5c9
   */
  instanceId?: string;
  /**
   * @remarks
   * The operation details.
   * 
   * @example
   * Insufficient inventory, operation failed, refunded
   */
  operationDetail?: string;
  /**
   * @remarks
   * The operation ID.
   * 
   * @example
   * op-f49743caa809****
   */
  operationId?: string;
  /**
   * @remarks
   * The operation status. Valid values:
   * - COMPLETED: completed
   * - TERMINATED: terminated
   * - HUMAN_PROCESSING: pending manual processing
   * 
   * @example
   * COMPLETED
   */
  operationStatus?: string;
  /**
   * @remarks
   * The operation type. Valid values:
   * - trial_to_official: upgrade from the trial edition to the standard edition
   * - upgrade_version: version upgrade
   * - update_configuration: configuration update
   * - update_public_network_status: update the public network status
   * - create_cluster: create a cluster
   * - delete_cluster: delete a cluster
   * - disable_cluster: stop a cluster
   * - enable_cluster: recover a cluster
   * - restart_cluster: restart a cluster
   * - migrate_cluster: migrate a cluster
   * - renew_cluster: cluster renewal
   * - modify_charge_type: change the billing method
   * - UPGRADE: upgrade a cluster
   * - DOWNGRADE: downgrade a cluster
   * - create_node_group: create a node group
   * - delete_node_group: delete a node group
   * - disable_node_group: stop a node group
   * - enable_node_group: recover a node group
   * - sre_operation: perform O&M on a cluster
   * - resource_change: resource change
   * - disable_postpaid_resource: disable pay-as-you-go resources
   * - enable_postpaid_resource: recover pay-as-you-go resources
   * - restart_node_group: restart a compute group
   * - enable_ha_cluster: enable high availability (HA) for a cluster to keep it active
   * - restart_node: restart a node
   * - backup: data backup
   * - delete_backup: delete a data backup
   * - cancel_backup_task: cancel a data backup task
   * - modify_timezone: change the system time zone
   * - restore: recover data
   * - switch_az: switch the primary and secondary active zones
   * - rollback_upgrade_version: roll back a version upgrade
   * - scale_out_fe: scale out FE nodes
   * - scale_in_fe: scale in FE nodes
   * - upgrade_fe_cu: upgrade FE CU specifications
   * - downgrade_fe_cu: decrease the quota of FE CU specifications
   * - increase_fe_disk_size: increase the FE disk size
   * - decrease_fe_disk_size: decrease the FE disk size
   * - increase_fe_disk_number: increase the number of FE disks
   * - decrease_fe_disk_number: decrease the number of FE disks
   * - upgrade_fe_disk_performance_level: upgrade the FE disk performance level (PL)
   * - downgrade_fe_disk_performance_level: decrease the quota of the FE disk performance level (PL)
   * - create_agent: create an agent
   * - upgrade_agent_cu: upgrade agent CU specifications
   * - scale_out_be: scale out BE nodes
   * - scale_in_be: scale in BE nodes
   * - upgrade_be_cu: upgrade BE CU specifications
   * - downgrade_be_cu: decrease the quota of BE CU specifications
   * - increase_be_disk_size: increase the BE disk size
   * - decrease_be_disk_size: decrease the BE disk size
   * - increase_be_disk_number: increase the number of BE disks
   * - decrease_be_disk_number: decrease the number of BE disks
   * - upgrade_be_disk_performance_level: upgrade the BE disk performance level (PL)
   * - downgrade_be_disk_performance_level: decrease the quota of the BE disk performance level (PL)
   * - upgrade_be_spec_type: upgrade the BE specification type
   * - downgrade_be_spec_type: decrease the quota of the BE specification type
   * - scale_out_cn: scale out CN nodes
   * - scale_in_cn: scale in CN nodes
   * - upgrade_cn_cu: upgrade CN CU specifications
   * - downgrade_cn_cu: decrease the quota of CN CU specifications
   * - increase_cn_disk_size: increase the CN disk size
   * - decrease_cn_disk_size: decrease the CN disk size
   * - increase_cn_disk_number: increase the number of CN disks
   * - decrease_cn_disk_number: decrease the number of CN disks
   * - upgrade_cn_disk_performance: upgrade the CN disk performance level (PL)
   * - downgrade_cn_disk_performance: decrease the quota of the CN disk performance level (PL)
   * - upgrade_cn_spec_type: upgrade the CN specification type
   * - downgrade_cn_spec_type: decrease the quota of the CN specification type
   * - elastic_scale_out_cn: elastically scale out CN nodes
   * - elastic_scale_in_cn: elastically scale in CN nodes
   * 
   * @example
   * upgrade_version
   */
  operationType?: string;
  /**
   * @remarks
   * The operation progress.
   * 
   * @example
   * 100
   */
  progress?: number;
  static names(): { [key: string]: string } {
    return {
      afterValue: 'AfterValue',
      beforeValue: 'BeforeValue',
      gmtCreate: 'GmtCreate',
      gmtEnd: 'GmtEnd',
      instanceId: 'InstanceId',
      operationDetail: 'OperationDetail',
      operationId: 'OperationId',
      operationStatus: 'OperationStatus',
      operationType: 'OperationType',
      progress: 'Progress',
    };
  }

  static types(): { [key: string]: any } {
    return {
      afterValue: 'string',
      beforeValue: 'string',
      gmtCreate: 'number',
      gmtEnd: 'number',
      instanceId: 'string',
      operationDetail: 'string',
      operationId: 'string',
      operationStatus: 'string',
      operationType: 'string',
      progress: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListOperationHistoryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the permission check failure.
   * 
   * @example
   * {     "PolicyType": "AccountLevelIdentityBasedPolicy",     "AuthPrincipalOwnerId": "xxx",     "EncodedDiagnosticMessage": "xxx",     "AuthPrincipalType": "xxx",     "AuthPrincipalDisplayName": "xxx",     "NoPermissionType": "ImplicitDeny",     "AuthAction": "sr:xxx"   }
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: ListOperationHistoryResponseBodyData[];
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * InvalidParams
   */
  errCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Invalid params: [instance not exists].
   */
  errMessage?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 32A44F0D-BFF6-5664-999A-218BBDE7****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * false
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 832
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      data: 'Data',
      errCode: 'ErrCode',
      errMessage: 'ErrMessage',
      httpStatusCode: 'HttpStatusCode',
      requestId: 'RequestId',
      success: 'Success',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      data: { 'type': 'array', 'itemType': ListOperationHistoryResponseBodyData },
      errCode: 'string',
      errMessage: 'string',
      httpStatusCode: 'number',
      requestId: 'string',
      success: 'boolean',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

