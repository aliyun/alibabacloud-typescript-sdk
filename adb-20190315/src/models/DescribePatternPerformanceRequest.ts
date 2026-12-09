// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePatternPerformanceRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/129857.html) operation to query the details of all AnalyticDB for MySQL clusters in a specified region, including the cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * am-****************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The end time of the query. Format: <i>yyyy-MM-ddTHH:mm:ssZ</i> (UTC time).
   * > The end time of the query must be later than the start time.
   * 
   * This parameter is required.
   * 
   * @example
   * 2021-11-18T18:05:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The ID of the SQL pattern.
   * > You can call the [DescribeSQLPatterns](https://help.aliyun.com/document_detail/321868.html) operation to query the list of all SQL patterns in a specified AnalyticDB for MySQL cluster within a specified time period, including the SQL pattern ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 3847585356974******
   */
  patternId?: string;
  /**
   * @remarks
   * The region ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/143074.html) operation to query the regions and zones supported by AnalyticDB for MySQL, including the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The start time of the query. Format: <i>yyyy-MM-ddTHH:mm:ssZ</i> (UTC time).
   * 
   * > - You can only query data from the last 14 days. For example, if the current date is November 22 in UTC+8, the earliest data you can query is from November 9 in UTC+8 (UTC time: 2021-11-08T16:00:00Z). If the query time is earlier than November 9 (UTC time: 2021-11-08T16:00:00Z), an empty result is returned.
   * > - The interval between the start time and the end time of the query cannot exceed 24 hours.
   * 
   * This parameter is required.
   * 
   * @example
   * 2021-11-18T00:00:00Z
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      endTime: 'EndTime',
      patternId: 'PatternId',
      regionId: 'RegionId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      endTime: 'string',
      patternId: 'string',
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

