// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VoiceModerationResultRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the moderation service. Valid values:
   * - nickname_detection: User nickname.
   * - To be determined.
   * 
   * @example
   * nickname_detection
   */
  service?: string;
  /**
   * @remarks
   * The description of the parameters that the gateway sends to the backend service in an API request.
   * 
   * For more information, see [ServiceParameter](https://help.aliyun.com/document_detail/43988.html).
   * 
   * @example
   * {"taskId":"AAAAA-BBBBB"}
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

