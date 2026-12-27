// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeOpenSearchTopologyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Search instance.
   * 
   * This parameter is required.
   * 
   * @example
   * pxs-bjr1a2b3c4d5e6
   */
  DBInstanceName?: string;
  /**
   * @remarks
   * The end time for the historical topology query. Specify this parameter together with StartTime, and ensure it is later than StartTime. Use UTC time in the yyyy-MM-ddTHH:mm:ssZ format. Seconds can be omitted.
   * 
   * @example
   * 2026-10-26T02:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The region ID of the Search instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The start time for the historical topology query. Specify this parameter together with EndTime, and ensure it is earlier than EndTime. Use UTC time in the yyyy-MM-ddTHH:mm:ssZ format. Seconds can be omitted.
   * 
   * @example
   * 2026-10-26T01:00:00Z
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      DBInstanceName: 'DBInstanceName',
      endTime: 'EndTime',
      regionId: 'RegionId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceName: 'string',
      endTime: 'string',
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

