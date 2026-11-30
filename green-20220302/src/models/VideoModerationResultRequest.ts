// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VideoModerationResultRequest extends $dara.Model {
  /**
   * @remarks
   * The ServiceCode for video moderation.
   * 
   * @example
   * videoDetection
   */
  service?: string;
  /**
   * @remarks
   * The set of parameters required by the moderation service. Specify the taskId of the moderation task to query. You can specify only one taskId at a time.
   * 
   * @example
   * {"taskId":"au_f_8PoWiZKoLbczp5HRn69VdT-1y8@U5"}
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

