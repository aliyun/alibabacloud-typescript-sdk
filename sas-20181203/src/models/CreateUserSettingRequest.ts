// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUserSettingRequest extends $dara.Model {
  /**
   * @remarks
   * The list of alert notification levels.
   * 
   * @example
   * high,low
   */
  alertLevels?: string;
  /**
   * @remarks
   * The number of days to retain invalid alerts.
   * 
   * @example
   * 7
   */
  invalidWarningKeepDays?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: string;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 112.48.16.***
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      alertLevels: 'AlertLevels',
      invalidWarningKeepDays: 'InvalidWarningKeepDays',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertLevels: 'string',
      invalidWarningKeepDays: 'number',
      resourceDirectoryAccountId: 'string',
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

