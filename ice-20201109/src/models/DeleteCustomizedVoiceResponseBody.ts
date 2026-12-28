// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteCustomizedVoiceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the deleted voice clone.
   * 
   * @example
   * Voice-HHbRLBAlZ
   */
  voiceId?: string;
  static names(): { [key: string]: string } {
    return {
      voiceId: 'VoiceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      voiceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DeleteCustomizedVoiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   * 
   * @example
   * {"VoiceId": "Voice-HHbRLBAlZ"}
   */
  data?: DeleteCustomizedVoiceResponseBodyData;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * ******3B-0E1A-586A-AC29-742247******
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call is successful.
   * 
   * - true: The call succeeded.
   * - false: The call failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DeleteCustomizedVoiceResponseBodyData,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

