// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TicketPageQueryProductRequest extends $dara.Model {
  /**
   * @remarks
   * The account number of the distributor.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  accountNo?: number;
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
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the scenic spot.
   * 
   * @example
   * 123456
   */
  scenicId?: number;
  static names(): { [key: string]: string } {
    return {
      accountNo: 'AccountNo',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      scenicId: 'ScenicId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountNo: 'number',
      pageNo: 'number',
      pageSize: 'number',
      scenicId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

