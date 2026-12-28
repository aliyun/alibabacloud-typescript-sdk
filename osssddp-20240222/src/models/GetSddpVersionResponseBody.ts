// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSddpVersionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The version number of Sensitive Data Discovery and Protection (SDDP).
   * 
   * @example
   * 1
   */
  content?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9A5A8001-B192-50DB-A3ED-7BF63D0741C9
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'number',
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

