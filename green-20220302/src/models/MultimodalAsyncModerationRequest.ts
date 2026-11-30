// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MultimodalAsyncModerationRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the moderation service. Valid values:
   * - post_text_image_detection: multimodal detection for text and images in posts
   * - profile_text_image_detection: multimodal detection for text and images in profile pictures and nicknames
   * 
   * @example
   * post_text_image_detection
   */
  service?: string;
  /**
   * @remarks
   * The parameter set required for the moderation service, in JSON string format.
   * 
   * @example
   * {"mainData":{"mainContent":"testMainContent","mainTitle":"testMainTitle","mainImages":[{"imageUrl":"https://xxxx.com/001.jpg"}]}}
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

