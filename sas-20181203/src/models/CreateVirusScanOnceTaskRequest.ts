// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVirusScanOnceTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. Different requests must use different tokens. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run on this request. A value of true indicates that only the request is checked and no actual operation is performed. A value of false indicates that the request is normally executed. Default value: false.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The extended information field:
   * - **additionType**: extended scan type
   * 
   * @example
   * {\"additionType\":[\"SCAN_MEMORY\"]}
   */
  param?: string;
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The scan path information required for a custom scan.
   */
  scanPath?: string[];
  /**
   * @remarks
   * The scan type of the virus scan. Valid values:
   * - **system**: system scan
   * - **user**: custom scan
   * 
   * @example
   * system
   */
  scanType?: string;
  /**
   * @remarks
   * The key that stores the asset information.
   * > You can call the [GetAssetSelectionConfig](~~GetAssetSelectionConfig~~) operation to obtain this parameter.
   * > Note: This parameter is actually required. If it is not provided, the operation returns a param_error (HTTP 400) with the error message \"selectionKey can not be null\".
   * 
   * @example
   * 845de1ec-4b08-42e1-b564-31321e48xxxx
   */
  selectionKey?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      param: 'Param',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scanPath: 'ScanPath',
      scanType: 'ScanType',
      selectionKey: 'SelectionKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
      param: 'string',
      resourceDirectoryAccountId: 'number',
      scanPath: { 'type': 'array', 'itemType': 'string' },
      scanType: 'string',
      selectionKey: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.scanPath)) {
      $dara.Model.validateArray(this.scanPath);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

