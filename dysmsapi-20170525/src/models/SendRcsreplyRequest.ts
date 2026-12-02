// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendRCSReplyRequest extends $dara.Model {
  /**
   * @remarks
   * The target RcsID to reply to. You can only specify the rcs_id of the user\"s upstream message. Do not specify the ID of a downstream message.
   * 
   * This parameter is required.
   * 
   * @example
   * 100000096034031_1552101_03304904325170151776946304855
   */
  inReplyToRcsID?: string;
  /**
   * @remarks
   * The external transaction ID extension field. This field is included in the receipt message.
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
   * RCS_SMS_10001052
   */
  templateCode?: string;
  /**
   * @remarks
   * The template parameters in JSON format. Example: {"username":"Alice","account":"1001112"}.
   * 
   * @example
   * {"username":"Alice","account":"1001112"}
   */
  templateParam?: string;
  static names(): { [key: string]: string } {
    return {
      inReplyToRcsID: 'InReplyToRcsID',
      outId: 'OutId',
      phoneNumbers: 'PhoneNumbers',
      signName: 'SignName',
      templateCode: 'TemplateCode',
      templateParam: 'TemplateParam',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inReplyToRcsID: 'string',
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

