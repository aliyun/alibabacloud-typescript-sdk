// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDigitalSmsTemplateRequestTemplateContents extends $dara.Model {
  /**
   * @remarks
   * The Base64-encoded content of the file. Convert the binary array of the file to Base64 by using the UTF-8 encoding format.
   * 
   * @example
   * String
   */
  fileContents?: string;
  /**
   * @remarks
   * The name of the file. Do not include the file name extension.
   * 
   * @example
   * file-1
   */
  fileName?: string;
  /**
   * @remarks
   * The size of the file. Unit: bytes.
   * 
   * @example
   * 1840901
   */
  fileSize?: number;
  /**
   * @remarks
   * The file name extension. Text content must be in TXT format. Images support GIF, JPG, and PNG formats. Audio files support the MP3 format. Video files support the MP4 format. Only one video file can be uploaded.
   * 
   * @example
   * txt
   */
  fileSuffix?: string;
  static names(): { [key: string]: string } {
    return {
      fileContents: 'FileContents',
      fileName: 'FileName',
      fileSize: 'FileSize',
      fileSuffix: 'FileSuffix',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileContents: 'string',
      fileName: 'string',
      fileSize: 'number',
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

export class CreateDigitalSmsTemplateRequest extends $dara.Model {
  ownerId?: number;
  /**
   * @remarks
   * The application description for the SMS template. Describe your business scenarios in the description.
   * 
   * This parameter is required.
   * 
   * @example
   * Required for *** business
   */
  remark?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The signature.
   * 
   * @example
   * Signature
   */
  signName?: string;
  /**
   * @remarks
   * The content array of the SMS template.
   * 
   * This parameter is required.
   */
  templateContents?: CreateDigitalSmsTemplateRequestTemplateContents[];
  /**
   * @remarks
   * The name of the template. The name cannot exceed 20 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * ****Template
   */
  templateName?: string;
  static names(): { [key: string]: string } {
    return {
      ownerId: 'OwnerId',
      remark: 'Remark',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      signName: 'SignName',
      templateContents: 'TemplateContents',
      templateName: 'TemplateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ownerId: 'number',
      remark: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      signName: 'string',
      templateContents: { 'type': 'array', 'itemType': CreateDigitalSmsTemplateRequestTemplateContents },
      templateName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.templateContents)) {
      $dara.Model.validateArray(this.templateContents);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

