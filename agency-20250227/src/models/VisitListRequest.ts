// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VisitListRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the visitor.
   * 
   * @example
   * abc
   */
  creatorName?: string;
  /**
   * @remarks
   * The customer name. Fuzzy match is supported. This parameter is optional.
   * 
   * @example
   * XXXX Co., Ltd
   */
  customerName?: string;
  /**
   * @remarks
   * The customer UID. This parameter is optional.
   * 
   * @example
   * 5625862916391497
   */
  customerUid?: number;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The status of the visit note.
   * - 2: No note recorded.
   * - 3: Note recorded.
   * 
   * @example
   * 2
   */
  status?: number;
  /**
   * @remarks
   * The lower limit of the visit plan start date. Format: yyyy-MM-dd. This parameter is optional.
   * 
   * @example
   * 2026-01-01
   */
  visitBeginDate?: string;
  /**
   * @remarks
   * The upper limit of the visit plan start date. Format: yyyy-MM-dd. This parameter is optional.
   * 
   * @example
   * 2026-10-01
   */
  visitEndDate?: string;
  /**
   * @remarks
   * The visit ID. Exact match is supported. This parameter is optional.
   * 
   * @example
   * 1234
   */
  visitId?: number;
  static names(): { [key: string]: string } {
    return {
      creatorName: 'CreatorName',
      customerName: 'CustomerName',
      customerUid: 'CustomerUid',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      status: 'Status',
      visitBeginDate: 'VisitBeginDate',
      visitEndDate: 'VisitEndDate',
      visitId: 'VisitId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creatorName: 'string',
      customerName: 'string',
      customerUid: 'number',
      pageNum: 'number',
      pageSize: 'number',
      status: 'number',
      visitBeginDate: 'string',
      visitEndDate: 'string',
      visitId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

