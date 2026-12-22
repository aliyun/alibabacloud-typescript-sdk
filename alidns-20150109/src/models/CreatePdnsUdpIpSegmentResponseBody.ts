// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreatePdnsUdpIpSegmentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 536E9CAD-DB30-4647-AC87-AA5CC38C5382
   */
  requestId?: string;
  /**
   * @remarks
   * The validation result code returned when the IP address range is created. This parameter is empty if the validation succeeds.
   * 
   * @example
   * PdnsUdpIpSegment.Ip.Overlapped
   */
  validMessage?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      validMessage: 'ValidMessage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      validMessage: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

