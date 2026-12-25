// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOssBucketScanStatisticRequest extends $dara.Model {
  /**
   * @remarks
   * The list of bucket names.
   */
  bucketNameList?: string[];
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The data source. Valid values:
   * - **API**: API detection.
   * - **OSS**: OSS detection.
   * 
   * @example
   * API
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      bucketNameList: 'BucketNameList',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketNameList: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
      source: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.bucketNameList)) {
      $dara.Model.validateArray(this.bucketNameList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

