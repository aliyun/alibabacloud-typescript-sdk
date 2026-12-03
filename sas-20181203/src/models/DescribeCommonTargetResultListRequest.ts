// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCommonTargetResultListRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query the value of this parameter.
   * 
   * @example
   * 1766185894104675
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The IP address of the access source to query.
   * 
   * @example
   * 113.57.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The type of the configuration rule. Valid values:
   * 
   * - **webshell_timescan**: Web shell scan and removal.
   * - **aliscriptengine**: Deep detection engine.
   * - **alidetect**: Installation scope of the local file detection engine.
   * - **alidetect-scan-enable**: Detection scope of the local file detection engine.
   * 
   * > You can call the [ListClientUserDefineRules](~~ListClientUserDefineRules~~) and [ListSystemClientRules](~~ListSystemClientRules~~) operations to obtain more custom and system configuration rule types.
   * 
   * This parameter is required.
   * 
   * @example
   * webshell_timescan
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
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

