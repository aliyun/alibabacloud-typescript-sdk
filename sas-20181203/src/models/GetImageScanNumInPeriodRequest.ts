// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetImageScanNumInPeriodRequest extends $dara.Model {
  /**
   * @remarks
   * The number of days to query.
   * 
   * This parameter is required.
   * 
   * @example
   * 7
   */
  pastDay?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. This is an Alibaba Cloud account.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      pastDay: 'PastDay',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pastDay: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

