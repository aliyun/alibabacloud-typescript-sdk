// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TextModerationRequest extends $dara.Model {
  /**
   * @remarks
   * The service is offline and unavailable. The type of the moderation service. Valid values:
   * - nickname_detection: user nicknames
   * - chat_detection: chat interactions
   * - comment_detection: feed comments
   * - pgc_detection: professionally generated content (PGC) for teaching materials
   * 
   * @example
   * nickname_detection
   */
  service?: string;
  /**
   * @remarks
   * The set of parameters required by the moderation service. The value is a JSON string.
   * 
   * @example
   * {"content":"The map is still dark"}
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

