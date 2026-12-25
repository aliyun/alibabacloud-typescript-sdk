// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPoolsResponseBodyPools extends $dara.Model {
  /**
   * @remarks
   * The access endpoint, which is the user-side endpoint domain name. This parameter is returned only when the access link is active.
   * 
   * @example
   * ep-xxxxx.epsrv-xxxxx.cn-hangzhou.privatelink.aliyuncs.com
   */
  accessEndpoint?: string;
  /**
   * @remarks
   * The creation time in ISO 8601 format.
   * 
   * @example
   * 2026-06-18T10:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The pool description.
   * 
   * @example
   * production g3 pool
   */
  description?: string;
  /**
   * @remarks
   * The pool name.
   * 
   * @example
   * production-pool
   */
  name?: string;
  /**
   * @remarks
   * Pool ID
   * 
   * @example
   * g3p-xxxxx
   */
  poolId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The pool status. Valid values: Creating, Created, Stopping, Stopped, Resuming, and Deleting.
   * 
   * @example
   * Created
   */
  status?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-a
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      accessEndpoint: 'AccessEndpoint',
      createTime: 'CreateTime',
      description: 'Description',
      name: 'Name',
      poolId: 'PoolId',
      regionId: 'RegionId',
      status: 'Status',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessEndpoint: 'string',
      createTime: 'string',
      description: 'string',
      name: 'string',
      poolId: 'string',
      regionId: 'string',
      status: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPoolsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries returned for a single pagination request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The cursor for the next page. This parameter is empty when no more data is available. This parameter is returned for cursor-based and default pagination, but is not returned when PageNumber and PageSize are explicitly specified.
   * 
   * @example
   * caeba0bbb2be03f84eb48b699f0a4883
   */
  nextToken?: string;
  /**
   * @remarks
   * The current page number. This parameter is valid only when page number-based pagination is used.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. This parameter is valid only when page number-based pagination is used.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of pages. This parameter is returned only when page number-based pagination is used.
   * 
   * @example
   * 1
   */
  pageTotal?: number;
  /**
   * @remarks
   * The list of pools.
   */
  pools?: ListPoolsResponseBodyPools[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * request-id-xxx
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of pools. This parameter is returned only when page number-based pagination is used or no pagination parameters are specified. The value is -1 when cursor-based pagination is used.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      pageTotal: 'PageTotal',
      pools: 'Pools',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      pageTotal: 'number',
      pools: { 'type': 'array', 'itemType': ListPoolsResponseBodyPools },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.pools)) {
      $dara.Model.validateArray(this.pools);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

