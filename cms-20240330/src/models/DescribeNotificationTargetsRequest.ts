// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNotificationTargetsRequest extends $dara.Model {
  /**
   * @remarks
   * The channel address used to filter notification targets. When an address is provided, `channelType` must also be specified. Email channels use email addresses, SMS and call channels use phone numbers, and webhook channels use webhook URLs.
   * 
   * @example
   * ops@example.com
   */
  address?: string;
  /**
   * @remarks
   * The channel type used to filter notification targets. If not specified, both contacts and webhooks are queried. Valid values: `EMAIL` (email), `SMS` (text message), `CALL` (phone call), `WEBHOOK` (custom webhook), `DINGTALK` (DingTalk chatbot), `FEISHU` (Lark chatbot), `WECHAT` (WeCom chatbot), and `SLACK` (Slack).
   * 
   * @example
   * EMAIL
   */
  channelType?: string;
  /**
   * @remarks
   * The maximum number of notification targets to return. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The name used for fuzzy matching of notification targets. If both `name` and `address` are specified, the results must meet both filter conditions.
   * 
   * @example
   * Operations
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'address',
      channelType: 'channelType',
      maxResults: 'maxResults',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      channelType: 'string',
      maxResults: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

