// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeMetricLastRequest extends $dara.Model {
  /**
   * @remarks
   * The monitoring dimensions of the specified resources.
   * 
   * Format: a set of `key:value` pairs, such as `{"userId":"120886317861****"}` and `{"instanceId":"i-2ze2d6j5uhg20x47****"}`.
   * 
   * > A single request supports batch queries for up to 50 instances.
   * 
   * @example
   * [{"instanceId":"i-2ze2d6j5uhg20x47****"}]
   */
  dimensions?: string;
  /**
   * @remarks
   * The end time of the query for the metric.
   * 
   * The system automatically limits the start time of the query (the query window size) based on the data precision:
   * 1. Second-level data: The maximum query span is 20 minutes (start time = Max(startTime, EndTime - 20min)).
   * 2. Minute-level data: The maximum query span is 2 hours (start time = Max(startTime, EndTime - 2h)).
   * 3. Hour-level data: The maximum query span is 2 days (start time = Max(startTime, EndTime - 2d)).
   * 
   * > If the specified startTime is earlier than the limited time, the system automatically uses the limited time as the actual start time of the query.
   * 
   * @example
   * 2019-01-31 10:10:00
   */
  endTime?: string;
  /**
   * @remarks
   * The expression used for real-time computation on existing query results.
   * 
   * @example
   * {"groupby":["userId","instanceId"]}
   */
  express?: string;
  /**
   * @remarks
   * The number of entries to return on each page for a paged query. This parameter is used for paging.
   * 
   * Default value: 1000, which means 1,000 entries of monitoring data per page.
   * 
   * > The maximum value of Length for a single request is 1440.
   * 
   * @example
   * 1000
   */
  length?: string;
  /**
   * @remarks
   * The name of the metric for the cloud service.
   * 
   * For more information about metric names, see [Cloud service monitoring metrics](https://help.aliyun.com/document_detail/163515.html).
   * 
   * This parameter is required.
   * 
   * @example
   * CPUUtilization
   */
  metricName?: string;
  /**
   * @remarks
   * The data namespace of the cloud service.
   * 
   * For more information about the data namespaces of cloud services, see [Cloud service monitoring metrics](https://help.aliyun.com/document_detail/163515.html).
   * 
   * This parameter is required.
   * 
   * @example
   * acs_ecs_dashboard
   */
  namespace?: string;
  /**
   * @remarks
   * The pagination token.
   * 
   * - If the number of returned results that match the query conditions exceeds the page size, this pagination token is returned.
   * - To obtain the next page of data, use the returned token as a request parameter. Repeat this process until no token is returned, which indicates that all data has been retrieved.
   * 
   * @example
   * 15761432850009dd70bb64cff1f0fff6c0b08ffff073be5fb1e785e2b020f7fed9b5e137bd810a6d6cff5ae****
   */
  nextToken?: string;
  /**
   * @remarks
   * The statistical period of the monitoring data.
   * 
   * Valid values: 15, 60, 900, and 3600.
   * 
   * Unit: seconds.
   * 
   * > - If you do not specify the statistical period, the monitoring data is queried based on the reporting period applied for when the metric was registered.
   *     - The statistical period varies with the metric (`MetricName`) of each cloud service. For more information, see the `Min Periods` column on the **Metric list** page of the target cloud service in [Cloud service monitoring metrics](https://help.aliyun.com/document_detail/163515.html).
   * 
   * @example
   * 60
   */
  period?: string;
  regionId?: string;
  /**
   * @remarks
   * The start time.
   * 
   * Two formats are supported: 1. UNIX timestamp string in milliseconds, which is the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970; 2. ISO 8601 standard time string in the YYYY-MM-DDThh:mm:ssZ format, in UTC.
   * 
   * > The query range uses a left-open and right-closed interval. StartTime cannot be equal to or greater than EndTime, and the interval between them must be less than or equal to 31 days.
   * 
   * @example
   * 2019-01-31 10:00:00
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      dimensions: 'Dimensions',
      endTime: 'EndTime',
      express: 'Express',
      length: 'Length',
      metricName: 'MetricName',
      namespace: 'Namespace',
      nextToken: 'NextToken',
      period: 'Period',
      regionId: 'RegionId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dimensions: 'string',
      endTime: 'string',
      express: 'string',
      length: 'string',
      metricName: 'string',
      namespace: 'string',
      nextToken: 'string',
      period: 'string',
      regionId: 'string',
      startTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

