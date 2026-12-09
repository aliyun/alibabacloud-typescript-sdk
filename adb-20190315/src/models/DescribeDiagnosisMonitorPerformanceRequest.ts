// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDiagnosisMonitorPerformanceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Data Warehouse Edition cluster.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/129857.html) operation to query the IDs of all Data Warehouse Edition clusters in the specified region.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp108q1py5r78****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The end time. The time is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1671687948000
   */
  endTime?: string;
  /**
   * @remarks
   * The language of the downloaded file title and specific error messages. Valid values:
   * - **zh**: Simplified Chinese (default).
   * - **en**: English.
   * - **ja**: Japanese.
   * - **zh-tw**: Traditional Chinese.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The query conditions for SQL statements. The value is a JSON string that contains fields such as Type, Value, Min, and Max. The Type field specifies the query dimension. Valid values: maxCost, status, and cost. The Value, Min, or Max field specifies the query range for the dimension. Valid values:
   * - `{"Type":"maxCost","Value":"100"}`: queries the details of the top 100 SQL statements that have the longest execution duration. The Value field can only be set to 100.
   * - `{"Type":"status","Value":"finished"}`: queries the details of completed SQL statements, **including successful and failed SQL statements**. You can also set Value to running or failed to query the details of running or failed SQL statements.
   * - `{"Type":"cost","Min":"10","Max":"200"}`: queries the details of SQL statements whose execution duration is between 10 milliseconds and 200 milliseconds. You can also customize the minimum and maximum execution duration. Unit: milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * {\"Type\":\"maxCost\",\"Value\":\"100\"}
   */
  queryCondition?: string;
  /**
   * @remarks
   * The region ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/143074.html) operation to query the IDs of regions where Data Warehouse Edition is supported.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The start time. The time is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1671684348000
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      endTime: 'EndTime',
      lang: 'Lang',
      queryCondition: 'QueryCondition',
      regionId: 'RegionId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      endTime: 'string',
      lang: 'string',
      queryCondition: 'string',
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

