// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLogsRequest extends $dara.Model {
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
   * The start time of the query. This time refers to the log time specified when the log data is written.
   * 
   * The time range defined by the from and to request parameters follows the left-closed and right-open principle, which means the time range includes the start time but excludes the end time. If the values of from and to are the same, the time range is invalid, and the function directly returns an error.
   * The time is in the UNIX timestamp format, which indicates the number of seconds that have elapsed since 00:00:00 UTC on January 1, 1970.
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
   * The maximum number of logs to return. This parameter is valid only when the query parameter is a query statement. Minimum value: 0. Maximum value: 100. Default value: 100.
   * 
   * @example
   * 100
   */
  line?: number;
  /**
   * @remarks
   * The starting line of the query. This parameter is valid only when the query parameter is a query statement. Default value: 0.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * Specifies whether to enable Dedicated SQL. Default value: false.
   * 
   * @example
   * false
   */
  powerSql?: boolean;
  /**
   * @remarks
   * The query statement or analytic statement. For more information, see Query overview and Analysis overview.
   * 
   * Add `set session parallel_sql=true;` to the analytic statement in the query parameter to use Dedicated SQL. Example: `* | set session parallel_sql=true; select count(*) as pv`.
   * 
   * Note: When the query parameter contains an analytic statement (SQL statement), the line and offset parameters of this operation are invalid. Set them to 0 and use the LIMIT syntax in the SQL statement for pagination. For more information, see Pagination of query and analysis results.
   * 
   * @example
   * status: 401 | SELECT remote_addr,COUNT(*) as pv GROUP by remote_addr ORDER by pv desc limit 5
   */
  query?: string;
  /**
   * @remarks
   * Specifies whether to return logs in descending order of log UNIX timestamps. The precision is accurate to the minute.
   * 
   * true: Returns logs in descending order of log UNIX timestamps.
   * false (default): Returns logs in ascending order of log UNIX timestamps.
   * Note
   * When the query parameter is a query statement, the reverse parameter is valid and specifies the sorting of the returned logs.
   * When the query parameter is a query and analytic statement, the reverse parameter is invalid. The sorting is specified by the ORDER BY syntax in the SQL analytic statement. If ORDER BY is set to ASC (default), the sorting is ascending. If ORDER BY is set to DESC, the sorting is descending.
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
   * The end time of the query. This time refers to the log time specified when the log data is written.
   * 
   * The time range defined by the from and to request parameters follows the left-closed and right-open principle, which means the time range includes the start time but excludes the end time. If the values of from and to are the same, the time range is invalid, and the function directly returns an error.
   * The time is in the UNIX timestamp format, which indicates the number of seconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * This parameter is required.
   * 
   * @example
   * 1627268185
   */
  to?: number;
  /**
   * @remarks
   * The log topic.
   * 
   * @example
   * topic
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

