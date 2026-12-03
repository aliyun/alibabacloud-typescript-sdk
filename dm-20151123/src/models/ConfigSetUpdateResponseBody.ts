// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigSetUpdateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the configuration set.
   * 
   * @example
   * a3xxxfee-f95e-459c-a15e-fd5xxxxxx1ba
   */
  id?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 01A17B27-D521-50DB-872A-2C4C786A304E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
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

