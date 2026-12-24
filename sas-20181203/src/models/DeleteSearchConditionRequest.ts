// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSearchConditionRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the frequently used filter condition.
   * > Call the [DescribeSearchCondition](~~DescribeSearchCondition~~) operation to obtain the value.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query the value of this parameter.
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
   * 19.12.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The asset type. Default value: ecs. Valid values:
   * 
   * -  **ecs**: host asset
   * -  **cloud_product**: cloud service
   * 
   * @example
   * ecs
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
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

