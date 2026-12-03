// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigSetRelationFromAddressResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 136A0B50-E202-5C4F-8761-5E174C98F3B9
   */
  requestId?: string;
  /**
   * @remarks
   * The operation result.
   * 
   * @example
   * true
   */
  result?: boolean;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      result: 'Result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      result: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

