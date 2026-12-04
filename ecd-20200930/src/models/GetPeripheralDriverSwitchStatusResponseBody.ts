// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPeripheralDriverSwitchStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the API request.
   * 
   * @example
   * A87DBB05-653A-5E4B-B72B-5F4A1E07****
   */
  requestId?: string;
  /**
   * @remarks
   * The peripheral driver switch status for the queried owner type.
   * 
   * @example
   * ENABLED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

