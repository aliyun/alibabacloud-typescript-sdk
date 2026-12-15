// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OutboundQueryRecordListRequest extends $dara.Model {
  /**
   * @example
   * 3
   */
  callStatus?: number;
  /**
   * @example
   * 2026-11-18 23:59:59
   */
  callTimeEnd?: string;
  /**
   * @example
   * 2026-11-18 00:00:00
   */
  callTimeStart?: string;
  /**
   * @example
   * 李四
   */
  callerName?: string;
  /**
   * @example
   * 示例科技有限公司
   */
  customerName?: string;
  /**
   * @example
   * zh
   */
  language?: string;
  /**
   * @example
   * 云服务器采购意向
   */
  leadName?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @example
   * 8000
   */
  phoneLast4?: string;
  /**
   * @example
   * callStartTime
   */
  sortField?: string;
  /**
   * @example
   * desc
   */
  sortOrder?: string;
  /**
   * @example
   * 1234567890123456
   */
  viewPartnerUid?: number;
  /**
   * @example
   * 1234567890123456
   */
  viewRamUid?: number;
  static names(): { [key: string]: string } {
    return {
      callStatus: 'CallStatus',
      callTimeEnd: 'CallTimeEnd',
      callTimeStart: 'CallTimeStart',
      callerName: 'CallerName',
      customerName: 'CustomerName',
      language: 'Language',
      leadName: 'LeadName',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      phoneLast4: 'PhoneLast4',
      sortField: 'SortField',
      sortOrder: 'SortOrder',
      viewPartnerUid: 'ViewPartnerUid',
      viewRamUid: 'ViewRamUid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callStatus: 'number',
      callTimeEnd: 'string',
      callTimeStart: 'string',
      callerName: 'string',
      customerName: 'string',
      language: 'string',
      leadName: 'string',
      pageNum: 'number',
      pageSize: 'number',
      phoneLast4: 'string',
      sortField: 'string',
      sortOrder: 'string',
      viewPartnerUid: 'number',
      viewRamUid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

