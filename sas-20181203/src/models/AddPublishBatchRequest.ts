// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddPublishBatchRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the release batch.
   * 
   * This parameter is required.
   * 
   * @example
   * Batch 1
   */
  batchName?: string;
  /**
   * @remarks
   * The interval between release batches.
   * 
   * This parameter is required.
   * 
   * @example
   * 60
   */
  interval?: number;
  /**
   * @remarks
   * The asset selection dimension. Valid values:
   * 
   * - **0**: server instance
   * - **1**: server group
   * - **2**: VPC-connected instance ID
   * 
   * @example
   * 0
   */
  operationBase?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies the target upgrade version.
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

