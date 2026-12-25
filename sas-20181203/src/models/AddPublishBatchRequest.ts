// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddPublishBatchRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the rollout batch.
   * 
   * This parameter is required.
   * 
   * @example
   * Batch 1
   */
  batchName?: string;
  /**
   * @remarks
   * The interval between rollout batches.
   * 
   * This parameter is required.
   * 
   * @example
   * 60
   */
  interval?: number;
  /**
   * @remarks
   * The dimension for asset selection. Valid values:
   * 
   * - **0**: instance
   * - **1**: server group
   * - **2**: VPC-connected instance ID
   * 
   * @example
   * 0
   */
  operationBase?: number;
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The target version to upgrade to.
   * 
   * This parameter is required.
   * 
   * @example
   * 0.0.9
   */
  upgradeVersion?: string;
  static names(): { [key: string]: string } {
    return {
      batchName: 'BatchName',
      interval: 'Interval',
      operationBase: 'OperationBase',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      upgradeVersion: 'UpgradeVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchName: 'string',
      interval: 'number',
      operationBase: 'number',
      resourceDirectoryAccountId: 'number',
      upgradeVersion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

