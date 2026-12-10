// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCustomEventCountRequest extends $dara.Model {
  /**
   * @remarks
   * The end time.
   * 
   * The value is a UNIX timestamp, which is the number of milliseconds that have elapsed since January 1, 1970.
   * 
   * @example
   * 1552220485596
   */
  endTime?: string;
  /**
   * @remarks
   * The ID of the event.
   * 
   * @example
   * 123
   */
  eventId?: string;
  /**
   * @remarks
   * The ID of the application group.
   * 
   * @example
   * 12345
   */
  groupId?: string;
  /**
   * @remarks
   * The name of the event.
   * 
   * @example
   * BABEL_BUY
   */
  name?: string;
  regionId?: string;
  /**
   * @remarks
   * The keywords used to search the event content.
   * 
   * - If the event content includes both A and B, you can search for A and B.
   * - If the event content includes either A or B, you can search for A or B.
   * 
   * @example
   * cms
   */
  searchKeywords?: string;
  /**
   * @remarks
   * The start time.
   * 
   * The value is a UNIX timestamp, which is the number of milliseconds that have elapsed since January 1, 1970.
   * 
   * @example
   * 1552209685596
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      eventId: 'EventId',
      groupId: 'GroupId',
      name: 'Name',
      regionId: 'RegionId',
      searchKeywords: 'SearchKeywords',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      eventId: 'string',
      groupId: 'string',
      name: 'string',
      regionId: 'string',
      searchKeywords: 'string',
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

