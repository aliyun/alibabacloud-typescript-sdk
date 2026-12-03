// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RecheckSatelliteExtensionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The extension configuration version after the recheck request is written. You can poll GetSatelliteExtension to check the recheck result. When appliedConfigRevision is greater than or equal to this value and the state.status of the extension is no longer STARTING, the state indicates the result of this recheck. If syncStatus is OFFLINE or NO_MACHINE, the recheck is not executed, and you can stop polling.
   * 
   * @example
   * 10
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

