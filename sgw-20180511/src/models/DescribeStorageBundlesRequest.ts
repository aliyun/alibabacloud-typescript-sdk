// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeStorageBundlesRequest extends $dara.Model {
  /**
   * @remarks
   * The region where the gateway cluster resides. You can call the DescribeRegions operation to obtain a valid region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  backendBucketRegionId?: string;
  /**
   * @remarks
   * The page number of the gateway cluster list.
   * 
   * Start value: 1.
   * 
   * Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page for a paged query.
   * 
   * Maximum value: 50.
   * 
   * Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      backendBucketRegionId: 'BackendBucketRegionId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backendBucketRegionId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      securityToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

