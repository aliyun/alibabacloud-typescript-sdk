// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyShareImageRequest extends $dara.Model {
  /**
   * @remarks
   * The list of destination Alibaba Cloud account IDs to which you want to share the image. When you call this operation, you must specify at least one of AddAccount and RemoveAccount, and at least one of the lists must not be empty. If both lists are empty (not specifying a parameter is also considered empty), the operation returns the InvalidParameter.AddAccount/RemoveAccount error.
   */
  addAccount?: number[];
  /**
   * @remarks
   * The business line. Only the Enterprise Edition scenario is supported. Default value: 1.
   * 
   * @example
   * 1
   */
  bizType?: number;
  /**
   * @remarks
   * The ID of the source image.
   * 
   * @example
   * img-bp13mu****
   */
  imageId?: string;
  /**
   * @remarks
   * The product type, such as cloud desktop, cloud application, or workstation.
   * 
   * @example
   * CloudDesktop
   */
  productType?: string;
  /**
   * @remarks
   * The list of destination Alibaba Cloud account IDs from which you want to cancel image sharing. When you call this operation, you must specify at least one of AddAccount and RemoveAccount, and at least one of the lists must not be empty. If both lists are empty (not specifying a parameter is also considered empty), the operation returns the InvalidParameter.AddAccount/RemoveAccount error.
   */
  removeAccount?: number[];
  static names(): { [key: string]: string } {
    return {
      addAccount: 'AddAccount',
      bizType: 'BizType',
      imageId: 'ImageId',
      productType: 'ProductType',
      removeAccount: 'RemoveAccount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addAccount: { 'type': 'array', 'itemType': 'number' },
      bizType: 'number',
      imageId: 'string',
      productType: 'string',
      removeAccount: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.addAccount)) {
      $dara.Model.validateArray(this.addAccount);
    }
    if(Array.isArray(this.removeAccount)) {
      $dara.Model.validateArray(this.removeAccount);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

