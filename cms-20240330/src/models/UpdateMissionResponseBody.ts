// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMissionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the update request. You can use this ID to track and troubleshoot the call.
   * 
   * @example
   * 1A2B3C4D-5E6F-4A7B-8C9D-0A1B2C3D4E5F
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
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

