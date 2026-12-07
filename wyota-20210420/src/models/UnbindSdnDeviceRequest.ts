// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UnbindSdnDeviceRequest extends $dara.Model {
  /**
   * @remarks
   * The device identifier.
   * 
   * @example
   * 04873D3898B51A7DF2455C1E1DC9****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

