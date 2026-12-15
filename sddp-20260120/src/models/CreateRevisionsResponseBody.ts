// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateRevisionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID, which can be used to locate and troubleshoot request issues.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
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

