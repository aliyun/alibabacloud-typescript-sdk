// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * - The Config of a common template is an encapsulation based on the cloud editing timeline. A custom template Config provides more flexibility. If you have specific requirements, familiarize yourself with the Config structure and customize the template. For more information, see [Config details for common templates](https://help.aliyun.com/document_detail/456193.html).
   * - For more template Config examples, see [Common Config examples for common templates](https://help.aliyun.com/document_detail/451634.html).
   * - For the Config configuration of a one-click video generation template, see [Metric description of configuration parameters for one-click video generation templates](https://help.aliyun.com/document_detail/2878274.html).
   * 
   * @example
   * See Config documentation
   */
  config?: string;
  /**
   * @remarks
   * The template cover.
   * 
   * @example
   * http://example-bucket.oss-cn-shanghai.aliyuncs.com/cover.jpg
   */
  coverUrl?: string;
  /**
   * @remarks
   * The custom template name.
   * 
   * @example
   * TemplateName
   */
  name?: string;
  /**
   * @remarks
   * The media ID of the template preview video.
   * 
   * @example
   * ****01bf24bf41c78b2754cb3187****
   */
  previewMedia?: string;
  /**
   * @remarks
   * The materials associated with the template, used by the common template editor.
   * 
   * @example
   * {"video":["1805a0c6ca544fb395a06ca683619655"]}
   */
  relatedMediaids?: string;
  /**
   * @remarks
   * The template creation source. Valid values:
   * - OpenAPI: Created through OpenAPI.
   * - AliyunConsole: Created in the Alibaba Cloud Management Console.
   * - WebSDK: Created through WebSDK.
   * 
   * @example
   * OpenAPI
   */
  source?: string;
  /**
   * @remarks
   * The template status. Valid values:
   * - Available: Normal.
   * - Created: Created but unavailable.
   * - Uploading: Uploading.
   * - Processing: The advanced template is being analyzed.
   * - UploadFailed: Upload failed.
   * - ProcessFailed: Advanced template analysis failed.
   * 
   * @example
   * Available
   */
  status?: string;
  /**
   * @remarks
   * The templatetype. Valid values:  
   * - Timeline: common template. Created based on the timeline of a video clip project, where multiple materials are spliced across multiple layers. It supports effects such as text-and-image-to-video conversion, photo albums, opening and ending credits, and default watermarks.
   * - VETemplate: advanced template. Created based on Adobe After Effects (AE) effects to achieve advanced media effects with complex animation styles.
   * - BatchEditing: one-click video generation template. Supports configuring parameters such as sticker watermarks, background music, background images, voiceover subtitle styles, title subtitle styles, and output resolution. These parameters are automatically applied when a one-click video generation node is committed.
   * 
   * @example
   * Timeline
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      coverUrl: 'CoverUrl',
      name: 'Name',
      previewMedia: 'PreviewMedia',
      relatedMediaids: 'RelatedMediaids',
      source: 'Source',
      status: 'Status',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      coverUrl: 'string',
      name: 'string',
      previewMedia: 'string',
      relatedMediaids: 'string',
      source: 'string',
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

