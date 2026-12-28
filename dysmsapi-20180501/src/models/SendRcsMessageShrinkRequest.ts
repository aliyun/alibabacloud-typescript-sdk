// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendRcsMessageShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The RCS agent ID used to send the message. Specify the platform agent ID under the current account. The ID must be exactly 20 Unicode code points in length and cannot consist entirely of whitespace characters. Do not specify the ID assigned by the supplier.
   * 
   * @example
   * RCSAGENT000000000001
   */
  agentId?: string;
  /**
   * @remarks
   * The message content. You must specify the Type parameter and the corresponding content. If you use an SDK, pass the content object. If you construct an RPC request, serialize the content into a UTF-8 JSON string and encode it once according to the signature rules. The maximum size of the content after platform conversion is 250,000 bytes, which includes buttons, links, and escape characters, but excludes the media files themselves and the Extra parameter.
   */
  contentShrink?: string;
  /**
   * @remarks
   * The custom business string, such as an order ID or transaction ID, up to 256 Unicode code points. The downstream status receipt returns this value as-is in the root-level extra field. Do not use it to deduplicate send requests.
   * 
   * @example
   * APPT-001
   */
  extra?: string;
  /**
   * @remarks
   * The international mobile phone number of the recipient. Specify the country or region code and the mobile phone number. The number must contain 2 to 15 digits, cannot start with 0, and can be prefixed with a plus sign (+). Do not include spaces, hyphens, parentheses, or the 00 prefix. Mobile phone numbers in the Chinese mainland (+86) are not supported.
   * 
   * @example
   * +12025550123
   */
  recipient?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'AgentId',
      contentShrink: 'Content',
      extra: 'Extra',
      recipient: 'Recipient',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      contentShrink: 'string',
      extra: 'string',
      recipient: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

