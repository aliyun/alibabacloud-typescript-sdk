// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeStorageBundleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The region where the gateway cluster is located.
   * 
   * @example
   * cn-shanghai
   */
  backendBucketRegionId?: string;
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
   * The UNIX timestamp when the gateway cluster was created. Unit: seconds.
   * 
   * @example
   * 1657706998
   */
  createdTime?: number;
  /**
   * @remarks
   * The description of the gateway cluster.
   * 
   * @example
   * Test cluster
   */
  description?: string;
  /**
   * @remarks
   * The message that is returned.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The name of the gateway cluster.
   * 
   * @example
   * sdfa***
   */
  name?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 736C7733-FCED-4AFB-8407-C325F210CE03
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the gateway cluster.
   * 
   * @example
   * sb-000dt67z4ijqfocpy***
   */
  storageBundleId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      backendBucketRegionId: 'BackendBucketRegionId',
      code: 'Code',
      createdTime: 'CreatedTime',
      description: 'Description',
      message: 'Message',
      name: 'Name',
      requestId: 'RequestId',
      storageBundleId: 'StorageBundleId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backendBucketRegionId: 'string',
      code: 'string',
      createdTime: 'number',
      description: 'string',
      message: 'string',
      name: 'string',
      requestId: 'string',
      storageBundleId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

