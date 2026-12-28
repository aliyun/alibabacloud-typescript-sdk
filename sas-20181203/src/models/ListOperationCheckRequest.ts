// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOperationCheckRequestOperationTaskInstances extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the cloud asset.
   * 
   * @example
   * r-bp1642ib4bg2bm****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The asset vendor. Valid values:
   * 
   * - **ALIYUN**: Alibaba Cloud
   * 
   * @example
   * ALIYUN
   */
  vendor?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      regionId: 'string',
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

export class ListOperationCheckRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * > Call the [ListCheckResult](~~ListCheckResult~~) operation to obtain this parameter.
   * This parameter is required. If it is not provided, the operation returns a CspmParamIllegal (invalid parameter) error.
   * 
   * @example
   * 23
   */
  checkId?: number;
  /**
   * @remarks
   * The end time of the queried tasks. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1719923175001
   */
  endTime?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: zh. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The information about the instances to be operated.
   * 
   * > Each instance information must include Vendor, RegionId, and InstanceId. You must provide at least one instance. If no instance is provided or the value is empty, the operation returns a CspmParamIllegal (invalid parameter) error.
   * 
   * This parameter is required.
   */
  operationTaskInstances?: ListOperationCheckRequestOperationTaskInstances[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The start time of the queried tasks. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1719923175000
   */
  startTime?: number;
  /**
   * @remarks
   * The type of the task. Valid values:
   * - **REPAIR**: Repair task
   * - **ROLLBACK**: Rollback task
   * 
   * > If the value is invalid, the default value REPAIR is used.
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
      endTime: 'EndTime',
      lang: 'Lang',
      operationTaskInstances: 'OperationTaskInstances',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      startTime: 'StartTime',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      endTime: 'number',
      lang: 'string',
      operationTaskInstances: { 'type': 'array', 'itemType': ListOperationCheckRequestOperationTaskInstances },
      resourceDirectoryAccountId: 'number',
      startTime: 'number',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.operationTaskInstances)) {
      $dara.Model.validateArray(this.operationTaskInstances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

