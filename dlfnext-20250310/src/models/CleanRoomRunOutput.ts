// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CleanRoomOutputDelivery } from "./CleanRoomOutputDelivery";


export class CleanRoomRunOutput extends $dara.Model {
  /**
   * @remarks
   * The physical location information of the result table in the target Paimon database of the creator. This information is returned only when the status is PUBLISHED and the caller is the creator of the Clean Room.
   */
  delivery?: CleanRoomOutputDelivery;
  /**
   * @remarks
   * The publish time of the output table as a UNIX timestamp in milliseconds. This field is empty if the table is not published.
   * 
   * @example
   * 1735689715000
   */
  publishedAt?: number;
  /**
   * @remarks
   * The total number of rows in the output results that are written and passed validation.
   * 
   * @example
   * 128
   */
  recordCount?: number;
  /**
   * @remarks
   * The publish status of the output table. Valid values: PUBLISHED (passed validation and published) and REJECTED (rejected due to validation failures such as row count).
   * 
   * @example
   * PUBLISHED
   */
  status?: string;
  /**
   * @remarks
   * The logical output table name declared in the analysis definition.
   * 
   * @example
   * overlap_summary
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      delivery: 'delivery',
      publishedAt: 'publishedAt',
      recordCount: 'recordCount',
      status: 'status',
      tableName: 'tableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      delivery: CleanRoomOutputDelivery,
      publishedAt: 'number',
      recordCount: 'number',
      status: 'string',
      tableName: 'string',
    };
  }

  validate() {
    if(this.delivery && typeof (this.delivery as any).validate === 'function') {
      (this.delivery as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

