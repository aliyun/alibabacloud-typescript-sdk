// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifyCheckInstanceResultRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the check item ID.
   * 
   * @example
   * 16
   */
  checkId?: number;
  /**
   * @remarks
   * The list of check item IDs.
   */
  checkIds?: number[];
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token. The token can be up to 64 characters in length.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-42665544****
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run on the request. Valid values:
   * - true: performs a dry run without executing the actual operation.
   * - false: executes the actual operation.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The list of instance IDs of the assets affected by the check item.
   * Note: This parameter is actually required. If it is not provided, the API returns a 400 error (Code: -101).
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud accounts).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source of the task. Valid values:
   * 
   * - **YAO_CHI**: ApsaraDB console.
   * 
   * @example
   * YAO_CHI
   */
  taskSource?: string;
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      checkIds: 'CheckIds',
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      instanceIds: 'InstanceIds',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      taskSource: 'TaskSource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      checkIds: { 'type': 'array', 'itemType': 'number' },
      clientToken: 'string',
      dryRun: 'boolean',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
      taskSource: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checkIds)) {
      $dara.Model.validateArray(this.checkIds);
    }
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

