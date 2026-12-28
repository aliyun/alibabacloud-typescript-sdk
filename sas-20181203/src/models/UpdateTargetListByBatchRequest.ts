// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTargetListByBatchRequestOperationList extends $dara.Model {
  /**
   * @remarks
   * The ID of the server group.
   * > You can call the [DescribeAllGroups](~~DescribeAllGroups~~) operation to query the server group ID.
   * 
   * @example
   * 11883086
   */
  groupId?: string;
  /**
   * @remarks
   * The operation type. Valid values:
   * 
   * - **add**: Add.
   * - **del**: Delete.
   * 
   * @example
   * add
   */
  operation?: string;
  /**
   * @remarks
   * The UUID of the server.
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain this parameter.
   * 
   * @example
   * de393767-6fe1-4a8d-837d-927a2b******
   */
  uuid?: string;
  /**
   * @remarks
   * The ID of the VPC-connected instance.
   * 
   * @example
   * vpc-bp1ow0rm9t92iza******
   */
  vpcInstanceId?: string;
  static names(): { [key: string]: string } {
    return {
      groupId: 'GroupId',
      operation: 'Operation',
      uuid: 'Uuid',
      vpcInstanceId: 'VpcInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'string',
      operation: 'string',
      uuid: 'string',
      vpcInstanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTargetListByBatchRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the publish batch.
   * > You must first call [AddPublishBatch](~~AddPublishBatch~~) to create a publish batch and obtain the returned BatchId. The account must also have the BigCustomer qualification, which can be verified by checking the Data.BigCustomer field returned by [GetCurrentVersionPublish](~~GetCurrentVersionPublish~~).
   * 
   * This parameter is required.
   * 
   * @example
   * 52370
   */
  batchId?: number;
  /**
   * @remarks
   * The list of asset operations.
   * 
   * This parameter is required.
   */
  operationList?: UpdateTargetListByBatchRequestOperationList[];
  /**
   * @remarks
   * The ID of the member account in the resource directory. The ID is an Alibaba Cloud account ID.
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      batchId: 'BatchId',
      operationList: 'OperationList',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchId: 'number',
      operationList: { 'type': 'array', 'itemType': UpdateTargetListByBatchRequestOperationList },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.operationList)) {
      $dara.Model.validateArray(this.operationList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

