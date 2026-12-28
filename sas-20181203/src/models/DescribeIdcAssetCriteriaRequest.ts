// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeIdcAssetCriteriaRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Indicates whether the corresponding IP address is valid. Valid values:
   * - **0**: Valid.
   * - **1**: Ignored.
   * - **2**: Invalid.
   * - **3**: Expired.
   * - **4**: The probe does not exist.
   * 
   * @example
   * 0
   */
  status?: number;
  /**
   * @remarks
   * The fuzzy match value entered when querying assets.
   * 
   * @example
   * testwww
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      status: 'Status',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      status: 'number',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

