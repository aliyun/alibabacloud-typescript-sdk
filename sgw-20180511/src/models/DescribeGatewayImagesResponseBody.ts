// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayImagesResponseBodyImagesImage extends $dara.Model {
  description?: string;
  MD5?: string;
  modifiedDate?: string;
  name?: string;
  size?: number;
  title?: string;
  type?: string;
  url?: string;
  version?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      MD5: 'MD5',
      modifiedDate: 'ModifiedDate',
      name: 'Name',
      size: 'Size',
      title: 'Title',
      type: 'Type',
      url: 'Url',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      MD5: 'string',
      modifiedDate: 'string',
      name: 'string',
      size: 'number',
      title: 'string',
      type: 'string',
      url: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewayImagesResponseBodyImages extends $dara.Model {
  image?: DescribeGatewayImagesResponseBodyImagesImage[];
  static names(): { [key: string]: string } {
    return {
      image: 'Image',
    };
  }

  static types(): { [key: string]: any } {
    return {
      image: { 'type': 'array', 'itemType': DescribeGatewayImagesResponseBodyImagesImage },
    };
  }

  validate() {
    if(Array.isArray(this.image)) {
      $dara.Model.validateArray(this.image);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewayImagesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A value of 200 indicates that the request was successful.
   * 
   * @example
   * 200
   */
  code?: string;
  images?: DescribeGatewayImagesResponseBodyImages;
  /**
   * @remarks
   * The description of the request result.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 30DFF66156-3672-4204-B708-24389F01FC77
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      images: 'Images',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      images: DescribeGatewayImagesResponseBodyImages,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.images && typeof (this.images as any).validate === 'function') {
      (this.images as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

