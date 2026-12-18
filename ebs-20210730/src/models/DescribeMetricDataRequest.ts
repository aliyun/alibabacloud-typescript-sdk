// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeMetricDataRequest extends $dara.Model {
  /**
   * @remarks
   * The aggregation method for the time dimension. Valid values:
   * 
   * - SUM_OVER_TIME
   * - COUNT_OVER_TIME
   * - AVG_OVER_TIME
   * - MAX_OVER_TIME
   * - MIN_OVER_TIME
   * - SUM_OVER_TIME_LCRO: calculates the sum over a left-closed and right-open interval.
   * - AVG_OVER_TIME_LCRO: calculates the average over a left-closed and right-open interval.
   * - SUM_OVER_TIME_LORC: calculates the sum over a left-open and right-closed interval.
   * - AVG_OVER_TIME_LORC: calculates the average over a left-open and right-closed interval.
   * 
   * @example
   * AVG_OVER_TIME
   */
  aggreOps?: string;
  /**
   * @remarks
   * The aggregation method across time series. Valid values:
   * - NON: Does not perform aggregation.
   * - SUM: Calculates the sum.
   * - AVG: Calculates the average.
   * - COUNT: Calculates the count.
   * - MAX: Calculates the maximum value.
   * - MIN: Calculates the minimum value.
   * 
   * @example
   * NON
   */
  aggreOverLineOps?: string;
  /**
   * @remarks
   * The dimension map in JSON format, which specifies the dimensions to query. Valid keys:
   * - DiskId: the cloud disk ID, such as d-xxx.
   * - DeviceType: the cloud disk category. Valid values: system (system cloud disk) and data (data cloud disk).
   * - DeviceCategory: the cloud disk type, such as cloud_essd.
   * - EcsInstanceId: the ID of the ECS instance to which the cloud disk is attached, such as i-xxx.
   * - Azone: the zone, such as cn-hangzhou-a.
   * 
   * The returned results are the intersection of all dimension filter conditions.
   * 
   * @example
   * {"DiskId":["d-bp14xxxx","d-bp11xxxx"], "DeviceCategory": ["cloud_essd"]}
   */
  dimensions?: string;
  /**
   * @remarks
   * The end time to retrieve metric data. The end time cannot be later than the current time. Specify the time in the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time must be in UTC.
   * 
   * @example
   * 2023-11-21T02:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The list of fields used for grouping and aggregation.
   */
  groupByLabels?: string[];
  /**
   * @remarks
   * The metric name. Valid values:
   *    
   * - disk_bps_percent
   * - disk_burst_io_count
   * - disk_iops_percent
   * - disk_read_block_size
   * - disk_read_bps
   * - disk_read_iops
   * - disk_write_block_size
   * - disk_write_bps
   * - disk_write_iops
   * 
   * This parameter is required.
   * 
   * @example
   * disk_bps_percent
   */
  metricName?: string;
  /**
   * @remarks
   * The interval to retrieve metric data. Unit: seconds. Default value: 5. Valid values:
   * 
   * - 5: 5-second precision. The maximum query time range is 12 hours.
   * - 10: 10-second precision. The maximum query time range is 24 hours.
   * - 60: 60-second precision. The maximum query time range is 7 days.
   * - 300: 300-second precision. The maximum query time range is 30 days.
   * - 600: 600-second precision. The maximum query time range is 30 days.
   * - 3600: 3600-second precision. The maximum query time range is 30 days.
   * 
   * @example
   * 60
   */
  period?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The start time to retrieve metric data. The earliest start time can be 30 days before the current time. If both the StartTime and EndTime parameters are left empty, the monitoring metrics of the most recent period are queried by default. Specify the time in the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time must be in UTC.
   * 
   * @example
   * 2023-11-21T01:50:00Z
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      aggreOps: 'AggreOps',
      aggreOverLineOps: 'AggreOverLineOps',
      dimensions: 'Dimensions',
      endTime: 'EndTime',
      groupByLabels: 'GroupByLabels',
      metricName: 'MetricName',
      period: 'Period',
      regionId: 'RegionId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggreOps: 'string',
      aggreOverLineOps: 'string',
      dimensions: 'string',
      endTime: 'string',
      groupByLabels: { 'type': 'array', 'itemType': 'string' },
      metricName: 'string',
      period: 'number',
      regionId: 'string',
      startTime: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.groupByLabels)) {
      $dara.Model.validateArray(this.groupByLabels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

