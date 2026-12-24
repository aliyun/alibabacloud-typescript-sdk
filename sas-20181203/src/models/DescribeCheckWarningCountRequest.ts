// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCheckWarningCountRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * > You can call the [ListCheckItemWarningSummary](~~ListCheckItemWarningSummary~~) operation to obtain the ID of the check item.
   * 
   * @example
   * 926
   */
  checkId?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. This is an Alibaba Cloud account.
   * >Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the risk item.
   * 
   * > You can call the [DescribeCheckWarningSummary](~~DescribeCheckWarningSummary~~) operation to obtain the ID of the risk item.
   * 
   * @example
   * 43
   */
  riskId?: number;
  /**
   * @remarks
   * The status of the check item alert.
   * - **1**: Failed.
   * - **2**: Verifying.
   * - **3**: Passed.
   * - **6**: Ignored.
   * 
   * @example
   * 3
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskId: 'RiskId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      resourceDirectoryAccountId: 'number',
      riskId: 'number',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

