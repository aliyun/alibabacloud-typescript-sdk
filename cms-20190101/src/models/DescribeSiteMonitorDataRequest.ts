// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSiteMonitorDataRequest extends $dara.Model {
  /**
   * @remarks
   * The end time. Supported formats:
   * 
   * - UNIX timestamp: the number of milliseconds that have elapsed since January 1, 1970.
   * 
   * - Format: YYYY-MM-DDThh:mm:ssZ.
   * 
   * @example
   * 1551581437000
   */
  endTime?: string;
  /**
   * @remarks
   * The number of data points to return.
   * 
   * @example
   * 1000
   */
  length?: number;
  /**
   * @remarks
   * The name of the metric. Valid values:
   * - Availability: availability
   * - ResponseTime: response time
   * 
   * This parameter is required.
   * 
   * @example
   * Availability
   */
  metricName?: string;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * 49f7b317-7645-4cc9-94fd-ea42e5220930ea42e5220930ea42e522****
   */
  nextToken?: string;
  /**
   * @remarks
   * The statistical period. Unit: seconds. The value must be 60 or an integer multiple of 60.
   * > By default, data is returned based on the minimum period of the probing frequency.
   * 
   * @example
   * 60
   */
  period?: string;
  regionId?: string;
  /**
   * @remarks
   * The start time. Supported formats:
   * 
   * - UNIX timestamp: the number of milliseconds that have elapsed since January 1, 1970.
   * 
   * - Format: YYYY-MM-DDThh:mm:ssZ.
   * 
   * @example
   * 1551579637000
   */
  startTime?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 49f7b317-7645-4cc9-94fd-ea42e522****
   */
  taskId?: string;
  /**
   * @remarks
   * The type of monitoring data. Valid values:
   * - metric: time series metric monitoring
   * - event: event monitoring
   * 
   * @example
   * metric
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      length: 'Length',
      metricName: 'MetricName',
      nextToken: 'NextToken',
      period: 'Period',
      regionId: 'RegionId',
      startTime: 'StartTime',
      taskId: 'TaskId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      length: 'number',
      metricName: 'string',
      nextToken: 'string',
      period: 'string',
      regionId: 'string',
      startTime: 'string',
      taskId: 'string',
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

