// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySearchConditionRequest extends $dara.Model {
  /**
   * @remarks
   * The filter conditions. This parameter is in JSON format. Pay attention to the case sensitivity when you specify this parameter. This parameter contains the following fields:
   * 
   * - **filterParams**: the filter parameters. This parameter is in JSON format and contains the following fields:
   *   - **label**: the display name for search in the console.
   *   - **value**: the filter parameter conditions. This parameter is in JSON format and contains the following fields:
   * 
   *      - **name**: the field of the filter condition. For more information about the valid values of this field, see the description.
   *      - **value**: the value of the filter condition field.
   * 
   * - **LogicalExp**: the logical relationship between multiple filter conditions. Valid values:
   *   - **OR**: OR
   *   - **AND**: AND
   * > Valid values of **name**:
   * > - If **Type** is set to **ecs**, you can call the [DescribeCriteria](~~DescribeCriteria~~) operation to query the supported search conditions.
   * > - If **Type** is set to **cloud_product**, you can call the [GetCloudAssetCriteria](~~GetCloudAssetCriteria~~) operation to query the supported search conditions.
   * 
   * @example
   * {
   *     "filterParams": [
   *         {
   *             "label": "UUID：xxx",
   *             "value": "{\"name\":\"uuidList\",\"value\":\"xxx\"}"
   *         }
   *     ],
   *     "LogicalExp": "OR"
   * }
   */
  filterConditions?: string;
  /**
   * @remarks
   * The name of the common filter condition.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  name?: string;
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
   * The source IP address of the request. You do not need to specify this parameter because the system automatically obtains it.
   * 
   * @example
   * 27.223.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The asset type. Default value: **ecs**. Valid values:
   * - **ecs**: server assets
   * - **cloud_product**: cloud services
   * 
   * @example
   * ecs
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      filterConditions: 'FilterConditions',
      name: 'Name',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filterConditions: 'string',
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

