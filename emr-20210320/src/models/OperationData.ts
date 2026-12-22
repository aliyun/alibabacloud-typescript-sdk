// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperationData extends $dara.Model {
  /**
   * @remarks
   * actualDeliveredAmounts
   * 
   * @example
   * 10
   */
  actualDeliveredAmounts?: number;
  /**
   * @remarks
   * The list of instance IDs for which refunds failed.
   */
  failedRefundInstanceIds?: string[];
  /**
   * @remarks
   * toBeDeliveredAmounts
   * 
   * @example
   * 5
   */
  toBeDeliveredAmounts?: number;
  static names(): { [key: string]: string } {
    return {
      actualDeliveredAmounts: 'actualDeliveredAmounts',
      failedRefundInstanceIds: 'failedRefundInstanceIds',
      toBeDeliveredAmounts: 'toBeDeliveredAmounts',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actualDeliveredAmounts: 'number',
      failedRefundInstanceIds: { 'type': 'array', 'itemType': 'string' },
      toBeDeliveredAmounts: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.failedRefundInstanceIds)) {
      $dara.Model.validateArray(this.failedRefundInstanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

