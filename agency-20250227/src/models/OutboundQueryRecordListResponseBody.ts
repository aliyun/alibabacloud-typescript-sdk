// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OutboundQueryRecordListResponseBodyDataData extends $dara.Model {
  /**
   * @example
   * 客户表示近期有采购意向……
   */
  asrText?: string;
  /**
   * @example
   * ["伙伴：您好，请问是示例科技有限公司吗？","客户：是的，请讲。"]
   */
  asrTextShow?: string;
  /**
   * @example
   * 340
   */
  callDuration?: number;
  /**
   * @example
   * 2026-11-18 10:26:10
   */
  callEndTime?: string;
  /**
   * @example
   * 2026-11-18 10:20:30
   */
  callStartTime?: string;
  /**
   * @example
   * 3
   */
  callStatus?: number;
  /**
   * @example
   * 通话完成
   */
  callStatusName?: string;
  /**
   * @example
   * 李四
   */
  callerName?: string;
  /**
   * @example
   * 张*
   */
  contactName?: string;
  /**
   * @example
   * ****8000
   */
  contactPhone?: string;
  /**
   * @example
   * cti-20261118-0001
   */
  ctiId?: string;
  /**
   * @example
   * ****有限公司
   */
  customerAccountName?: string;
  /**
   * @example
   * 示例科技有限公司
   */
  customerName?: string;
  /**
   * @example
   * ****7890
   */
  customerUid?: string;
  /**
   * @example
   * 2026-11-18 10:20:30
   */
  gmtCreate?: string;
  hasAsrText?: boolean;
  hasRecording?: boolean;
  /**
   * @example
   * 云服务器采购意向，数据库升级需求
   */
  leadName?: string;
  /**
   * @example
   * https://oss.example.com/record/cti-20261118-0001.wav?sign=xxx
   */
  recordingUrl?: string;
  /**
   * @example
   * 客户有云服务器采购意向，约定下周进一步沟通。
   */
  summary?: string;
  static names(): { [key: string]: string } {
    return {
      asrText: 'AsrText',
      asrTextShow: 'AsrTextShow',
      callDuration: 'CallDuration',
      callEndTime: 'CallEndTime',
      callStartTime: 'CallStartTime',
      callStatus: 'CallStatus',
      callStatusName: 'CallStatusName',
      callerName: 'CallerName',
      contactName: 'ContactName',
      contactPhone: 'ContactPhone',
      ctiId: 'CtiId',
      customerAccountName: 'CustomerAccountName',
      customerName: 'CustomerName',
      customerUid: 'CustomerUid',
      gmtCreate: 'GmtCreate',
      hasAsrText: 'HasAsrText',
      hasRecording: 'HasRecording',
      leadName: 'LeadName',
      recordingUrl: 'RecordingUrl',
      summary: 'Summary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asrText: 'string',
      asrTextShow: 'string',
      callDuration: 'number',
      callEndTime: 'string',
      callStartTime: 'string',
      callStatus: 'number',
      callStatusName: 'string',
      callerName: 'string',
      contactName: 'string',
      contactPhone: 'string',
      ctiId: 'string',
      customerAccountName: 'string',
      customerName: 'string',
      customerUid: 'string',
      gmtCreate: 'string',
      hasAsrText: 'boolean',
      hasRecording: 'boolean',
      leadName: 'string',
      recordingUrl: 'string',
      summary: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OutboundQueryRecordListResponseBodyDataPageInfo extends $dara.Model {
  /**
   * @example
   * 1
   */
  page?: number;
  /**
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      page: 'Page',
      pageSize: 'PageSize',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      page: 'number',
      pageSize: 'number',
      total: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OutboundQueryRecordListResponseBodyData extends $dara.Model {
  /**
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @example
   * 200
   */
  code?: string;
  data?: OutboundQueryRecordListResponseBodyDataData[];
  /**
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @example
   * SUCCESS
   */
  message?: string;
  /**
   * @example
   * SUCCESS
   */
  msg?: string;
  pageInfo?: OutboundQueryRecordListResponseBodyDataPageInfo;
  /**
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @example
   * A1B2C3D4-0006
   */
  requestId?: string;
  /**
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      msg: 'Msg',
      pageInfo: 'PageInfo',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: { 'type': 'array', 'itemType': OutboundQueryRecordListResponseBodyDataData },
      httpStatusCode: 'number',
      message: 'string',
      msg: 'string',
      pageInfo: OutboundQueryRecordListResponseBodyDataPageInfo,
      pageNo: 'number',
      pageSize: 'number',
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OutboundQueryRecordListResponseBody extends $dara.Model {
  /**
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @example
   * 200
   */
  code?: string;
  data?: OutboundQueryRecordListResponseBodyData;
  /**
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @example
   * SUCCESS
   */
  message?: string;
  /**
   * @example
   * SUCCESS
   */
  msg?: string;
  /**
   * @example
   * A1B2C3D4-0006
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      msg: 'Msg',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: OutboundQueryRecordListResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      msg: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

