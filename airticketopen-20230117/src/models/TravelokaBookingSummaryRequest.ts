// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaBookingSummaryRequest extends $dara.Model {
  /**
   * @example
   * T1
   */
  availabilityToken?: string;
  /**
   * @example
   * BT1
   */
  bookingToken?: string;
  /**
   * @example
   * ON123456
   */
  issuanceId?: string;
  /**
   * @example
   * U1
   */
  uniqueId?: string;
  static names(): { [key: string]: string } {
    return {
      availabilityToken: 'availabilityToken',
      bookingToken: 'bookingToken',
      issuanceId: 'issuanceId',
      uniqueId: 'uniqueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availabilityToken: 'string',
      bookingToken: 'string',
      issuanceId: 'string',
      uniqueId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

