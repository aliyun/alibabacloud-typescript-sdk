// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCreditUsageInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The business type.
   * 
   * @example
   * BUSINESS
   */
  bizType?: string;
  /**
   * @remarks
   * The JSON string of the instance ID list. This parameter can be omitted when `UsageType=User`. Pass the credit package instance ID when `UsageType=CreditPackage`, and pass the `AgentId` when `UsageType=Agent`.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The scenarios for operator usage. Valid values:
   * - NaturalMonthlyOwn or not specified: Natural monthly exclusive.
   * - JzYearlyShare: Jz annual shared.
   * - JzYearlyOwn: Jz annual exclusive.
   * 
   * @example
   * JzYearlyShare
   */
  sceneType?: string;
  /**
   * @remarks
   * The usage type. Valid values:
   * - User: Returns the used amount, remaining amount, and consumption trend of the user\"s currently active credit packages.
   * - CreditPackage: Requires CreditPackageId. Returns the total amount and remaining amount of the specified credit package.
   * - Agent: Requires AgentId. Returns the cumulative credit usage, cumulative allocated quota, and the percentage of both.
   * - EndUser: Requires the Wuying ID. Returns the shared credit usage, pay-as-you-go credit usage, and total credit usage for the current period of the Wuying user.
   * 
   * @example
   * User
   */
  usageType?: string;
  static names(): { [key: string]: string } {
    return {
      bizType: 'BizType',
      instanceIds: 'InstanceIds',
      sceneType: 'SceneType',
      usageType: 'UsageType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizType: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      sceneType: 'string',
      usageType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

