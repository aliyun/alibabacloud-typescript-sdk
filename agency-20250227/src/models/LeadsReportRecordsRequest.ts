// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LeadsReportRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The primary key ID of the lead. This parameter is required.
   * 
   * This parameter is required.
   * 
   * @example
   * 12321
   */
  leadsId?: number;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 20.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      leadsId: 'LeadsId',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      leadsId: 'number',
      pageNo: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

