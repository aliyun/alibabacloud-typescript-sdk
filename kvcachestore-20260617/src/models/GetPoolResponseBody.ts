// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPoolResponseBodyPool extends $dara.Model {
  /**
   * @remarks
   * The access endpoint, which is the user-side endpoint domain name. This parameter is returned only when the access link is Active.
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
   * The list of account UIDs in the endpoint service whitelist.
   */
  endpointServiceWhitelist?: string[];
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
   * kvcs-pool-xxx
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
      endpointServiceWhitelist: 'EndpointServiceWhitelist',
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
      endpointServiceWhitelist: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
      poolId: 'string',
      regionId: 'string',
      status: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.endpointServiceWhitelist)) {
      $dara.Model.validateArray(this.endpointServiceWhitelist);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetPoolResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pool details.
   */
  pool?: GetPoolResponseBodyPool;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * request-id-xxx
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pool: 'Pool',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pool: GetPoolResponseBodyPool,
      requestId: 'string',
    };
  }

  validate() {
    if(this.pool && typeof (this.pool as any).validate === 'function') {
      (this.pool as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

