// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpgradeToRCSSignatureRequest extends $dara.Model {
  /**
   * @remarks
   * The industry type number.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  category?: number;
  /**
   * @remarks
   * The description. Must not contain double quotation marks, backslashes, or emoji.
   * 
   * This parameter is required.
   * 
   * @example
   * Aliyun official Chatbot
   */
  description?: string;
  /**
   * @remarks
   * The latitude of the address location. Must be in numeric format with up to three decimal places.
   * 
   * @example
   * 30.000
   */
  latitude?: string;
  /**
   * @remarks
   * The fileKey of the logo image. Obtain this value by uploading the image through the [GetOSSInfoForUploadFile](~~GetOSSInfoForUploadFile~~) operation. The logo image must not exceed 50 KB in size and must be 400 × 400 pixels.
   * 
   * This parameter is required.
   */
  logo?: string;
  /**
   * @remarks
   * The longitude of the address location. Must be in numeric format with up to three decimal places.
   * 
   * @example
   * 120.000
   */
  longitude?: string;
  /**
   * @remarks
   * The office address. Must not contain square brackets in Chinese or English.
   * 
   * @example
   * No.XX, XX Road, Xihu District, Hangzhou
   */
  officeAddress?: string;
  /**
   * @remarks
   * The service email address. Must not contain Chinese characters.
   * 
   * @example
   * service@example.com
   */
  serviceEmail?: string;
  /**
   * @remarks
   * The service phone number. Must not contain Chinese characters.
   * 
   * @example
   * 400-800-****
   */
  servicePhone?: string;
  /**
   * @remarks
   * The URL of the terms of service. Must start with `http://` or `https://`.
   * 
   * @example
   * https://www.example.com/terms
   */
  serviceTerms?: string;
  /**
   * @remarks
   * The URL of the service website. Must start with `http://` or `https://`.
   * 
   * @example
   * https://www.example.com
   */
  serviceWebsite?: string;
  /**
   * @remarks
   * The signature name. Must be an existing, available SMS signature.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud
   */
  signName?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      description: 'Description',
      latitude: 'Latitude',
      logo: 'Logo',
      longitude: 'Longitude',
      officeAddress: 'OfficeAddress',
      serviceEmail: 'ServiceEmail',
      servicePhone: 'ServicePhone',
      serviceTerms: 'ServiceTerms',
      serviceWebsite: 'ServiceWebsite',
      signName: 'SignName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'number',
      description: 'string',
      latitude: 'string',
      logo: 'string',
      longitude: 'string',
      officeAddress: 'string',
      serviceEmail: 'string',
      servicePhone: 'string',
      serviceTerms: 'string',
      serviceWebsite: 'string',
      signName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

