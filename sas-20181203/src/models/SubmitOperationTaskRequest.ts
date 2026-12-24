// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitOperationTaskRequestOperationTaskInstances extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the server.
   * 
   * @example
   * i-uf6533m4vuo3oa33****
   */
  instanceId?: string;
  /**
   * @remarks
   * The ID of the region where the server resides.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the task to roll back.
   * 
   * @example
   * 7d0b10e35e80c9e5ebac5f1054****
   */
  taskId?: string;
  /**
   * @remarks
   * The asset vendor. Valid values:
   * 
   * - **0**: Alibaba Cloud asset
   * - **1**: Non-cloud asset
   * - **2**: IDC asset
   * - **3**, **4**, **5**, **7**: Assets on other clouds
   * - **8**: Lightweight asset
   * 
   * @example
   * 7
   */
  vendor?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      taskId: 'TaskId',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      regionId: 'string',
      taskId: 'string',
      vendor: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitOperationTaskRequestRepairTempParam extends $dara.Model {
  /**
   * @remarks
   * The name of the temporary repair parameter.
   * 
   * @example
   * IPPort
   */
  name?: string;
  /**
   * @remarks
   * The value of the temporary repair parameter.
   * 
   * @example
   * 192.168.1XX.1XX
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitOperationTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to retrieve the check item ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 132
   */
  checkId?: number;
  /**
   * @remarks
   * The dimension of the operation task to submit. Valid values:
   * - INSTANCE: Instance dimension.
   * - CHECK_ID: Check item dimension.
   * 
   * This parameter is required. If this parameter is not specified, the service returns CspmParamIllegal (HTTP 400).
   * 
   * @example
   * CHECK_ID
   */
  dimensionType?: string;
  /**
   * @remarks
   * The asset information required to submit the instance task.
   */
  operationTaskInstances?: SubmitOperationTaskRequestOperationTaskInstances[];
  /**
   * @remarks
   * The association key for cross-page selection when submitting the operation.
   * > You can call the [CreateAssetSelectionConfig](~~CreateAssetSelectionConfig~~) operation and use the BusinessType field to obtain the association key.
   * 
   * @example
   * CSPM_OPERATION_RELATION_KEY_173***
   */
  relationKey?: string;
  /**
   * @remarks
   * The temporary parameters required for the repair task.
   */
  repairTempParam?: SubmitOperationTaskRequestRepairTempParam[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The type of the task to submit. Valid values:
   * - REPAIR: Repair task.
   * - ROLLBACK: Rollback task.
   * 
   * This parameter is required.
   * 
   * @example
   * REPAIR
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      dimensionType: 'DimensionType',
      operationTaskInstances: 'OperationTaskInstances',
      relationKey: 'RelationKey',
      repairTempParam: 'RepairTempParam',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      dimensionType: 'string',
      operationTaskInstances: { 'type': 'array', 'itemType': SubmitOperationTaskRequestOperationTaskInstances },
      relationKey: 'string',
      repairTempParam: { 'type': 'array', 'itemType': SubmitOperationTaskRequestRepairTempParam },
      resourceDirectoryAccountId: 'number',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.operationTaskInstances)) {
      $dara.Model.validateArray(this.operationTaskInstances);
    }
    if(Array.isArray(this.repairTempParam)) {
      $dara.Model.validateArray(this.repairTempParam);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

