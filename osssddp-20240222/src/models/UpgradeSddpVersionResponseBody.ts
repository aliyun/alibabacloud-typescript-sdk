// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpgradeSddpVersionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The Sensitive Data Discovery and Protection version number.
   * 
   * @example
   * 1
   */
  content?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A0173970-0B6E-5C21-82B3-EBDFEA9E2946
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
      content: 'string',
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

