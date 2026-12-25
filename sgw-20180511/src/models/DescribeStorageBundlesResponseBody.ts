// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeStorageBundlesResponseBodyStorageBundlesStorageBundle extends $dara.Model {
  backendBucketRegionId?: string;
  createdTime?: number;
  description?: string;
  name?: string;
  storageBundleId?: string;
  static names(): { [key: string]: string } {
    return {
      backendBucketRegionId: 'BackendBucketRegionId',
      createdTime: 'CreatedTime',
      description: 'Description',
      name: 'Name',
      storageBundleId: 'StorageBundleId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backendBucketRegionId: 'string',
      createdTime: 'number',
      description: 'string',
      name: 'string',
      storageBundleId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeStorageBundlesResponseBodyStorageBundles extends $dara.Model {
  storageBundle?: DescribeStorageBundlesResponseBodyStorageBundlesStorageBundle[];
  static names(): { [key: string]: string } {
    return {
      storageBundle: 'StorageBundle',
    };
  }

  static types(): { [key: string]: any } {
    return {
      storageBundle: { 'type': 'array', 'itemType': DescribeStorageBundlesResponseBodyStorageBundlesStorageBundle },
    };
  }

  validate() {
    if(Array.isArray(this.storageBundle)) {
      $dara.Model.validateArray(this.storageBundle);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeStorageBundlesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The description of the request result.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The page number of the gateway cluster list.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1EB4639B-0812-4F2D-AB78-194E67645E357
   */
  requestId?: string;
  storageBundles?: DescribeStorageBundlesResponseBodyStorageBundles;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of gateway clusters.
   * 
   * @example
   * 20
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      storageBundles: 'StorageBundles',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      storageBundles: DescribeStorageBundlesResponseBodyStorageBundles,
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.storageBundles && typeof (this.storageBundles as any).validate === 'function') {
      (this.storageBundles as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

