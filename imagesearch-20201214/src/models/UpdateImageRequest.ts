// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateImageRequest extends $dara.Model {
  /**
   * @remarks
   * The custom content. The content can be up to 4,096 characters in length.
   * > This field is returned when you call the "<props="china">[Search by image](https://help.aliyun.com/document_detail/202282.html)<props="intl">[Search by image](https://www.alibabacloud.com/help/zh/image-search/latest/updateimage)" operation. For example, you can add text such as the image description.
   * 
   * @example
   * zidingyi
   */
  customContent?: string;
  /**
   * @remarks
   * The name of the Image Search instance. The name can be up to 20 characters in length.
   * If you have purchased an Image Search instance, log on to the [Image Search console](https://imagesearch.console.aliyun.com/) to view the instance name.
   * If you have not purchased an Image Search instance, refer to [Activate the service](https://help.aliyun.com/document_detail/179178.html) and [Create an instance](https://help.aliyun.com/document_detail/66569.html).
   * > The instance name is not the instance ID. Distinguish between them when using this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * demoinstance1
   */
  instanceName?: string;
  /**
   * @remarks
   * The integer attribute. This attribute can be used to filter query results and is returned in the response.
   * 
   * @example
   * 2
   */
  intAttr?: number;
  /**
   * @remarks
   * The integer attribute. This attribute can be used to filter query results and is returned in the response.
   * 
   * @example
   * 20
   */
  intAttr2?: number;
  /**
   * @remarks
   * The integer attribute. This attribute can be used to filter query results and is returned in the response.
   * 
   * @example
   * 33
   */
  intAttr3?: number;
  /**
   * @remarks
   * The integer attribute. This attribute can be used to filter query results and is returned in the response.
   * 
   * @example
   * 33
   */
  intAttr4?: number;
  /**
   * @remarks
   * The image name. The name can be up to 256 characters in length.
   * > - An image is uniquely identified by a ProductId and a PicName. The ProductId and PicName cannot be modified.
   * - If you add multiple images with the same ProductId and PicName, the last added image overwrites the previously added images.
   * - If you do not specify PicName, the image information is modified based on the ProductId.
   * - If you specify PicName, the image information is modified based on the ProductId and PicName.
   * 
   * @example
   * namexxx.jpg
   */
  picName?: string;
  /**
   * @remarks
   * The product ID. The ID can be up to 256 characters in length.
   * 
   * > A product can have multiple images. Customize the parameter value based on your business requirements. Examples: Shirt001 and Pants002.
   * 
   * This parameter is required.
   * 
   * @example
   * 2092061_1
   */
  productId?: string;
  /**
   * @remarks
   * The string attribute. The attribute can be up to 128 characters in length. This attribute can be used to filter query results and is returned in the response.
   * 
   * @example
   * ss
   */
  strAttr?: string;
  /**
   * @remarks
   * The string attribute. The attribute can be up to 128 characters in length. This attribute can be used to filter query results and is returned in the response.
   * 
   * @example
   * test
   */
  strAttr2?: string;
  /**
   * @remarks
   * The string attribute. The attribute can be up to 128 characters in length. This attribute can be used to filter query results and is returned in the response.
   * 
   * @example
   * ss
   */
  strAttr3?: string;
  /**
   * @remarks
   * The string attribute. The attribute can be up to 128 characters in length. This attribute can be used to filter query results and is returned in the response.
   * 
   * @example
   * ss
   */
  strAttr4?: string;
  static names(): { [key: string]: string } {
    return {
      customContent: 'CustomContent',
      instanceName: 'InstanceName',
      intAttr: 'IntAttr',
      intAttr2: 'IntAttr2',
      intAttr3: 'IntAttr3',
      intAttr4: 'IntAttr4',
      picName: 'PicName',
      productId: 'ProductId',
      strAttr: 'StrAttr',
      strAttr2: 'StrAttr2',
      strAttr3: 'StrAttr3',
      strAttr4: 'StrAttr4',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customContent: 'string',
      instanceName: 'string',
      intAttr: 'number',
      intAttr2: 'number',
      intAttr3: 'number',
      intAttr4: 'number',
      picName: 'string',
      productId: 'string',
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

