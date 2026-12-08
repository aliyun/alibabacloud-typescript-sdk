// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeClientEventsResponseBodyEventsTerminalInfo extends $dara.Model {
  /**
   * @remarks
   * The terminal device type.
   * 
   * @example
   * wuying_mac_x86_64
   */
  model?: string;
  /**
   * @remarks
   * The terminal type.
   * 
   * @example
   * Mac
   */
  productName?: string;
  /**
   * @remarks
   * The terminal serial number.
   * 
   * @example
   * 96c530bc-6095-4014-8bbc-d461b8ac****
   */
  serialNumber?: string;
  static names(): { [key: string]: string } {
    return {
      model: 'Model',
      productName: 'ProductName',
      serialNumber: 'SerialNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      model: 'string',
      productName: 'string',
      serialNumber: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClientEventsResponseBodyEvents extends $dara.Model {
  /**
   * @remarks
   * The information about the Alibaba Cloud account associated with the event.
   * 
   * @example
   * 112259558861****
   */
  aliUid?: string;
  /**
   * @remarks
   * The number of received bytes. Unit: bytes.
   * 
   * @example
   * 8665
   */
  bytesReceived?: string;
  /**
   * @remarks
   * The number of sent bytes. Unit: bytes.
   * 
   * @example
   * 2345
   */
  bytesSend?: string;
  /**
   * @remarks
   * The Chinese name of the city to which the client IP address belongs.
   * 
   * @example
   * 北京市
   */
  city?: string;
  /**
   * @remarks
   * The English name of the city to which the client IP address belongs.
   * 
   * @example
   * Beijing
   */
  cityEn?: string;
  /**
   * @remarks
   * The client IP address.
   * 
   * @example
   * 100.68.*.*
   */
  clientIp?: string;
  /**
   * @remarks
   * The client operating system.
   * 
   * @example
   * Darwin 17.7.0 x64
   */
  clientOS?: string;
  /**
   * @remarks
   * The client version.
   * 
   * @example
   * 1.0.4 202012021700
   */
  clientVersion?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * User logon event
   */
  description?: string;
  /**
   * @remarks
   * The ID of the cloud desktop group.
   * 
   * @example
   * dg-kadkdfaf****
   */
  desktopGroupId?: string;
  /**
   * @remarks
   * The name of the cloud desktop group.
   * 
   * @example
   * testName
   */
  desktopGroupName?: string;
  /**
   * @remarks
   * The ID of the cloud desktop.
   * 
   * @example
   * ecd-8fupvkhg0aayu****
   */
  desktopId?: string;
  /**
   * @remarks
   * The IP address of the cloud desktop.
   * 
   * @example
   * 10.10.XX.XX
   */
  desktopIp?: string;
  /**
   * @remarks
   * The name of the cloud desktop.
   * 
   * @example
   * Finance Department Cloud Desktop
   */
  desktopName?: string;
  /**
   * @remarks
   * The ID of the directory to which the cloud desktop belongs.
   * 
   * @example
   * cn-hangzhou+dir-bh77qa8nmjot4****
   */
  directoryId?: string;
  /**
   * @remarks
   * The directory type.
   * 
   * @example
   * RAM
   */
  directoryType?: string;
  /**
   * @remarks
   * The logon user information, which is the Resource Access Management (RAM) user ID or the Active Directory (AD) username.
   * 
   * @example
   * 28961708130834****
   */
  endUserId?: string;
  /**
   * @remarks
   * The event ID.
   * 
   * @example
   * 5651188b-3070-d1cc-5311-75753d59****
   */
  eventId?: string;
  /**
   * @remarks
   * The time when the event occurred. The time is displayed in UTC and follows the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format.
   * 
   * @example
   * 2020-11-30T06:32:31Z
   */
  eventTime?: string;
  /**
   * @remarks
   * The event type.
   * 
   * @example
   * DESKTOP_DISCONNECT
   */
  eventType?: string;
  /**
   * @remarks
   * The ID of the office network to which the cloud desktop belongs.
   * 
   * @example
   * cn-hangzhou+dir-bh77qa8nmjot4****
   */
  officeSiteId?: string;
  /**
   * @remarks
   * The name of the office network.
   * 
   * @example
   * R&D Department Office Network
   */
  officeSiteName?: string;
  /**
   * @remarks
   * The account system type of the office network.
   * 
   * @example
   * SIMPLE
   */
  officeSiteType?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The status of the event action. This field is generally included in `DESKTOP_DISCONNECT` and `GET_CONNECTION_TICKET` events. Valid values:
   * - 200: Success.
   * - A failure message, such as FailedToGetConnectionTicket.
   * 
   * @example
   * 200
   */
  status?: string;
  /**
   * @remarks
   * The terminal information.
   */
  terminalInfo?: DescribeClientEventsResponseBodyEventsTerminalInfo;
  static names(): { [key: string]: string } {
    return {
      aliUid: 'AliUid',
      bytesReceived: 'BytesReceived',
      bytesSend: 'BytesSend',
      city: 'City',
      cityEn: 'CityEn',
      clientIp: 'ClientIp',
      clientOS: 'ClientOS',
      clientVersion: 'ClientVersion',
      description: 'Description',
      desktopGroupId: 'DesktopGroupId',
      desktopGroupName: 'DesktopGroupName',
      desktopId: 'DesktopId',
      desktopIp: 'DesktopIp',
      desktopName: 'DesktopName',
      directoryId: 'DirectoryId',
      directoryType: 'DirectoryType',
      endUserId: 'EndUserId',
      eventId: 'EventId',
      eventTime: 'EventTime',
      eventType: 'EventType',
      officeSiteId: 'OfficeSiteId',
      officeSiteName: 'OfficeSiteName',
      officeSiteType: 'OfficeSiteType',
      regionId: 'RegionId',
      status: 'Status',
      terminalInfo: 'TerminalInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliUid: 'string',
      bytesReceived: 'string',
      bytesSend: 'string',
      city: 'string',
      cityEn: 'string',
      clientIp: 'string',
      clientOS: 'string',
      clientVersion: 'string',
      description: 'string',
      desktopGroupId: 'string',
      desktopGroupName: 'string',
      desktopId: 'string',
      desktopIp: 'string',
      desktopName: 'string',
      directoryId: 'string',
      directoryType: 'string',
      endUserId: 'string',
      eventId: 'string',
      eventTime: 'string',
      eventType: 'string',
      officeSiteId: 'string',
      officeSiteName: 'string',
      officeSiteType: 'string',
      regionId: 'string',
      status: 'string',
      terminalInfo: DescribeClientEventsResponseBodyEventsTerminalInfo,
    };
  }

  validate() {
    if(this.terminalInfo && typeof (this.terminalInfo as any).validate === 'function') {
      (this.terminalInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClientEventsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The user events.
   */
  events?: DescribeClientEventsResponseBodyEvents[];
  /**
   * @remarks
   * The token used to start the next query. An empty NextToken indicates that no more results are available.
   * 
   * @example
   * AAAAAV3MpHK1AP0pfERHZN5pu6nmB7qrRFJ8vmttjxPL****
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 28A40F12-F340-442B-A35F-46EF6A03227B
   */
  requestId?: string;
  /**
   * @remarks
   * The total count.
   * 
   * @example
   * 15
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      events: 'Events',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      events: { 'type': 'array', 'itemType': DescribeClientEventsResponseBodyEvents },
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.events)) {
      $dara.Model.validateArray(this.events);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

