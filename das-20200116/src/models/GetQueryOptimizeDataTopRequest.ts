// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetQueryOptimizeDataTopRequest extends $dara.Model {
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
   * The instance IDs. Separate multiple instance IDs with commas (,).
   * 
   * @example
   * rm-2ze8g2am97624****
   */
  instanceIds?: string;
  /**
   * @remarks
   * The region where the instance resides. Valid values:
   * 
   * - **cn-china**: the Chinese mainland.
   * - **cn-hongkong**: Hong Kong (China).
   * - **ap-southeast-1**: Singapore.
   * 
   * This parameter takes effect only when the **InstanceIds** request parameter is left empty. If the **InstanceIds** request parameter is left empty, data is retrieved based on the region specified by the **Region** parameter. By default, the system sets the region to **cn-china**. If the **InstanceIds** request parameter is not empty, data is retrieved based on the region of the first instance specified by **InstanceIds**, regardless of whether the **Region** parameter is specified.
   * 
   * > For instances created in regions in the Chinese mainland, set this parameter to **cn-china**.
   * 
   * @example
   * cn-china
   */
  region?: string;
  /**
   * @remarks
   * The reserved parameter.
   * 
   * @example
   * None
   */
  tagNames?: string;
  /**
   * @remarks
   * The date when the data is queried. Specify the time in the UNIX timestamp format. Unit: milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1642953600000
   */
  time?: string;
  /**
   * @remarks
   * The type of the list to query. Valid values:
   * 
   * - **RED**: Best-performing Instances.
   * - **BLACK**: Worst-performing Instances.
   * 
   * This parameter is required.
   * 
   * @example
   * RED
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      engine: 'Engine',
      instanceIds: 'InstanceIds',
      region: 'Region',
      tagNames: 'TagNames',
      time: 'Time',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      engine: 'string',
      instanceIds: 'string',
      region: 'string',
      tagNames: 'string',
      time: 'string',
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

