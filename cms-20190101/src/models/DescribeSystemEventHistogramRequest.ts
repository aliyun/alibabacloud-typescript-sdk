// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSystemEventHistogramRequest extends $dara.Model {
  /**
   * @remarks
   * The end time.
   * 
   * The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1552220485596
   */
  endTime?: string;
  /**
   * @remarks
   * The event type.
   * For valid values, see [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html).
   * 
   * @example
   * Exception
   */
  eventType?: string;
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
   * The event level. Valid values:
   * 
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
   * For valid values, see [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html).
   * 
   * @example
   * BucketIngressBandwidth
   */
  name?: string;
  /**
   * @remarks
   * The abbreviation of the cloud service name.
   * For valid values, see [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html).
   * 
   * @example
   * OSS
   */
  product?: string;
  regionId?: string;
  /**
   * @remarks
   * The keywords used to search for event content. Valid values:
   * 
   * - To search for events whose content includes both a and b, search for `a and b`.
   * 
   * - To search for events whose content includes either a or b, search for `a or b`.
   * 
   * @example
   * cms
   */
  searchKeywords?: string;
  /**
   * @remarks
   * The start time.
   * 
   * The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1552209685596
   */
  startTime?: string;
  /**
   * @remarks
   * The event status.
   * 
   * For valid values, see [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html).
   * 
   * @example
   * normal
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      eventType: 'EventType',
      groupId: 'GroupId',
      level: 'Level',
      name: 'Name',
      product: 'Product',
      regionId: 'RegionId',
      searchKeywords: 'SearchKeywords',
      startTime: 'StartTime',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      eventType: 'string',
      groupId: 'string',
      level: 'string',
      name: 'string',
      product: 'string',
      regionId: 'string',
      searchKeywords: 'string',
      startTime: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

