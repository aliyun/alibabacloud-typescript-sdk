// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTransformerResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 8FDE2569-626B-5176-9844-28877A*****
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the created event processing flow.
   * 
   * @example
   * 1123123123123
   */
  transformerId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      transformerId: 'transformerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      transformerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

