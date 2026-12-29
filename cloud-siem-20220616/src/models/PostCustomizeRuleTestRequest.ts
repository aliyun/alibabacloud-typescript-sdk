// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PostCustomizeRuleTestRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the custom rule.
   * 
   * @example
   * 123456789
   */
  id?: number;
  /**
   * @remarks
   * The region of the data management center for Threat Analysis. Select the region based on the region of your assets. Valid values:
   * - cn-hangzhou: Assets are in the Chinese mainland and Hong Kong (China).
   * - ap-southeast-1: Assets are outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the user whose perspective the administrator switches to.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: number;
  /**
   * @remarks
   * The view type. Valid values:
   * - 0: Current Alibaba Cloud account view.
   * - 1: All accounts in the enterprise view.
   * 
   * @example
   * 1
   */
  roleType?: number;
  /**
   * @remarks
   * The simulated test data. Specify this parameter only when the test type is simulate.
   * 
   * @example
   * [{"key1":"value1","key2":"value2","key3":"value3","key4":"value4","key5":"value5"}]
   */
  simulatedData?: string;
  /**
   * @remarks
   * The test type. Valid values:
   * - simulate: Impersonation data test.
   * - business: Business data test.
   * 
   * @example
   * simulate
   */
  testType?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
      roleType: 'RoleType',
      simulatedData: 'SimulatedData',
      testType: 'TestType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      regionId: 'string',
      roleFor: 'number',
      roleType: 'number',
      simulatedData: 'string',
      testType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

