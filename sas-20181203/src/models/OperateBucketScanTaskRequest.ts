// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateBucketScanTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the bucket. Note: This parameter is actually required. If it is not provided, the API returns InvalidBucketName (400).
   * 
   * @example
   * iboxpublic****
   */
  bucketName?: string;
  /**
   * @remarks
   * The operation to perform on the bucket. Valid values:
   * 
   * - **1**: Cancel the scan.
   * 
   * @example
   * 1
   */
  operateCode?: number;
  /**
   * @remarks
   * The ID of the member account in the resource directory. This is an Alibaba Cloud account.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The business source. Valid values:
   * - **OSS**: OSS.
   * - **NAS**: NAS.
   * 
   * @example
   * OSS
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      operateCode: 'OperateCode',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      operateCode: 'number',
      resourceDirectoryAccountId: 'number',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

