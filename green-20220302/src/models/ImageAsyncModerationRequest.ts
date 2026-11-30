// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImageAsyncModerationRequest extends $dara.Model {
  /**
   * @remarks
   * The moderation services supported by Image Moderation Enhancement Edition. Valid values:
   * - baselineCheck: General baseline check.
   * - baselineCheck_pro: General baseline check - Professional Edition.
   * - baselineCheck_cb: General baseline check - Overseas Edition.
   * - tonalityImprove: Content governance moderation.
   * - aigcCheck: AIGC image moderation.
   * - profilePhotoCheck: Profile photo moderation.
   * - advertisingCheck: Marketing material moderation.
   * - liveStreamCheck: Video or live stream snapshot moderation.
   * 
   * @example
   * baselineCheck
   */
  service?: string;
  /**
   * @remarks
   * The parameter set for the content moderation object in JSON character string format. When you specify imageUrl, the URL must be accessible from the Content Moderation backend via Direct Internet Access. Internal network URLs that require authentication, private links with access restrictions, or temporarily invalid URLs are not supported. Otherwise, a download error(imageUrl) fault is returned.
   * 
   * @example
   * {"imageUrl":"https://img.alicdn.com/tfs/TB1U4r9AeH2gK0jSZJnXXaT1FXa-2880-480.png","dataId":"img123****"}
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

