// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAlertsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters alerts by category. Pass the category identifier numbers, separated by commas. Valid values:
   * - 0: Scheduling error (SchedulingError).
   * - 1: Playback alert (PlayBackWarning).
   * - 2: Information (Info).
   * 
   * @example
   * 1
   */
  category?: string;
  /**
   * @remarks
   * The end time.
   * 
   * @example
   * 2024-11-22T16:10:45Z
   */
  gmtEnd?: string;
  /**
   * @remarks
   * The start time.
   * 
   * @example
   * 2024-11-21T16:10:45Z
   */
  gmtStart?: string;
  /**
   * @remarks
   * The current page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ARN of the resource to which the alert belongs. The server performs an exact match query based on the entire string. A source resource ARN is in the format of acs:ims:mediaWeaver:<regionId>:<userId>:vodSource/<sourceLocationName>/<sourceName> (use liveSource for live sources). A program resource ARN is in the format of acs:ims:mediaWeaver:<regionId>:<userId>:program/<channelName>/<programName>. Image quality consistency alerts between a source and a program are recorded under the program resource. To query alerts by channel, use ListChannelAlerts.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ims:mediaWeaver:<regionId>:<userId>:program/<channelName>/<programName>
   */
  resourceArn?: string;
  /**
   * @remarks
   * The sorting parameter. By default, alerts are sorted in descending order of creation time.
   * 
   * @example
   * asc
   */
  sortBy?: string;
  /**
   * @remarks
   * Sorts the results by modification time.
   * 
   * @example
   * asc
   */
  sortByModifiedTime?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      gmtEnd: 'GmtEnd',
      gmtStart: 'GmtStart',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      resourceArn: 'ResourceArn',
      sortBy: 'SortBy',
      sortByModifiedTime: 'SortByModifiedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      gmtEnd: 'string',
      gmtStart: 'string',
      pageNo: 'number',
      pageSize: 'number',
      resourceArn: 'string',
      sortBy: 'string',
      sortByModifiedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

