// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateRCSMobileCapableTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The TXT file containing the mobile phone numbers to be queried. You must commit the TXT file by using Base64 encoding. Only 11-digit mobile phone numbers without area codes are supported. The file must not contain a header, and each line must contain only one mobile phone number. A single file can contain up to 100,000 mobile phone numbers.
   * 
   * This parameter is required.
   * 
   * @example
   * MTg4********************DIKMTg4NjgxMDAwMDM=
   */
  phoneNumbersFile?: string;
  /**
   * @remarks
   * The name of the SMS signature.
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
   * RCS_SMS_100***52
   */
  templateCode?: string;
  static names(): { [key: string]: string } {
    return {
      phoneNumbersFile: 'PhoneNumbersFile',
      signName: 'SignName',
      templateCode: 'TemplateCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      phoneNumbersFile: 'string',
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

