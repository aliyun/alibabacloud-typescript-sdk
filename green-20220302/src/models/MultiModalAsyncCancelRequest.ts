// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MultiModalAsyncCancelRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the moderation service. Valid values:
   * audio_stream_security_check
   * 
   * @example
   * audio_stream_security_check
   */
  service?: string;
  /**
   * @remarks
   * The set of parameters required by the moderation service, in JSON string format.
   * 
   * taskId: required. The task ID.
   * 
   * @example
   * {"taskId":"au_s_xxx"}
   */
  serviceParameters?: string;
  static names(): { [key: string]: string } {
    return {
      service: 'Service',
      serviceParameters: 'ServiceParameters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      service: 'string',
      serviceParameters: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

