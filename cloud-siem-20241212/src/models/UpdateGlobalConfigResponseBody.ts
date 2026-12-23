// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateGlobalConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID to troubleshoot issues.
   * 
   * @example
   * 4A15D31E-B38B-5F7F-8DC0-1C74408875AA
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

