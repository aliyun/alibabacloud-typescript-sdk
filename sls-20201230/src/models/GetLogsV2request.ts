// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLogsV2Request extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to page forward or backward in a scan or phrase query.
   * 
   * @example
   * false
   */
  forward?: boolean;
  /**
   * @remarks
   * The start time of the query. This time refers to the log time specified when log data is written.
   * 
   * The time range specified by the from and to request parameters follows the left-closed and right-open principle. This means the time range includes the start time but excludes the end time. If the values of from and to are the same, the time range is invalid and the function directly returns an error.
   * The time is a UNIX timestamp representing the number of seconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * This parameter is required.
   * 
   * @example
   * 1627268185
   */
  from?: number;
  /**
   * @remarks
   * Specifies whether to enable highlighting.
   * 
   * @example
   * false
   */
  highlight?: boolean;
  /**
   * @remarks
   * Specifies whether to enable nanosecond-level ordering.
   * 
   * @example
   * true
   */
  isAccurate?: boolean;
  /**
   * @remarks
   * The maximum number of logs to return. This parameter is valid only when the query parameter is set to a query statement rather than an analytic statement. Valid values: 0 to 100. Default value: 100.
   * 
   * @example
   * 100
   */
  line?: number;
  /**
   * @remarks
   * The start line of the query. This parameter is valid only when the query parameter is set to a query statement rather than an analytic statement. The value starts from 0. Default value: 0.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * Specifies whether to enable Dedicated SQL. By default, Dedicated SQL is disabled.
   * 
   * @example
   * false
   */
  powerSql?: boolean;
  /**
   * @remarks
   * The query statement or analytic statement. For more information, see [Query overview](https://help.aliyun.com/document_detail/43772.html) and [Analysis overview](https://help.aliyun.com/document_detail/53608.html).
   * 
   * To use Dedicated SQL, add set session parallel_sql=true; to the analytic statement in the query parameter. Example: * | set session parallel_sql=true; select count(*) as pv.
   * 
   * Note: If the query parameter contains an analytic statement (SQL statement), the line and offset parameters of this API operation are invalid. We recommend that you set them to 0 and use the LIMIT syntax in the SQL statement to paginate results. For more information, see Paginate query and analysis results.
   * 
   * @example
   * status: 401 | SELECT remote_addr,COUNT(*) as pv GROUP by remote_addr ORDER by pv desc limit 5
   */
  query?: string;
  /**
   * @remarks
   * Specifies whether to return logs in descending order of log timestamps, accurate to the minute. This parameter is valid only when the query parameter is set to a query statement rather than an analytic statement.
   * 
   * - true: Returns logs in descending order of log timestamps.
   * - false: Returns logs in ascending order of log timestamps. This is the default value.
   * 
   * To sort logs in an analytic statement, use the ORDER BY syntax. If ORDER BY is set to ASC, logs are sorted in ascending order. This is the default value. If ORDER BY is set to DESC, logs are sorted in descending order.
   * 
   * @example
   * false
   */
  reverse?: boolean;
  /**
   * @remarks
   * The query parameters.
   * 
   * @example
   * mode=scan
   */
  session?: string;
  /**
   * @remarks
   * The end time of the query. This time refers to the log time specified when log data is written.
   * 
   * The time range specified by the from and to request parameters follows the left-closed and right-open principle. This means the time range includes the start time but excludes the end time. If the values of from and to are the same, the time range is invalid and the function directly returns an error.
   * The time is a UNIX timestamp representing the number of seconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * This parameter is required.
   * 
   * @example
   * 1627268185
   */
  to?: number;
  /**
   * @remarks
   * The log topic. Default value: empty.
   * 
   * @example
   * ""
   */
  topic?: string;
  static names(): { [key: string]: string } {
    return {
      forward: 'forward',
      from: 'from',
      highlight: 'highlight',
      isAccurate: 'isAccurate',
      line: 'line',
      offset: 'offset',
      powerSql: 'powerSql',
      query: 'query',
      reverse: 'reverse',
      session: 'session',
      to: 'to',
      topic: 'topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      forward: 'boolean',
      from: 'number',
      highlight: 'boolean',
      isAccurate: 'boolean',
      line: 'number',
      offset: 'number',
      powerSql: 'boolean',
      query: 'string',
      reverse: 'boolean',
      session: 'string',
      to: 'number',
      topic: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

