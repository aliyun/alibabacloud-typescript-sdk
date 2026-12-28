// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CountIntegrationEventResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of access event records for the specified integration access policy over the last 24 hours. The value is `0` if no matching records are found or if the event count query fails.
   * 
   * @example
   * 0
   */
  data?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 12AB34CD-56EF-4789-9ABC-0123456789AB
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'number',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

