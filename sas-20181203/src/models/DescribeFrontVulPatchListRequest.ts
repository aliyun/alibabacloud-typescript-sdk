// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeFrontVulPatchListRequest extends $dara.Model {
  /**
   * @remarks
   * The information about the Windows system vulnerability to query. The value is a JSON string that contains the following fields:
   * - **name**: the name of the vulnerability.
   * - **uuid**: the UUID of the server where the vulnerability exists.
   * - **tag**: the tag of the vulnerability. Set the value to **system**, which indicates a system vulnerability.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"name":"5000803","uuid":"026c9296-1234-5678-b937-a7d81f05****","tag":"system"}]
   */
  info?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The operation type for the vulnerability. Set the value to **vul_fix**, which indicates fixing the vulnerability.
   * 
   * This parameter is required.
   * 
   * @example
   * vul_fix
   */
  operateType?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The type of the vulnerability to query. Set the value to **sys**, which indicates a Windows system vulnerability.
   * 
   * This parameter is required.
   * 
   * @example
   * sys
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      info: 'Info',
      lang: 'Lang',
      operateType: 'OperateType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      info: 'string',
      lang: 'string',
      operateType: 'string',
      resourceDirectoryAccountId: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

