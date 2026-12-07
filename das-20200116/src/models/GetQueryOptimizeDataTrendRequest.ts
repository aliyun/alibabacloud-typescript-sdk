// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetQueryOptimizeDataTrendRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the query. Specify the time in the UNIX timestamp format. Unit: milliseconds.
   * 
   * > The end time must be later than the start time. The latest queryable data is up to 00:00:00 on the current day.
   * 
   * This parameter is required.
   * 
   * @example
   * 1643040000000
   */
  end?: string;
  /**
   * @remarks
   * The database engine. Valid values:
   * 
   * - **MySQL**
   * - **PolarDBMySQL**
   * - **PostgreSQL**
   * 
   * This parameter is required.
   * 
   * @example
   * MySQL
   */
  engine?: string;
  /**
   * @remarks
   * The IDs of the instances. Separate multiple instance IDs with commas (,).
   * 
   * @example
   * rm-2ze8g2am97624****
   */
  instanceIds?: string;
  /**
   * @remarks
   * The region where the instances reside. Valid values:
   * 
   * - **cn-china**: the Chinese mainland.
   * - **cn-hongkong**: Hong Kong (China).
   * - **ap-southeast-1**: Singapore.
   * 
   * This parameter takes effect only when the **InstanceIds** request parameter is left empty. If the **InstanceIds** request parameter is left empty, data is retrieved based on the region specified by the **Region** parameter, and the default region is **cn-china**. If the **InstanceIds** request parameter is not empty, data is retrieved based on the region of the first instance specified in **InstanceIds**, regardless of whether the **Region** parameter is specified.
   * 
   * > For instances created in regions in the Chinese mainland, set this parameter to **cn-china**.
   * 
   * @example
   * cn-china
   */
  region?: string;
  /**
   * @remarks
   * The start time of the query. Specify the time in the UNIX timestamp format. Unit: milliseconds.
   * 
   * > The start time cannot be more than two months earlier than the current time.
   * 
   * This parameter is required.
   * 
   * @example
   * 1642435200000
   */
  start?: string;
  /**
   * @remarks
   * The reserved parameter.
   * 
   * @example
   * None
   */
  tagNames?: string;
  static names(): { [key: string]: string } {
    return {
      end: 'End',
      engine: 'Engine',
      instanceIds: 'InstanceIds',
      region: 'Region',
      start: 'Start',
      tagNames: 'TagNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      end: 'string',
      engine: 'string',
      instanceIds: 'string',
      region: 'string',
      start: 'string',
      tagNames: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

