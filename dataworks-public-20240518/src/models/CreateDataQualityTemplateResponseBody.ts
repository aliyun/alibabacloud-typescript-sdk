// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataQualityTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the created rule template. If `identity` is specified in `Spec`, this identifier is returned. The format of a system-generated template ID is `USER_DEFINED:<number>`.
   * 
   * @example
   * USER_DEFINED:2001
   */
  id?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0bc14115***159376359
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

