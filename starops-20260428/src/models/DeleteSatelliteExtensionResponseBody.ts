// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSatelliteExtensionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The version of the extension configuration after the deletion.
   * 
   * @example
   * 9
   */
  configRevision?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0E5B3C2A-1D4F-4A6B-8C9D-7E1F2A3B4C5D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      configRevision: 'configRevision',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configRevision: 'number',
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

