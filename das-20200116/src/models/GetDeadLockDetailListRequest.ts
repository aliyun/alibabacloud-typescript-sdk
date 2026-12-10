// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDeadLockDetailListRequest extends $dara.Model {
  /**
   * @remarks
   * The names of the databases. Separate multiple database names with commas (,).
   * 
   * @example
   * testdb1,testdb2
   */
  dbNameList?: string;
  /**
   * @remarks
   * The end time of the query. The time is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1702360530292
   */
  endTime?: string;
  /**
   * @remarks
   * The database instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-2ze2016723b32****
   */
  instanceId?: string;
  /**
   * @remarks
   * The page number. Valid values: any integer greater than 0 and less than or equal to the maximum value of the Integer data type. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNo?: string;
  /**
   * @remarks
   * The maximum number of entries per page. Default value: 10.
   * 
   * @example
   * 5
   */
  pageSize?: string;
  /**
   * @remarks
   * The start time of the query. The time is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1701755730292
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      dbNameList: 'DbNameList',
      endTime: 'EndTime',
      instanceId: 'InstanceId',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbNameList: 'string',
      endTime: 'string',
      instanceId: 'string',
      pageNo: 'string',
      pageSize: 'string',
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

