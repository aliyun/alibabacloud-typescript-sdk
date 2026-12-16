// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateGitRepositoryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the newly created resource.
   * 
   * @example
   * example
   */
  id?: string;
  /**
   * @remarks
   * The request ID.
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

