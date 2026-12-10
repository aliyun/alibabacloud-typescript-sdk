// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemovePolarClawDevicePairRequest extends $dara.Model {
  /**
   * @remarks
   * The application ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pa-**************
   */
  applicationId?: string;
  /**
   * @remarks
   * The ID of the paired device to remove. The physical device must first initiate pairing through the PolarClaw mobile app and be approved by calling ApprovePolarClawDevicePair to appear in the Paired list returned by ListPolarClawDevicePairs. You can obtain the DeviceId from this list. Pairing initiation cannot be completed by using API calls alone.
   * 
   * This parameter is required.
   * 
   * @example
   * device-mac-789
   */
  deviceId?: string;
  static names(): { [key: string]: string } {
    return {
      applicationId: 'ApplicationId',
      deviceId: 'DeviceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationId: 'string',
      deviceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

