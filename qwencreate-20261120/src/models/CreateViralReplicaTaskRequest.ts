// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateViralReplicaTaskRequestInputLogoImage extends $dara.Model {
  /**
   * @remarks
   * The public HTTP or HTTPS URL of the brand logo image. The file size must not exceed 20 MiB.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example.com/logo.png
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateViralReplicaTaskRequestInputOtherImage extends $dara.Model {
  /**
   * @remarks
   * The public HTTP or HTTPS URL of the other reference image. The file size must not exceed 20 MiB.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example.com/scene.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateViralReplicaTaskRequestInputProductImages extends $dara.Model {
  /**
   * @remarks
   * The public HTTP or HTTPS URL of the product image. The size of a single image must not exceed 20 MiB.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example.com/product.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateViralReplicaTaskRequestInputRoleMaterials extends $dara.Model {
  /**
   * @remarks
   * The type of the character reference material. image indicates an image, and video indicates a video.
   * 
   * This parameter is required.
   * 
   * @example
   * image
   */
  type?: string;
  /**
   * @remarks
   * The public HTTP or HTTPS URL of the character reference material. The size of an image must not exceed 20 MiB. The size of a video must not exceed 200 MiB, and its duration must not exceed 15 seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example.com/role.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'type',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateViralReplicaTaskRequestInput extends $dara.Model {
  /**
   * @remarks
   * The optional brand logo image, provided through the url.
   */
  logoImage?: CreateViralReplicaTaskRequestInputLogoImage;
  /**
   * @remarks
   * The optional other reference image, such as a scene image, provided through the url.
   */
  otherImage?: CreateViralReplicaTaskRequestInputOtherImage;
  /**
   * @remarks
   * The list of product images to be displayed in the replicated video. This parameter is required. You can specify 1 to 5 images. For each item, provide the url of the image.
   * 
   * This parameter is required.
   */
  productImages?: CreateViralReplicaTaskRequestInputProductImages[];
  /**
   * @remarks
   * The supplementary requirements for the replicated video, such as the product features to be highlighted. This parameter is optional and can contain up to 1,000 characters.
   * 
   * @example
   * Showcase the provided product
   */
  prompt?: string;
  /**
   * @remarks
   * The optional list of character reference materials. You can specify up to 3 items in total, including at most 1 video. The remaining items can be images.
   */
  roleMaterials?: CreateViralReplicaTaskRequestInputRoleMaterials[];
  /**
   * @remarks
   * The public HTTP or HTTPS URL of the main reference video used to guide the replication. The duration must be greater than 0 and no more than 60 seconds. The file size must not exceed 200 MiB.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example.com/reference.mp4
   */
  videoUrl?: string;
  static names(): { [key: string]: string } {
    return {
      logoImage: 'logoImage',
      otherImage: 'otherImage',
      productImages: 'productImages',
      prompt: 'prompt',
      roleMaterials: 'roleMaterials',
      videoUrl: 'videoUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logoImage: CreateViralReplicaTaskRequestInputLogoImage,
      otherImage: CreateViralReplicaTaskRequestInputOtherImage,
      productImages: { 'type': 'array', 'itemType': CreateViralReplicaTaskRequestInputProductImages },
      prompt: 'string',
      roleMaterials: { 'type': 'array', 'itemType': CreateViralReplicaTaskRequestInputRoleMaterials },
      videoUrl: 'string',
    };
  }

  validate() {
    if(this.logoImage && typeof (this.logoImage as any).validate === 'function') {
      (this.logoImage as any).validate();
    }
    if(this.otherImage && typeof (this.otherImage as any).validate === 'function') {
      (this.otherImage as any).validate();
    }
    if(Array.isArray(this.productImages)) {
      $dara.Model.validateArray(this.productImages);
    }
    if(Array.isArray(this.roleMaterials)) {
      $dara.Model.validateArray(this.roleMaterials);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateViralReplicaTaskRequestParameters extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to add an AI watermark to the output video. Set to true to enable this feature, or set to false or omit this parameter to disable it. This feature can be enabled simultaneously with brandWatermark.
   * 
   * @example
   * true
   */
  aiWatermark?: boolean;
  /**
   * @remarks
   * Specifies whether to add a brand watermark to the output video. Set to true to enable this feature, or set to false or omit this parameter to disable it. This feature can be enabled simultaneously with aiWatermark.
   * 
   * @example
   * true
   */
  brandWatermark?: boolean;
  /**
   * @remarks
   * The target video duration in seconds. Valid values: integers from 1 to 60. If this parameter is omitted, the duration of the main reference video is rounded up to the nearest whole second.
   * 
   * @example
   * 15
   */
  duration?: number;
  /**
   * @remarks
   * The language or dialect used in the replicated video. Valid values: zh-CN, yue, dongbei, chongqing, en, ja, ko, es, pt, id, taiwan, shaanxi, sichuan, shanghai, fr, and ar.
   * 
   * This parameter is required.
   * 
   * @example
   * zh-CN
   */
  language?: string;
  /**
   * @remarks
   * The resolution of the output video. Valid values: 720P and 1080P.
   * 
   * This parameter is required.
   * 
   * @example
   * 720P
   */
  resolution?: string;
  /**
   * @remarks
   * The aspect ratio of the output video. Valid values: 9:16, 16:9, 3:4, 4:3, and 1:1.
   * 
   * This parameter is required.
   * 
   * @example
   * 9:16
   */
  size?: string;
  /**
   * @remarks
   * Specifies whether to generate subtitles. Pass a JSON boolean value. true indicates that subtitles are generated, and false indicates that subtitles are not generated.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  subtitle?: boolean;
  static names(): { [key: string]: string } {
    return {
      aiWatermark: 'aiWatermark',
      brandWatermark: 'brandWatermark',
      duration: 'duration',
      language: 'language',
      resolution: 'resolution',
      size: 'size',
      subtitle: 'subtitle',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aiWatermark: 'boolean',
      brandWatermark: 'boolean',
      duration: 'number',
      language: 'string',
      resolution: 'string',
      size: 'string',
      subtitle: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateViralReplicaTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The input materials and customization requirements for the replication task. You must provide a main reference video and product images. You can also add character materials, brand logos, other reference images, and text descriptions.
   * 
   * This parameter is required.
   */
  input?: CreateViralReplicaTaskRequestInput;
  /**
   * @remarks
   * The output requirements for the replicated video. You must specify the resolution, aspect ratio, language, and subtitle toggle. You can also specify the target duration.
   * 
   * This parameter is required.
   */
  parameters?: CreateViralReplicaTaskRequestParameters;
  static names(): { [key: string]: string } {
    return {
      input: 'input',
      parameters: 'parameters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      input: CreateViralReplicaTaskRequestInput,
      parameters: CreateViralReplicaTaskRequestParameters,
    };
  }

  validate() {
    if(this.input && typeof (this.input as any).validate === 'function') {
      (this.input as any).validate();
    }
    if(this.parameters && typeof (this.parameters as any).validate === 'function') {
      (this.parameters as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

