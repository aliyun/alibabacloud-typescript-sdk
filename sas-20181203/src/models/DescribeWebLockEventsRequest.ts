// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebLockEventsRequest extends $dara.Model {
  /**
   * @example
   * 127608589417****
   */
  aliUid?: number;
  /**
   * @example
   * 26842
   */
  bid?: string;
  /**
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @example
   * n
   */
  dealed?: string;
  /**
   * @example
   * 3555953980
   */
  eventIds?: string;
  /**
   * @example
   * 异常修改文件
   */
  eventName?: string;
  /**
   * @example
   * sas
   */
  from?: string;
  /**
   * @example
   * 1657244824669
   */
  gmtEventEndTs?: number;
  /**
   * @example
   * 1657244824669
   */
  gmtEventStartTs?: number;
  /**
   * @example
   * 18768
   */
  groupId?: string;
  /**
   * @example
   * zh
   */
  lang?: string;
  /**
   * @example
   * medium
   */
  level?: string;
  /**
   * @example
   * whitelist
   */
  operation?: string;
  /**
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @example
   * cron
   */
  processName?: string;
  /**
   * @example
   * test-ecs
   */
  remark?: string;
  /**
   * @example
   * 1,2
   */
  statusList?: string;
  /**
   * @example
   * 3897941
   */
  tag?: string;
  /**
   * @example
   * 1
   */
  timeBegin?: number;
  /**
   * @example
   * 1
   */
  timeEnd?: number;
  /**
   * @example
   * 49e25e0f-bb51-4a5a-a1b3-13a4ddaa****
   */
  uuid?: string;
  /**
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

