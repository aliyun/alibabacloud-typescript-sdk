// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteCustomizedVoiceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the voice clone to delete.
   * 
   * This parameter is required.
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

