// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListBucketStatusResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The Data Security Center authorization status of the bucket. Valid values:
   * - 1: An identification task is created. The authorization is retained even if the task is paused.
   * - 0: No identification task is created.
   * 
   * @example
   * 1
   */
  authStatus?: number;
  /**
   * @remarks
   * The name of the OSS bucket.
   * 
   * @example
   * example-archive
   */
  bucketName?: string;
  /**
   * @remarks
   * The OSS region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The capacity of the synchronized bucket, in bytes. This parameter is empty if the capacity is not synchronized.
   * 
   * @example
   * 1048576
   */
  storageSize?: number;
  static names(): { [key: string]: string } {
    return {
      authStatus: 'AuthStatus',
      bucketName: 'BucketName',
      regionId: 'RegionId',
      storageSize: 'StorageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authStatus: 'number',
      bucketName: 'string',
      regionId: 'string',
      storageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpListBucketStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The list of buckets that meet the filtering conditions for region, name, and authorization status.
   */
  items?: SddpListBucketStatusResponseBodyItems[];
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The unique ID of the request. You can use the ID to query call records.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that meet the query conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      items: 'Items',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      items: { 'type': 'array', 'itemType': SddpListBucketStatusResponseBodyItems },
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

