// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class AddImageAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The image category. For more information, see [Category reference](https://help.aliyun.com/document_detail/179184.html).
   * > - For product image search, if you specify a category, the specified category is used. If you do not specify a category, the system predicts the category. You can obtain the predicted category from the response.
   * <props="china">
   * - For fabric, trademark, generic, furniture and home decor, and industrial hardware image search, the system sets the category to 88888888 regardless of whether you specify a category.
   * 
   * - For generic image search, the system sets the category to 88888888 regardless of whether you specify a category.
   * 
   * @example
   * 88888888
   */
  categoryId?: number;
  /**
   * @remarks
   * Specifies whether to perform subject identification. Default value: true.
   *  - true: The system performs subject identification and searches based on the identified subject. You can obtain the subject identification result from the response.
   * - false: The system does not perform subject identification and searches based on the entire image.
   * 
   * <props="china">For fabric image search, this parameter is ignored and the system searches based on the entire image.
   * 
   * @example
   * true
   */
  crop?: boolean;
  /**
   * @remarks
   * The custom content. The content can be up to 4,096 characters in length.
   * > This parameter is returned in query results. For example, you can add text such as the image description.
   * 
   * @example
   * zidingyi
   */
  customContent?: string;
  /**
   * @remarks
   * The name of the Image Search instance. The name can be up to 20 characters in length.
   * If you have already purchased an Image Search instance, you can log on to the [Image Search console](https://imagesearch.console.aliyun.com/) to view the instance name.
   * If you have not purchased an Image Search instance, refer to [Activate the service](https://help.aliyun.com/document_detail/179178.html) and [Create an instance](https://help.aliyun.com/document_detail/66569.html).
   * > The instance name is different from the instance ID. Make sure to distinguish between them.
   * 
   * This parameter is required.
   * 
   * @example
   * demoinstance1
   */
  instanceName?: string;
  /**
   * @remarks
   * The integer attribute. You can use this parameter to filter query results. This parameter is returned in query results.
   * 
   * @example
   * 22
   */
  intAttr?: number;
  /**
   * @remarks
   * The integer attribute. You can use this parameter to filter query results. This parameter is returned in query results.
   * 
   * @example
   * 22
   */
  intAttr2?: number;
  /**
   * @remarks
   * The integer attribute. You can use this parameter to filter query results. This parameter is returned in query results.
   * 
   * @example
   * 33
   */
  intAttr3?: number;
  /**
   * @remarks
   * The integer attribute. You can use this parameter to filter query results. This parameter is returned in query results.
   * 
   * @example
   * 44
   */
  intAttr4?: number;
  /**
   * @remarks
   * The image content.
   *  - The image size cannot exceed 4 MB.
   *  - Supported image formats: PNG, JPG, JPEG, BMP, GIF, WEBP, TIFF, and PPM.
   *  - The transmission timeout period cannot exceed 5 seconds.
   * <props="china">
   *  - If the service type is product image search, generic image search, furniture and home decor image search, or industrial hardware image search, the width and height of the image must be greater than or equal to 100 pixels and less than or equal to 4,096 pixels.
   *   If the service type is trademark image search, the width and height of the image must be greater than or equal to 200 pixels and less than 4,096 pixels.
   *  If the service type is fabric image search, the width and height of the image must be greater than or equal to 448 pixels and less than or equal to 4,096 pixels.
   * 
   * <props="intl">
   *  - If the service type is product image search or generic image search, the width and height of the image must be greater than or equal to 100 pixels and less than or equal to 4,096 pixels.
   * 
   * - The image cannot contain rotation information.
   * 
   * > - **Call the operation by using an SDK:**
   *   - If you use SDK V3, you do not need to specify the PicContent parameter. The SDK encapsulates this parameter into the PicContentObject parameter and automatically converts it to Base64 encoding. For specific examples, refer to [SDK for Java](https://help.aliyun.com/document_detail/179188.html).
   *   - The SDK does not support passing an image URL directly. SDK V3 provides an alternative method to upload an image by URL. For specific examples, refer to [SDK for Java](https://help.aliyun.com/document_detail/179188.html).
   * - **Call the operation by using the Alibaba Cloud OpenAPI portal:**
   *   - If you use the **2019-03-25** version, specify the **Base64** encoding of the image in the **PicContent** parameter.
   *   - If you use the **2020-12-14** version, click Upload in the **PicContent** parameter to upload the image directly.
   * 
   * This parameter is required.
   * 
   * @example
   * AAAANSUhEUgAAAPcAAAEVCAYAAAA8d3NuAAAAAXNSR0IArs......RK5CYII=
   */
  picContentObject?: Readable;
  /**
   * @remarks
   * The image name. The name can be up to 256 characters in length.
   * > - The combination of ProductId and PicName uniquely identifies an image.
   * - If you add images with the same ProductId and PicName multiple times, the last added image overwrites the previously added images.
   * 
   * This parameter is required.
   * 
   * @example
   * 2092061_1.jpg
   */
  picName?: string;
  /**
   * @remarks
   * The product ID. The ID can be up to 256 characters in length.
   * 
   * > A product can have multiple images.
   * 
   * This parameter is required.
   * 
   * @example
   * 2092061_1
   */
  productId?: string;
  /**
   * @remarks
   * The subject area of the image. The format is `x1,x2,y1,y2`, where `x1,y1` specifies the upper-left corner and `x2,y2` specifies the lower-right corner.
   * > - If you specify the Region parameter, the system searches based on the specified region regardless of the value of the Crop parameter.
   * <props="china">
   * - For fabric image search, this parameter is ignored and the system searches based on the entire image.
   * 
   * - The Region parameter is unitless and is marked based on the width and height of the image in pixels. If the image is scaled, the value of the Region parameter must be scaled proportionally.
   * 
   * @example
   * 280,486,232,351
   */
  region?: string;
  /**
   * @remarks
   * The string attribute. The attribute can be up to 128 characters in length. You can use this parameter to filter query results. This parameter is returned in query results.
   * > Special characters such as \¥$&% are not supported.
   * 
   * @example
   * ss
   */
  strAttr?: string;
  /**
   * @remarks
   * The string attribute. The attribute can be up to 128 characters in length. You can use this parameter to filter query results. This parameter is returned in query results.
   * > Special characters such as \¥$&% are not supported.
   * 
   * @example
   * ss
   */
  strAttr2?: string;
  /**
   * @remarks
   * The string attribute. The attribute can be up to 128 characters in length. You can use this parameter to filter query results. This parameter is returned in query results.
   * > Special characters such as \¥$&% are not supported.
   * 
   * @example
   * ss
   */
  strAttr3?: string;
  /**
   * @remarks
   * The string attribute. The attribute can be up to 128 characters in length. You can use this parameter to filter query results. This parameter is returned in query results.
   * > Special characters such as \¥$&% are not supported.
   * 
   * @example
   * ss
   */
  strAttr4?: string;
  static names(): { [key: string]: string } {
    return {
      categoryId: 'CategoryId',
      crop: 'Crop',
      customContent: 'CustomContent',
      instanceName: 'InstanceName',
      intAttr: 'IntAttr',
      intAttr2: 'IntAttr2',
      intAttr3: 'IntAttr3',
      intAttr4: 'IntAttr4',
      picContentObject: 'PicContent',
      picName: 'PicName',
      productId: 'ProductId',
      region: 'Region',
      strAttr: 'StrAttr',
      strAttr2: 'StrAttr2',
      strAttr3: 'StrAttr3',
      strAttr4: 'StrAttr4',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryId: 'number',
      crop: 'boolean',
      customContent: 'string',
      instanceName: 'string',
      intAttr: 'number',
      intAttr2: 'number',
      intAttr3: 'number',
      intAttr4: 'number',
      picContentObject: 'Readable',
      picName: 'string',
      productId: 'string',
      region: 'string',
      strAttr: 'string',
      strAttr2: 'string',
      strAttr3: 'string',
      strAttr4: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

