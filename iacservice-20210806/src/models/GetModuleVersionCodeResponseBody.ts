// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetModuleVersionCodeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The temporary download URL for the archive of the specified template version.
   * 
   * @example
   * http:xx
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 4759A6CA-4960-53FF-A1B5-AC45D3408994
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      downloadUrl: 'downloadUrl',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadUrl: 'string',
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

