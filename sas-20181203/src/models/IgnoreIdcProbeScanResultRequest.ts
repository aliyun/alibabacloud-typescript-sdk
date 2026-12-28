// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class IgnoreIdcProbeScanResultRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the operation to perform. Valid values:
   * - **1**: Whitelist.
   * - **2**: Ignore.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  ignoreAction?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The IDs of the scan results. Separate multiple IDs with commas (,).
   * 
   * > Call the [DescribeIdcProbeScanResultList](~~DescribeIdcProbeScanResultList~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 332098932,332098964,332098963
   */
  scanResultIds?: string;
  static names(): { [key: string]: string } {
    return {
      ignoreAction: 'IgnoreAction',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scanResultIds: 'ScanResultIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ignoreAction: 'number',
      resourceDirectoryAccountId: 'number',
      scanResultIds: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

