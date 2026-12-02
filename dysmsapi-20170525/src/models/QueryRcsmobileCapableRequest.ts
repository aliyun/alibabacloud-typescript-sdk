// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRCSMobileCapableRequest extends $dara.Model {
  /**
   * @remarks
   * The list of mobile phone numbers to query. Only 11-digit mobile phone numbers without country codes are supported. Separate multiple mobile phone numbers with commas (,). You can specify up to 100 mobile phone numbers.
   * 
   * This parameter is required.
   * 
   * @example
   * 18868100001,18868100002,18868100003
   */
  phoneNumbers?: string;
  /**
   * @remarks
   * The name of the text message signature.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud 5G Message
   */
  signName?: string;
  /**
   * @remarks
   * The template code.
   * 
   * This parameter is required.
   * 
   * @example
   * RCS_SMS_10001052
   */
  templateCode?: string;
  static names(): { [key: string]: string } {
    return {
      phoneNumbers: 'PhoneNumbers',
      signName: 'SignName',
      templateCode: 'TemplateCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      phoneNumbers: 'string',
      signName: 'string',
      templateCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

