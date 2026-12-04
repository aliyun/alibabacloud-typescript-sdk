// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class CompareSimilarByImageAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the Image Search instance. The name can be up to 20 characters in length.
   * If you have purchased an Image Search instance, you can log on to the <props="intl">[Image Search console](https://imagesearch.console.alibabacloud.com)<props="china">[Image Search console](https://imagesearch.console.aliyun.com) to view the instance name.
   * If you have not purchased an Image Search instance, refer to [Activate the service](https://help.aliyun.com/document_detail/179178.html) and [Create an instance](https://help.aliyun.com/document_detail/66569.html).
   * > The instance name here is not the instance ID. Distinguish between them when you use the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * demoinstance1
   */
  instanceName?: string;
  /**
   * @remarks
   * The image content.
   * 
   * - The image size cannot exceed 4 MB.
   * - Image formats: PNG, JPG, JPEG, BMP, GIF, WEBP, TIFF, and PPM.
   * - The transmission wait time cannot exceed 5 seconds.
   * <props="china">
   * - When the service type is product image search, generic image search, furniture and home furnishing image search, or industrial hardware image search, the image width and height must be greater than or equal to 100 pixels and less than or equal to 4,096 pixels.
   * 
   * <props="china">
   * - When the service type is trademark image search, the image width and height must be greater than or equal to 200 pixels and less than 4,096 pixels.
   * 
   * <props="china">
   * - When the service type is fabric image search, the image width and height must be greater than or equal to 448 pixels and less than or equal to 4,096 pixels.
   * 
   * <props="intl">
   * - When the service type is product image search or generic image search, the image width and height must be greater than or equal to 100 pixels and less than or equal to 4,096 pixels.
   * 
   * - The image cannot contain rotation information.
   * 
   * > **To call the operation by using an SDK:** - Only SDK V3 is supported. You do not need to specify the PrimaryPicContent field. The SDK encapsulates this field into the PrimaryPicContentObject field and automatically converts it to Base64 encoding. For specific examples, refer to [Java SDK](https://help.aliyun.com/document_detail/179188.html). - The SDK does not support directly passing image URLs. SDK V3 provides an alternative method to upload images by URL. For specific examples, refer to [Java SDK](https://help.aliyun.com/document_detail/179188.html).
   * 
   * This parameter is required.
   * 
   * @example
   * AAAANSUhEUgAAAPcAAAEVCAYAAAA8d3NuAAAAAXNSR0IArs......RK5CYII=
   */
  primaryPicContentObject?: Readable;
  /**
   * @remarks
   * The image content.
   * 
   * - The image size cannot exceed 4 MB.
   * - Image formats: PNG, JPG, JPEG, BMP, GIF, WEBP, TIFF, and PPM.
   * - The transmission wait time cannot exceed 5 seconds.
   * <props="china">
   * - When the service type is product image search, generic image search, furniture and home furnishing image search, or industrial hardware image search, the image width and height must be greater than or equal to 100 pixels and less than or equal to 4,096 pixels.
   * 
   * <props="china">
   * - When the service type is trademark image search, the image width and height must be greater than or equal to 200 pixels and less than 4,096 pixels.
   * 
   * <props="china">
   * - When the service type is fabric image search, the image width and height must be greater than or equal to 448 pixels and less than or equal to 4,096 pixels.
   * 
   * <props="intl">
   * - When the service type is product image search or generic image search, the image width and height must be greater than or equal to 100 pixels and less than or equal to 4,096 pixels.
   * 
   * - The image cannot contain rotation information.
   * 
   * > **To call the operation by using an SDK:** - Only SDK V3 is supported. You do not need to specify the PrimaryPicContent field. The SDK encapsulates this field into the PrimaryPicContentObject field and automatically converts it to Base64 encoding. For specific examples, refer to [Java SDK](https://help.aliyun.com/document_detail/179188.html). - The SDK does not support directly passing image URLs. SDK V3 provides an alternative method to upload images by URL. For specific examples, refer to [Java SDK](https://help.aliyun.com/document_detail/179188.html).
   * 
   * This parameter is required.
   * 
   * @example
   * AAAANSUhEUgAAAPcAAAEVCAYAAAA8d3NuAAAAAXNSR0IArs......RK5CYII=
   */
  secondaryPicContentObject?: Readable;
  static names(): { [key: string]: string } {
    return {
      instanceName: 'InstanceName',
      primaryPicContentObject: 'PrimaryPicContent',
      secondaryPicContentObject: 'SecondaryPicContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceName: 'string',
      primaryPicContentObject: 'Readable',
      secondaryPicContentObject: 'Readable',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

