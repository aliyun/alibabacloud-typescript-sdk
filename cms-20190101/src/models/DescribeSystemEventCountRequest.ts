// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSystemEventCountRequest extends $dara.Model {
  /**
   * @remarks
   * The end timestamp of the events to query. Unit: milliseconds.
   * 
   * @example
   * 1635993921000
   */
  endTime?: string;
  /**
   * @remarks
   * The event type.
   * 
   * You can call the [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html) operation and obtain the value of the EventType response parameter to get the event types of all Alibaba Cloud services under the current Alibaba Cloud account. For more information, see [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html).
   * 
   * @example
   * StatusNotification
   */
  eventType?: string;
  /**
   * @remarks
   * The ID of the application group.
   * 
   * @example
   * 17285****
   */
  groupId?: string;
  /**
   * @remarks
   * The event level. Valid values:
   * 
   * - Critical: critical
   * 
   * - Warn: warning
   * 
   * - Info: info
   * 
   * You can call the [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html) operation and obtain the value of the Level response parameter to get the event levels of all Alibaba Cloud services under the current Alibaba Cloud account. For more information, see [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html).
   * 
   * @example
   * Info
   */
  level?: string;
  /**
   * @remarks
   * The event name.
   * 
   * You can call the [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html) operation and obtain the value of the Name response parameter to get the event names of all Alibaba Cloud services under the current Alibaba Cloud account. For more information, see [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html).
   * 
   * @example
   * Instance:StateChange
   */
  name?: string;
  /**
   * @remarks
   * Service name of the Alibaba Cloud service.
   * 
   * You can call the [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html) operation and obtain the value of the Product response parameter to get service names of all Alibaba Cloud services that have events under the current Alibaba Cloud account. For more information, see [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html).
   * 
   * @example
   * ECS
   */
  product?: string;
  regionId?: string;
  /**
   * @remarks
   * The keywords used to search for event content. Valid values:
   * 
   * - If you want to search for events whose content includes both a and b, you can search for `a and b`.
   * 
   * - If you want to search for events whose content includes either a or b, you can search for `a or b`.
   * 
   * @example
   * ECS
   */
  searchKeywords?: string;
  /**
   * @remarks
   * The start timestamp of the events to query. Unit: milliseconds.
   * 
   * @example
   * 1635993541000
   */
  startTime?: string;
  /**
   * @remarks
   * The event status.
   * 
   * You can call the [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html) operation and obtain the value of the Status response parameter to get the event statuses of all Alibaba Cloud services under the current Alibaba Cloud account. For more information, see [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html).
   * 
   * @example
   * Normal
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

