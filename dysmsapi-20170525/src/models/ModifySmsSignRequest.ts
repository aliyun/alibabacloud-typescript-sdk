// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySmsSignRequestSignFileList extends $dara.Model {
  /**
   * @remarks
   * The string of character data obtained after Base64 encoding of the plaintext certificate file for the signature. The image size cannot exceed 2 MB.
   * 
   * In some scenarios, you must upload a certificate file when you apply for a signature. For more information, see [SMS signature specifications](https://help.aliyun.com/document_detail/108076.html).
   * 
   * This parameter is required.
   * 
   * @example
   * R0lGODlhHAAmAKIHAKqqqsvLy0hISObm5vf394uLiwAA
   */
  fileContents?: string;
  /**
   * @remarks
   * The format of the supporting documents for the signature. You can upload multiple images. Supported image formats include JPG, PNG, GIF, and JPEG.
   * 
   * In some scenarios, you must upload supporting documents when applying for a signature. For more information, see [SMS signature specifications](https://help.aliyun.com/document_detail/108076.html).
   * > If the signature is intended for use by third parties, or if the source of a signature for personal use by an individually authenticated user is an enterprise or institution name, you must also upload supporting documents and a letter of authorization. For more information, see [Supporting documents](https://help.aliyun.com/document_detail/108076.html) and [Letter of authorization](https://help.aliyun.com/document_detail/56741.html).
   * 
   * This parameter is required.
   * 
   * @example
   * jpg
   */
  fileSuffix?: string;
  static names(): { [key: string]: string } {
    return {
      fileContents: 'FileContents',
      fileSuffix: 'FileSuffix',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileContents: 'string',
      fileSuffix: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifySmsSignRequest extends $dara.Model {
  ownerId?: number;
  /**
   * @remarks
   * The description of the SMS signature application. The description cannot exceed 200 characters in length.
   * 
   * This description provides reference information for the signature review. A comprehensive application description helps reviewers understand your business scenarios and improves review efficiency. Guidelines:
   * 
   * - You can provide the usage scenarios of your launched business.
   * - You can provide SMS message examples in real scenarios to demonstrate your business scenarios.
   * - You can provide the parameter values of variables to describe the business usage scenarios in detail and explain the reasons for choosing the variable attributes.
   * - You can provide the website URL of your actual business, the filed domain name address, the download URL in the app marketplace, and more.
   * - For logon scenarios, you can provide a test account and password.
   * 
   * This parameter is required.
   * 
   * @example
   * The current SMS signature is used for Double 11 shopping festival promotion and marketing
   */
  remark?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The list of signature files.
   * 
   * This parameter is required.
   */
  signFileList?: ModifySmsSignRequestSignFileList[];
  /**
   * @remarks
   * The name of the signature.
   * 
   * > You can modify approved signatures, but you cannot modify the signature name. A modified signature must pass the review again before it can be used. Before the review of the modified signature is complete, the original signature cannot be used normally.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud
   */
  signName?: string;
  /**
   * @remarks
   * The source of the signature. Valid values:
   * 
   * - **0**: the full name or abbreviation of an enterprise or institution
   * - **1**: the full name or abbreviation of a website that has an ICP filing from the MIIT
   * - **2**: the full name or abbreviation of an app
   * - **3**: the full name or abbreviation of a WeChat official account or mini program
   * - **4**: the full name or abbreviation of an e-commerce platform store name
   * - **5**: the full name or abbreviation of a trademark name
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  signSource?: number;
  /**
   * @remarks
   * The type of the signature. Valid values:
   * 
   * - **0**: verification code
   * 
   * - **1**: general
   * 
   * @example
   * 1
   */
  signType?: number;
  static names(): { [key: string]: string } {
    return {
      ownerId: 'OwnerId',
      remark: 'Remark',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      signFileList: 'SignFileList',
      signName: 'SignName',
      signSource: 'SignSource',
      signType: 'SignType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ownerId: 'number',
      remark: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      signFileList: { 'type': 'array', 'itemType': ModifySmsSignRequestSignFileList },
      signName: 'string',
      signSource: 'number',
      signType: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.signFileList)) {
      $dara.Model.validateArray(this.signFileList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

