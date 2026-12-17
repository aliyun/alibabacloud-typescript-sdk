// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OutboundQueryRecordListRequest extends $dara.Model {
  /**
   * @remarks
   * The call status filter. Valid values:
   * - 1: Waiting for answer.
   * - 2: Connecting.
   * - 3: Call completed.
   * - 4: No answer.
   * - 5: Rejected.
   * - 6: Call failed.
   * - 7: Canceled by agent.
   * 
   * @example
   * 3
   */
  callStatus?: number;
  /**
   * @remarks
   * The end time of the outbound call, which is the record creation time. Format: yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-11-18 23:59:59
   */
  callTimeEnd?: string;
  /**
   * @remarks
   * The start time of the outbound call, which is the record creation time. Format: yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-11-18 00:00:00
   */
  callTimeStart?: string;
  /**
   * @remarks
   * The caller name for exact search.
   * 
   * @example
   * Li Si
   */
  callerName?: string;
  /**
   * @remarks
   * The customer name for fuzzy search.
   * 
   * @example
   * Example Technology Co., Ltd
   */
  customerName?: string;
  /**
   * @remarks
   * The language code for display.
   * 
   * @example
   * zh
   */
  language?: string;
  /**
   * @remarks
   * The lead name for fuzzy search.
   * 
   * @example
   * Cloud server purchase intention
   */
  leadName?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * The number of entries per page. Minimum value: 1. Maximum value: 100. Default value: 50.
   * 
   * This parameter is required.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The last four digits of the phone number.
   * 
   * @example
   * 8000
   */
  phoneLast4?: string;
  /**
   * @remarks
   * The field used for sorting. Valid value: callStartTime.
   * 
   * @example
   * callStartTime
   */
  sortField?: string;
  /**
   * @remarks
   * The sort order. Valid values: asc, desc.
   * 
   * @example
   * desc
   */
  sortOrder?: string;
  /**
   * @remarks
   * The UID of the partner whose records you want to view. This parameter takes effect only when called by a primary account and must be consistent with the partner to which the caller belongs. Otherwise, the query is performed based on the caller identity.
   * 
   * @example
   * 1234567890123456
   */
  viewPartnerUid?: number;
  /**
   * @remarks
   * The UID of the RAM user whose records you want to view. This parameter takes effect only when called by a RAM user and must be consistent with the caller. Otherwise, the query is performed based on the caller identity.
   * 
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

