// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNoticeConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The notification configuration type. Valid values:
   * 
   * - **Default (not specified)**: text message, email, and internal message.
   * - **cms**: CloudMonitor push notifications.
   * 
   * @example
   * cms
   */
  bizType?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 60.191.XX.XX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      bizType: 'BizType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizType: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

