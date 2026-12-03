// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendRCSRequest extends $dara.Model {
  /**
   * @remarks
   * The fallback configuration for 5G messages. Pass a JSON string to specify the time threshold, target template, and template variables for falling back to text messages.
   * 
   * If `FallbackStrategy` is omitted, the message does not fall back to a text message after a 5G message sending failure.
   * 
   * - `fallbackTimeThreshold` (Object, optional): The fallback time threshold. If `FallbackStrategy` is passed but this field is omitted, the default relative time of 120 minutes is used. If this field is passed, both `type` and `value` are required.
   *   - `type` (String): Set to `RELATIVE` for relative time, or `ABSOLUTE` for absolute time.
   *   - `value`: If `type` is `RELATIVE`, pass an integer from 1 to 4320, in minutes. If `type` is `ABSOLUTE`, pass a string in the `yyyy-MM-dd HH:mm:ss` format.
   * - `fallbackPolicies` (Array, required): The fallback policies. The current list length must be 1. List elements contain the following fields:
   *   - `priority` (Integer, optional): The fallback priority. Currently fixed to 1. Other values are processed as 1.
   *   - `targetSmsType` (String, required): The target fallback type. Currently, only `SMS` (text message) is supported.
   *   - `targetTemplateCode` (String, required): The code of the text message template used for fallback.
   *   - `templateVariables` (Object, optional): The key-value pairs of the fallback template variables. The key names must match the variable names in the template. The system passes them through with the original key names.
   *   - `extraParams` (Object, optional): The extended parameters. For example, provide the signature name through `signName`.
   * 
   * @example
   * {
   *   "fallbackTimeThreshold": {
   *     "type": "RELATIVE",
   *     "value": 120
   *   },
   *   "fallbackPolicies": [
   *     {
   *       "priority": 1,
   *       "targetSmsType": "SMS",
   *       "targetTemplateCode": "SMS_123456",
   *       "templateVariables": {
   *         "code": "1234"
   *       }
   *     }
   *   ]
   * }
   */
  fallbackStrategy?: string;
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
   * The template parameters in JSON format, such as {"username":"Li","account":"1001112"}.
   * 
   * @example
   * {"username":"Li","account":"1001112"}
   */
  templateParam?: string;
  static names(): { [key: string]: string } {
    return {
      fallbackStrategy: 'FallbackStrategy',
      outId: 'OutId',
      phoneNumbers: 'PhoneNumbers',
      signName: 'SignName',
      templateCode: 'TemplateCode',
      templateParam: 'TemplateParam',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fallbackStrategy: 'string',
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

