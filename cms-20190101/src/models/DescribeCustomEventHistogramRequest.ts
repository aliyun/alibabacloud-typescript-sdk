// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCustomEventHistogramRequest extends $dara.Model {
  /**
   * @remarks
   * The end time.
   * 
   * The time is a UNIX timestamp that represents the number of milliseconds that have elapsed since January 1, 1970.
   * 
   * @example
   * 1552220485596
   */
  endTime?: string;
  /**
   * @remarks
   * The event ID.
   * 
   * @example
   * 123
   */
  eventId?: string;
  /**
   * @remarks
   * The application group ID.
   * 
   * @example
   * 12345
   */
  groupId?: string;
  /**
   * @remarks
   * The event level. Valid values:
   * - CRITICAL: Critical.
   * - WARN: Warning.
   * - INFO: Information.
   * 
   * @example
   * CRITICAL
   */
  level?: string;
  /**
   * @remarks
   * The event name.
   * 
   * @example
   * BucketIngressBandwidth
   */
  name?: string;
  regionId?: string;
  /**
   * @remarks
   * The keywords used to search the event content.
   * 
   * - If the event content you want to search contains A and B, you can search for A and B.
   * - If the event content you want to search contains A or B, you can search for A or B.
   * 
   * @example
   * cms
   */
  searchKeywords?: string;
  /**
   * @remarks
   * The start time.
   * 
   * The time is a UNIX timestamp that represents the number of milliseconds that have elapsed since January 1, 1970.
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
      level: 'Level',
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
      level: 'string',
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

