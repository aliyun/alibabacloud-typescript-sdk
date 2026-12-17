// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebLockEventsRequest extends $dara.Model {
  /**
   * @remarks
   * The UID of the Alibaba Cloud account. This parameter is automatically populated by the POP gateway based on the caller identity. If you explicitly specify a value, the specified value is used. If this parameter is empty, an invalid parameter error is returned.
   * 
   * @example
   * 127608589417****
   */
  aliUid?: number;
  /**
   * @remarks
   * The channel BID. This parameter is automatically populated by the POP gateway based on the caller identity and is not consumed by this operation. Valid values:
   * - **26842**: China site.
   * - **26888**: International site.
   * 
   * @example
   * 26842
   */
  bid?: string;
  /**
   * @remarks
   * The page number of the returned page. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether the queried web tamper-proofing events are handled. Valid values:
   * - **n**: Not handled.
   * - **y**: Handled.
   * 
   * @example
   * n
   */
  dealed?: string;
  /**
   * @remarks
   * Reserved parameter. This operation does not consume this parameter, and any value does not affect the query result. The event IDs are consumed by the ModifyWebLockOperateEvents operation. Separate multiple event IDs with commas (,).
   * 
   * @example
   * 3555953980
   */
  eventIds?: string;
  /**
   * @remarks
   * The name of the web tamper-proofing event. Fuzzy match is supported. You can specify a partial string of the full event name. Valid values:
   * - **异常添加文件**: Abnormal file addition event.
   * - **异常修改文件**: Abnormal file modification event.
   * - **异常删除文件**: Abnormal file deletion event.
   * > If the language is set to English (Lang=en), the valid values are **File Added**, **File Modified**, and **File Deleted**. If you specify a value that does not match any event, an empty list is returned.
   * 
   * @example
   * 异常修改文件
   */
  eventName?: string;
  /**
   * @remarks
   * Reserved parameter. This operation does not consume this parameter, and any value does not affect the query result. The data source identifier. Set the value to **sas**.
   * 
   * @example
   * sas
   */
  from?: string;
  /**
   * @remarks
   * Reserved parameter. This operation does not consume this parameter, and any value does not affect the query result. The end time of the event occurrence range used by the web tamper-proofing event statistics operation. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1657244824669
   */
  gmtEventEndTs?: number;
  /**
   * @remarks
   * Reserved parameter. This operation does not consume this parameter, and any value does not affect the query result. The start time of the event occurrence range used by the web tamper-proofing event statistics operation. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1657244824669
   */
  gmtEventStartTs?: number;
  /**
   * @remarks
   * The IDs of the asset groups. Separate multiple IDs with commas (,).
   * > You can call the [DescribeAllGroups](~~DescribeAllGroups~~) operation to query the asset group IDs.
   * 
   * @example
   * 18768
   */
  groupId?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The vulnerability priority of the event. Separate multiple priorities with commas (,). Only **medium** (medium-risk) is supported. The specified value must include medium. Otherwise, an empty list is returned.
   * 
   * @example
   * medium
   */
  level?: string;
  /**
   * @remarks
   * Reserved parameter. This operation does not consume this parameter, and any value does not affect the query result. The event handling operation type is consumed by the ModifyWebLockOperateEvents operation. Valid values:
   * - **mark_mis_info**: Mark as false positive.
   * - **rm_mark_mis_info**: Unmark as false positive.
   * - **offline_handled**: Handled offline.
   * - **whitelist**: Add to whitelist.
   * - **rm_whitelist**: Remove from whitelist.
   * 
   * @example
   * whitelist
   */
  operation?: string;
  /**
   * @remarks
   * The number of tamper-proofing events to return on each page during a paged query. Default value: **10**. If you specify a value less than or equal to 0 or greater than 1,000,000, the default value 10 is used.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * Reserved parameter. This operation does not consume this parameter, and any value does not affect the query result. The name of the process.
   * 
   * @example
   * cron
   */
  processName?: string;
  /**
   * @remarks
   * The name of the asset.
   * > Call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to query the asset name.
   * 
   * @example
   * test-ecs
   */
  remark?: string;
  /**
   * @remarks
   * The statuses of the events. Separate multiple statuses with commas (,). Valid values:
   * - **1**: Not handled.
   * - **2**: Ignored.
   * - **4**: Handled offline.
   * - **8**: False positive.
   * - **10**: Added to whitelist.
   * - **16**: Handling.
   * - **32**: Defended.
   * - **64**: Invalidated.
   * - **128**: Deleted.
   * - **512**: Automatically handled.
   * > If both Dealed and StatusList are specified, the intersection of the corresponding status sets is used.
   * 
   * @example
   * 1,2
   */
  statusList?: string;
  /**
   * @remarks
   * The IDs of the asset tags. Separate multiple IDs with commas (,).
   * > You can call the [DescribeGroupedTags](~~DescribeGroupedTags~~) operation to query the asset tag IDs.
   * 
   * @example
   * 3897941
   */
  tag?: string;
  /**
   * @remarks
   * Reserved parameter. This operation does not consume this parameter, and any value does not affect the query result.
   * 
   * @example
   * 1
   */
  timeBegin?: number;
  /**
   * @remarks
   * Reserved parameter. This operation does not consume this parameter, and any value does not affect the query result.
   * 
   * @example
   * 1
   */
  timeEnd?: number;
  /**
   * @remarks
   * Reserved parameter. This operation does not consume this parameter, and any value does not affect the query result. The UUID of the asset instance.
   * 
   * @example
   * 49e25e0f-bb51-4a5a-a1b3-13a4ddaa****
   */
  uuid?: string;
  /**
   * @remarks
   * Reserved parameter. This operation does not consume this parameter, and any value does not affect the query result. The UUIDs of the asset instances. Separate multiple UUIDs with commas (,).
   * 
   * @example
   * bb5d2484-f10e-450d-8917-3e79667e****,0e7c2fcd-7100-42c7-a21a-db6e4f32****
   */
  uuids?: string;
  static names(): { [key: string]: string } {
    return {
      aliUid: 'AliUid',
      bid: 'Bid',
      currentPage: 'CurrentPage',
      dealed: 'Dealed',
      eventIds: 'EventIds',
      eventName: 'EventName',
      from: 'From',
      gmtEventEndTs: 'GmtEventEndTs',
      gmtEventStartTs: 'GmtEventStartTs',
      groupId: 'GroupId',
      lang: 'Lang',
      level: 'Level',
      operation: 'Operation',
      pageSize: 'PageSize',
      processName: 'ProcessName',
      remark: 'Remark',
      statusList: 'StatusList',
      tag: 'Tag',
      timeBegin: 'TimeBegin',
      timeEnd: 'TimeEnd',
      uuid: 'Uuid',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliUid: 'number',
      bid: 'string',
      currentPage: 'number',
      dealed: 'string',
      eventIds: 'string',
      eventName: 'string',
      from: 'string',
      gmtEventEndTs: 'number',
      gmtEventStartTs: 'number',
      groupId: 'string',
      lang: 'string',
      level: 'string',
      operation: 'string',
      pageSize: 'number',
      processName: 'string',
      remark: 'string',
      statusList: 'string',
      tag: 'string',
      timeBegin: 'number',
      timeEnd: 'number',
      uuid: 'string',
      uuids: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

