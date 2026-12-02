// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateRCSSignatureRequest extends $dara.Model {
  /**
   * @remarks
   * The industry type code. Valid values:
   * 
   * - 01: Agriculture, forestry, animal husbandry, and fishery.
   * - 02: Mining.
   * - 03: Manufacturing.
   * - 04: Production and supply of electricity, gas, and water.
   * - 05: Construction.
   * - 06: Transportation, storage, and postal services.
   * - 07: Information transmission, software, and information technology services.
   * - 08: Wholesale and retail.
   * - 09: Accommodation and catering.
   * - 10: Finance.
   * - 11: Real estate.
   * - 12: Leasing and business services.
   * - 13: Scientific research and technology services.
   * - 14: Water conservancy, environment, and public facilities management.
   * - 15: Residential services, repairs, and other services.
   * - 16: Education.
   * - 17: Health, social security, and social welfare.
   * - 18: Culture, sports, and entertainment.
   * - 19: Public administration and social organizations.
   * - 20: International organizations.
   * - 21: National defense.
   * 
   * This parameter is required.
   * 
   * @example
   * 01
   */
  category?: number;
  /**
   * @remarks
   * The description. English double quotation marks, backslashes, and emoji characters are not allowed.
   * 
   * This parameter is required.
   * 
   * @example
   * Aliyun official Chatbot
   */
  description?: string;
  /**
   * @remarks
   * The latitude of the address location. The value must be in numeric format with up to three decimal places.
   * 
   * @example
   * 30.000
   */
  latitude?: string;
  /**
   * @remarks
   * The fileKey of the logo image.
   * 
   * - Call the [GetOSSInfoForUploadFile](~~GetOSSInfoForUploadFile~~) operation to retrieve OSS configuration information. Set the BusinessType parameter to fcMediasms, upload the image to OSS, and then obtain the fileKey. For more information, see [Upload files through OSS](https://www.alibabacloud.com/help/en/sms/upload-files-through-oss).
   * 
   * - The logo image must not exceed 50 KB in size and must be 400 × 400 pixels.
   * 
   * This parameter is required.
   */
  logo?: string;
  /**
   * @remarks
   * The longitude of the address location. The value must be in numeric format with up to three decimal places.
   * 
   * @example
   * 120.000
   */
  longitude?: string;
  /**
   * @remarks
   * The office address. Chinese or English square brackets are not allowed.
   * 
   * @example
   * No.XX, XX Road, Xihu District, Hangzhou
   */
  officeAddress?: string;
  /**
   * @remarks
   * The service email address. Chinese characters are not allowed.
   * 
   * @example
   * service@example.com
   */
  serviceEmail?: string;
  /**
   * @remarks
   * The service phone number. Chinese characters are not allowed.
   * 
   * @example
   * 400-800-****
   */
  servicePhone?: string;
  /**
   * @remarks
   * The URL of the terms of service. The value must start with http:// or https://.
   * 
   * @example
   * https://www.example.com/terms
   */
  serviceTerms?: string;
  /**
   * @remarks
   * The URL of the service website. The value must start with http:// or https://.
   * 
   * @example
   * https://www.example.com
   */
  serviceWebsite?: string;
  /**
   * @remarks
   * The signature name. The signature name cannot be modified. It is used only to locate the 5G signature to edit. The value must be an existing, active text SMS signature.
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

