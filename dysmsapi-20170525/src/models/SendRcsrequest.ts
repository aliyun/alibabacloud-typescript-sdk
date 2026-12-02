// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendRCSRequest extends $dara.Model {
  /**
   * @remarks
   * The external transaction extension field, which is carried in the receipt message.
   * 
   * @example
   * 12391244932857
   */
  outId?: string;
  /**
   * @remarks
   * The 11-digit mobile phone number.
   * 
   * This parameter is required.
   * 
   * @example
   * 13500001234
   */
  phoneNumbers?: string;
  /**
   * @remarks
   * The SMS signature name.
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
  /**
   * @remarks
   * The template parameters in JSON format. Example: {"username":"Xiao Li","account":"1001112"}.
   * 
   * @example
   * {"username":"Xiao Li","account":"1001112"}
   */
  templateParam?: string;
  static names(): { [key: string]: string } {
    return {
      outId: 'OutId',
      phoneNumbers: 'PhoneNumbers',
      signName: 'SignName',
      templateCode: 'TemplateCode',
      templateParam: 'TemplateParam',
    };
  }

  static types(): { [key: string]: any } {
    return {
      outId: 'string',
      phoneNumbers: 'string',
      signName: 'string',
      templateCode: 'string',
      templateParam: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

