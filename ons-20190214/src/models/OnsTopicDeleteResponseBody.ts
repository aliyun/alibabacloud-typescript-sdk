// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsTopicDeleteResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. This is a common parameter. The ID is unique for each request. You can use this ID to locate and troubleshoot issues.
   * 
   * @example
   * 4189D4A6-231A-4028-8D89-F66A76C1****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

