// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataConnectorResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the data connector.
   * 
   * @example
   * dc-xxxxx
   */
  dataConnectorId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 6276D891-*****-55B2-87B9-74D413F7****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      dataConnectorId: 'DataConnectorId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataConnectorId: 'string',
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

