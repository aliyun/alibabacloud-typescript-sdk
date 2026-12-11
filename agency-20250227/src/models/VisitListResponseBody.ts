// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VisitListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The check-in time.
   * 
   * @example
   * 2026-01-01 10:00:00
   */
  checkInTime?: string;
  /**
   * @remarks
   * The RAM UID of the visitor.
   * 
   * @example
   * 234332212221
   */
  creatorId?: number;
  /**
   * @remarks
   * The name of the visitor.
   * 
   * @example
   * Zhang San
   */
  creatorName?: string;
  /**
   * @remarks
   * The customer account.
   * 
   * @example
   * test_123
   */
  customerAccount?: string;
  /**
   * @remarks
   * The customer name.
   * 
   * @example
   * XXXX Co., Ltd
   */
  customerName?: string;
  /**
   * @remarks
   * The customer UID.
   * 
   * @example
   * 1271202085096245
   */
  customerUid?: number;
  /**
   * @remarks
   * The ID of the note associated with this visit.
   * 
   * @example
   * 12345
   */
  evolveId?: number;
  /**
   * @remarks
   * The time when the note is recorded.
   * 
   * @example
   * 2026-01-01 10:00:00
   */
  evolveTime?: string;
  /**
   * @remarks
   * The partner UID.
   * 
   * @example
   * 1112332432
   */
  partnerUid?: number;
  /**
   * @remarks
   * The status of the visit note.
   * - 2: No note recorded.
   * - 3: Note recorded.
   * 
   * @example
   * 3
   */
  status?: number;
  /**
   * @remarks
   * The visit address.
   * 
   * @example
   * XXX, Chaoyang District, Beijing
   */
  visitAddress?: string;
  /**
   * @remarks
   * The visit date.
   * 
   * @example
   * 2026-01-01
   */
  visitDate?: string;
  /**
   * @remarks
   * The visit ID.
   * 
   * @example
   * 1234
   */
  visitId?: number;
  /**
   * @remarks
   * The visit title.
   * 
   * @example
   * Routine visit
   */
  visitTitle?: string;
  /**
   * @remarks
   * The visit scenario.
   * 
   * @example
   * 1
   */
  visitType?: number;
  static names(): { [key: string]: string } {
    return {
      checkInTime: 'CheckInTime',
      creatorId: 'CreatorId',
      creatorName: 'CreatorName',
      customerAccount: 'CustomerAccount',
      customerName: 'CustomerName',
      customerUid: 'CustomerUid',
      evolveId: 'EvolveId',
      evolveTime: 'EvolveTime',
      partnerUid: 'PartnerUid',
      status: 'Status',
      visitAddress: 'VisitAddress',
      visitDate: 'VisitDate',
      visitId: 'VisitId',
      visitTitle: 'VisitTitle',
      visitType: 'VisitType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkInTime: 'string',
      creatorId: 'number',
      creatorName: 'string',
      customerAccount: 'string',
      customerName: 'string',
      customerUid: 'number',
      evolveId: 'number',
      evolveTime: 'string',
      partnerUid: 'number',
      status: 'number',
      visitAddress: 'string',
      visitDate: 'string',
      visitId: 'number',
      visitTitle: 'string',
      visitType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VisitListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial. This parameter is returned when the RAM user does not have the required permissions.
   * 
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The status code of the response. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * []
   */
  data?: VisitListResponseBodyData[];
  /**
   * @remarks
   * The HTTP status code returned by the API.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The prompt message. This parameter is the same as Message.
   * 
   * @example
   * SUCCESS
   */
  msg?: string;
  /**
   * @remarks
   * The page number.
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
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * RequestId
   * 
   * @example
   * 01A017C1-5A89-56EB-B652-E7FA2EF6164A
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 10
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
      data: { 'type': 'array', 'itemType': VisitListResponseBodyData },
      httpStatusCode: 'number',
      message: 'string',
      msg: 'string',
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
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

