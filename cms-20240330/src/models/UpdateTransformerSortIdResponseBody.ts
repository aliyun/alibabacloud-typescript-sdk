// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTransformerSortIdResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 0CEC5375-C554-562B-A65F-***
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the event processing flow.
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

