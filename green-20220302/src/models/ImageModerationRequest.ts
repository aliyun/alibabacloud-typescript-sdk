// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImageModerationRequest extends $dara.Model {
  /**
   * @remarks
   * The detection types supported by Enhanced Image Moderation. Valid values:
   * - postImageCheckByVL: image moderation service integrating large and small models
   * - postImageCheckByVL_cb: image moderation service integrating large and small models (Global Edition)
   * - adCheckByVL: ad traffic diversion detection service based on large models
   * - baselineCheckByVL: general-purpose image moderation large model service
   * - aigcDetectorFull: AI-generated image detection with implicit identifiers
   * - aigcDetector_ultra: AI-generated image detection (Ultimate Edition)
   * 
   * @example
   * baselineCheck
   */
  service?: string;
  /**
   * @remarks
   * The parameter set for the content moderation object. The value is a JSON string.
   * - imageUrl: the URL of the object to be moderated. This parameter is required.
   * - dataId: the data ID of the object to be moderated. This parameter is optional.
   * - referer: the Referer request header, which is used in scenarios such as hotlink protection. This parameter is optional.
   * 
   * @example
   * {"imageUrl":"https://img.alicdn.com/tfs/TB1U4r9AeH2gK0jSZJnXXaT1FXa-2880-480.png","dataId":"img1234567"}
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

