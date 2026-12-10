// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetNisTrafficMetricsResponseBodyMetricStatics extends $dara.Model {
  /**
   * @remarks
   * The millisecond timestamp of the data.
   * 
   * @example
   * 1785219000000
   */
  timeStamp?: number;
  /**
   * @remarks
   * The metric value at the current time point. The specific meaning and unit are determined by the MetricName in the request.
   * 
   * @example
   * 102400.25
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      timeStamp: 'TimeStamp',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      timeStamp: 'number',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetNisTrafficMetricsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of results returned per paging or per query. In VPC scenarios, this indicates the paging size. In transit router and Internet Shared Bandwidth scenarios, this indicates the SQL query limit.
   * 
   * @example
   * 1440
   */
  maxResults?: number;
  /**
   * @remarks
   * The list of time series metric data points. Each element represents an aggregated time point and its corresponding metric value.
   */
  metricStatics?: GetNisTrafficMetricsResponseBodyMetricStatics[];
  /**
   * @remarks
   * The token for the next paging query. Paging is supported only in VPC scenarios. An empty value indicates that there is no next paging. This field is usually not returned in transit router and Internet Shared Bandwidth scenarios.
   * 
   * @example
   * qqt9NJ3/AWeMXCntK4Kyhrt0QclAmfbtYB4899hEUzVNEo/F148UPCh2itDku111
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 019FA764-BA47-56F8-88E1-7AB503A62112
   */
  requestId?: string;
  /**
   * @remarks
   * The number of data points in the query result.
   * 
   * @example
   * 1440
   */
  totalCount?: number;
  /**
   * @remarks
   * **Mapping between Unit and MetricName**
   * 
   * - Bandwidth  
   *   - Unit: Bits/Second  
   *   - Description: Bits per second.
   * 
   * - PacketsRate  
   *   - Unit: Packets/Second  
   *   - Description: Packets per second.
   * 
   * - RoundTripTime  
   *   - Unit: MicroSecond  
   *   - Description: TCP round-trip time.
   * 
   * - BandwidthUtilization  
   *   - Unit: Percent  
   *   - Description: Bandwidth utilization.
   * 
   * - PacketsLostNoRouteRate  
   *   - Unit: PacketsLostNoRouteRate  
   *   - Description: Rate of packets dropped due to no route.
   * 
   * - PacketsLostBlackholeRate  
   *   - Unit: PacketsLostBlackholeRate  
   *   - Description: Rate of packets dropped due to blackhole routing.
   * 
   * - PacketsLostTTLExpiredRate  
   *   - Unit: PacketsLostTTLExpiredRate  
   *   - Description: Rate of packets dropped due to TTL expiration.
   * 
   * @example
   * Bits/Second
   */
  unit?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      metricStatics: 'MetricStatics',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      unit: 'Unit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      metricStatics: { 'type': 'array', 'itemType': GetNisTrafficMetricsResponseBodyMetricStatics },
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
      unit: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.metricStatics)) {
      $dara.Model.validateArray(this.metricStatics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

