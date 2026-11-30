// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TextModerationRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the moderation service. Valid values:
   * - nickname_detection: user nickname
   * - chat_detection: chat interaction
   * - comment_detection: feed comment
   * - pgc_detection: PGC educational material
   * 
   * @example
   * nickname_detection
   */
  service?: string;
  /**
   * @remarks
   * The parameter set required for the moderation service. The value is a JSON string.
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

