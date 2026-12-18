// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDBProxyPerformanceRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-****************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The ID of the PolarProxy endpoint. You can query cluster endpoints and custom endpoints, but not primary endpoints. If you do not specify this parameter, the cluster endpoint is queried by default.
   * 
   * @example
   * pe-****************
   */
  DBEndpointId?: string;
  /**
   * @remarks
   * The ID of the database node. This parameter is used to query the metrics of PolarProxy on different database nodes. Supported metrics include PolarProxy_DBConns, PolarProxy_DBQps, and PolarProxy_DBActionOps.
   * 
   * @example
   * pi-****************
   */
  DBNodeId?: string;
  /**
   * @remarks
   * The end time of the query. Specify the time in the `yyyy-MM-ddTHH:mmZ` format. The time must be in UTC.
   * 
   * This parameter is required.
   * 
   * @example
   * 2020-09-24T02:08Z
   */
  endTime?: string;
  /**
   * @remarks
   * The data granularity. Valid values:
   * 
   * - 5
   * - 30
   * - 60
   * - 600
   * - 1800
   * - 3600
   * - 86400
   * 
   * @example
   * 60
   */
  interval?: string;
  /**
   * @remarks
   * The performance metrics to query. Separate multiple values with commas (,). For more information about the parameters, see [Performance metrics](https://help.aliyun.com/document_detail/141787.html).
   * 
   * This parameter is required.
   * 
   * @example
   * PolarProxy_CpuUsage
   */
  key?: string;
  /**
   * @remarks
   * The start time of the query. Specify the time in the `yyyy-MM-ddTHH:mmZ` format. The time must be in UTC.
   * 
   * This parameter is required.
   * 
   * @example
   * 2020-09-23T01:01Z
   */
  startTime?: string;
  /**
   * @remarks
   * The special metric. Currently, only tair (PolarTair architecture) is supported.
   * 
   * @example
   * tair
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      DBEndpointId: 'DBEndpointId',
      DBNodeId: 'DBNodeId',
      endTime: 'EndTime',
      interval: 'Interval',
      key: 'Key',
      startTime: 'StartTime',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      DBEndpointId: 'string',
      DBNodeId: 'string',
      endTime: 'string',
      interval: 'string',
      key: 'string',
      startTime: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

