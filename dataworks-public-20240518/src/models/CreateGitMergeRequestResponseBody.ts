// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateGitMergeRequestResponseBody extends $dara.Model {
  /**
   * @remarks
   * The new resource identifier.
   * 
   * @example
   * example
   */
  id?: string;
  /**
   * @remarks
   * The request identifier.
   * 
   * @example
   * request-id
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

