// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdatePublishBatchRequest extends $dara.Model {
  /**
   * @remarks
   * The release batch ID.
   * 
   * @example
   * 52370
   */
  batchId?: number;
  /**
   * @remarks
   * The release batch name.
   * 
   * @example
   * Batch 1
   */
  batchName?: string;
  /**
   * @remarks
   * The release batch interval.
   * 
   * @example
   * 60
   */
  interval?: number;
  /**
   * @remarks
   * The asset selection dimension. Valid values:
   * 
   * - **0**: machine instance
   * - **1**: machine group
   * - **2**: VPC-connected instance ID
   * 
   * @example
   * 0
   */
  operationBase?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      batchId: 'BatchId',
      batchName: 'BatchName',
      interval: 'Interval',
      operationBase: 'OperationBase',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchId: 'number',
      batchName: 'string',
      interval: 'number',
      operationBase: 'number',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

