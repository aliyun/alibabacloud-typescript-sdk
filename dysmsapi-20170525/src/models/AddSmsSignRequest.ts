// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddSmsSignRequestSignFileList extends $dara.Model {
  /**
   * @remarks
   * The Base64-encoded string of the qualification certificate file for the signature. The image cannot exceed 2 MB. In some scenarios, you must upload a certificate file when applying for a signature.
   * 
   * For more information, see [File upload specifications](https://help.aliyun.com/document_detail/463316.html).
   * 
   * This parameter is required.
   * 
   * @example
   * R0lGODlhHAAmAKIHAKqqqsvLy0hISObm5vf394uL****
   */
  fileContents?: string;
  /**
   * @remarks
   * The format of the certificate file for the signature. You can upload multiple images. Supported plaintext formats are JPG, PNG, GIF, and JPEG. In some scenarios, you must upload a certificate file when applying for a signature.
   * 
   * > If the signature is used by others or the signature source of a user who has completed verify your identity - Individual account is an enterprise or public institution name, you must also upload a certificate file and a delegate authorization letter. For details, see [Certificate files](https://help.aliyun.com/document_detail/108076.html) and [Letter of authorization](https://help.aliyun.com/document_detail/56741.html).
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

export class AddSmsSignRequest extends $dara.Model {
  ownerId?: number;
  /**
   * @remarks
   * The description of the SMS signature scenario. The description can be up to 200 characters in length.
   * 
   * The description serves as reference information for signature review. A complete description helps reviewers understand your business scenario and improves review efficiency. Guidelines:
   * 
   * - Provide the use scenario of your launched business.
   * 
   * - Provide real-scenario SMS examples that reflect your business scenario.
   * 
   * - Provide the content of variable parameters and describe the business scenario and the reason for selecting the variable attribute in detail.
   * 
   * - Provide the website link of your actual business, filed domain name address, or app marketplace download link.
   * 
   * - For logon scenarios, provide a test account and password.
   * 
   * This parameter is required.
   * 
   * @example
   * The current SMS signature is used for Double 11 promotional marketing.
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
  signFileList?: AddSmsSignRequestSignFileList[];
  /**
   * @remarks
   * The signature name. The signature name must comply with the [signature specifications](~~108076#section-0p8-qn8-mmy~~).
   * 
   * > - Signature names are case-insensitive. For example, **Aliyun Communication** and **aliyun communication** are considered the same name.
   * > - If your verification code signature and general-purpose signature have the same name, the system uses the general-purpose signature to send messages by default.
   * 
   * This parameter is required.
   * 
   * @example
   * China Chinese Chinese.
   */
  signName?: string;
  /**
   * @remarks
   * The source of the signature. Valid values:
   * 
   * - **0**: the full name or abbreviation of an enterprise or public institution.
   * - **1**: the full name or abbreviation of a website that has an Chinese Chinese Chinese Chinese filing.
   * - **2**: the full name or abbreviation of an app.
   * - **3**: the full name or abbreviation of an official account or mini program.
   * - **4**: the full name or abbreviation of an e-commerce store.
   * - **5**: the full name or abbreviation of a trademark.
   * 
   * For more information about signature sources, see [Signature sources](https://www.alibabacloud.com/help/en/sms/user-guide/signature-specifications-1#section-xup-k46-yi4).
   * 
   * > This operation does not support applying for signatures whose source is **Testing or Learning** or **Online Trial**. To apply for signatures with these sources, go to the [China Chinese Chinese console](https://dysms.console.aliyun.com/domestic/text/sign/add/qualification).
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
   * - **1**: general-purpose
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
      signFileList: { 'type': 'array', 'itemType': AddSmsSignRequestSignFileList },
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

