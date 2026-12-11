// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VisitDetailResponseBodyDataNoteList extends $dara.Model {
  /**
   * @remarks
   * The business progress.
   * 
   * @example
   * None
   */
  bizProgress?: string;
  /**
   * @remarks
   * The contact.
   * 
   * @example
   * Zhang San
   */
  contacts?: string;
  /**
   * @remarks
   * The ID of the note.
   * 
   * @example
   * 4211963
   */
  noteId?: string;
  /**
   * @remarks
   * The time when the note was created.
   * 
   * @example
   * 2026-11-01 11:00:01
   */
  noteTime?: string;
  /**
   * @remarks
   * The phone number.
   * 
   * @example
   * 18518886666
   */
  phoneNumber?: string;
  /**
   * @remarks
   * The plan for the next step.
   * 
   * @example
   * Conduct a POC test
   */
  pushPlan?: string;
  static names(): { [key: string]: string } {
    return {
      bizProgress: 'BizProgress',
      contacts: 'Contacts',
      noteId: 'NoteId',
      noteTime: 'NoteTime',
      phoneNumber: 'PhoneNumber',
      pushPlan: 'PushPlan',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizProgress: 'string',
      contacts: 'string',
      noteId: 'string',
      noteTime: 'string',
      phoneNumber: 'string',
      pushPlan: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VisitDetailResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The check-in time.
   * 
   * @example
   * 2026-11-01 10:00:01
   */
  checkInTime?: string;
  /**
   * @remarks
   * The RAM UID of the visitor.
   * 
   * @example
   * 1210309446492139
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
   * The account of the customer.
   * 
   * @example
   * test_123
   */
  customerAccount?: string;
  /**
   * @remarks
   * The name of the customer.
   * 
   * @example
   * XXXX Co., Ltd
   */
  customerName?: string;
  /**
   * @remarks
   * The UID of the customer.
   * 
   * @example
   * 1271202085096245
   */
  customerUid?: number;
  /**
   * @remarks
   * The list of visit notes. This list is retrieved from the Devata visit basic service and is empty if the query fails.
   */
  noteList?: VisitDetailResponseBodyDataNoteList[];
  /**
   * @remarks
   * The UID of the primary account of the partner to which the customer belongs.
   * 
   * @example
   * 1112332432
   */
  partnerUid?: number;
  /**
   * @remarks
   * The status of the visit note. Valid values:
   * - 2: Pending recording.
   * - 3: Recorded.
   * 
   * @example
   * 3
   */
  status?: number;
  /**
   * @remarks
   * The address of the visit.
   * 
   * @example
   * XXXX, Chaoyang District, Beijing
   */
  visitAddress?: string;
  /**
   * @remarks
   * The date of the visit.
   * 
   * @example
   * 2026-11-01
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
   * The title of the visit.
   * 
   * @example
   * Routine visit
   */
  visitTitle?: string;
  static names(): { [key: string]: string } {
    return {
      checkInTime: 'CheckInTime',
      creatorId: 'CreatorId',
      creatorName: 'CreatorName',
      customerAccount: 'CustomerAccount',
      customerName: 'CustomerName',
      customerUid: 'CustomerUid',
      noteList: 'NoteList',
      partnerUid: 'PartnerUid',
      status: 'Status',
      visitAddress: 'VisitAddress',
      visitDate: 'VisitDate',
      visitId: 'VisitId',
      visitTitle: 'VisitTitle',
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
      noteList: { 'type': 'array', 'itemType': VisitDetailResponseBodyDataNoteList },
      partnerUid: 'number',
      status: 'number',
      visitAddress: 'string',
      visitDate: 'string',
      visitId: 'number',
      visitTitle: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.noteList)) {
      $dara.Model.validateArray(this.noteList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VisitDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial. This parameter is returned by the POP API when the RAM user does not have the required permissions.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The status code.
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
   * {}
   */
  data?: VisitDetailResponseBodyData;
  /**
   * @remarks
   * The HTTP status code returned by the POP API.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The prompt message.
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
   * success
   */
  msg?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 56379CD4-4405-56CD-B6F7-3ED9C60E8E1D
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
      data: VisitDetailResponseBodyData,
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

