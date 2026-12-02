// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSmsTrademarkRequest extends $dara.Model {
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The applicant name. The value can be up to 50 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba (China) Co., Ltd
   */
  trademarkApplicantName?: string;
  /**
   * @remarks
   * The validity period of the exclusive right. The format is YYYY-MM-DD~YYYY-MM-DD.
   * 
   * This parameter is required.
   * 
   * @example
   * 2010-12-14~2030-12-13
   */
  trademarkEffExpDate?: string;
  /**
   * @remarks
   * The trademark name. The value can be up to 18 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud
   */
  trademarkName?: string;
  /**
   * @remarks
   * The fileKey of the trademark details screenshot.
   * 
   * 1. How to query a trademark:
   * - Log on to the China Trademark Office website, click Trademark Online Query, and take a screenshot of the trademark details.
   * - Accept the user agreement, enter the Application/Registration Number, and query.
   * - Click the Application/Registration Number to view the details.
   * 
   * 2. Information about the trademark file uploaded to OSS. File upload requirements:
   * - The name of the file to be uploaded must not contain Chinese characters or special characters.
   * - Only JPG, PNG, GIF, and JPEG image formats are supported, and the image size must not exceed 5 MB.
   * - The screenshot must include the complete URL.
   * - The trademark image must be clear and exactly match the signature name.
   * - The applicant name must exactly match the name of the enterprise or institution associated with the signature.
   * - The trademark status must be registered.
   * 
   * 3. To obtain the fileKey, refer to [Upload files to OSS](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 123456/test1719383196031.jpg
   */
  trademarkPic?: string;
  /**
   * @remarks
   * The trademark registration number. The value can be up to 15 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * 766905
   */
  trademarkRegistrationNumber?: string;
  static names(): { [key: string]: string } {
    return {
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      trademarkApplicantName: 'TrademarkApplicantName',
      trademarkEffExpDate: 'TrademarkEffExpDate',
      trademarkName: 'TrademarkName',
      trademarkPic: 'TrademarkPic',
      trademarkRegistrationNumber: 'TrademarkRegistrationNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      trademarkApplicantName: 'string',
      trademarkEffExpDate: 'string',
      trademarkName: 'string',
      trademarkPic: 'string',
      trademarkRegistrationNumber: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

