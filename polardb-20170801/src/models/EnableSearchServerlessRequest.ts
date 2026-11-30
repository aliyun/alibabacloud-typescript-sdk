// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableSearchServerlessRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the parent PolarDB primary cluster. This ID is used to locate the associated Search cluster and is not the Search cluster ID. This operation only manages Search and does not synchronize with DB Serverless.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-bp10gr51qasnl****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The upper limit of additional elastic resources per Search node, in PCUs. This limit does not include the defined specifications. The value must be a non-negative number and a multiple of 0.5, not less than ScaleMin, and not greater than the TraditionalScaleMaxThreshold value returned by DescribeSearchServerlessConf. You must specify this parameter together with ScaleMin. If both are set to 0, the enabling operation is not performed.
   * 
   * This parameter is required.
   * 
   * @example
   * 16
   */
  scaleMax?: string;
  /**
   * @remarks
   * The lower limit of additional elastic resources per Search node, in PCUs. This limit does not include the defined specifications. The value must be a non-negative number and a multiple of 0.5, and cannot be greater than ScaleMax. You must specify this parameter together with ScaleMax. If both are set to 0, the enabling operation is not performed.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  scaleMin?: string;
  /**
   * @remarks
   * The CPU scale-up threshold, in percentage. The value must be an integer from 0 to 100. The value must be at least 30 percentage points higher than the CPU scale-down threshold. If you do not specify this parameter, the default configurations of the Search enabling flow are used, and the default value is 80. The threshold is evaluated based on the elastic rule window and does not indicate that the scale-up is completed immediately after the threshold is reached.
   * 
   * @example
   * 80
   */
  serverlessRuleCpuEnlargeThreshold?: number;
  /**
   * @remarks
   * The CPU scale-down threshold, in percentage. The value must be an integer from 0 to 100. The value must be at least 30 percentage points lower than the CPU scale-up threshold. If you do not specify this parameter, the default configurations of the Search enabling flow are used, and the default value is 50. The threshold is evaluated based on the elastic rule window and does not indicate that the scale-down is completed immediately after the threshold is reached.
   * 
   * @example
   * 50
   */
  serverlessRuleCpuShrinkThreshold?: number;
  /**
   * @remarks
   * The elastic sensitivity of Search. Valid values: normal (standard) and flexible (sensitive). If you do not specify this parameter, the default configurations of the Search enabling flow are used. This value is saved independently of the database and is not subject to automatic synchronization with the database.
   * 
   * @example
   * normal
   */
  serverlessRuleMode?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      scaleMax: 'ScaleMax',
      scaleMin: 'ScaleMin',
      serverlessRuleCpuEnlargeThreshold: 'ServerlessRuleCpuEnlargeThreshold',
      serverlessRuleCpuShrinkThreshold: 'ServerlessRuleCpuShrinkThreshold',
      serverlessRuleMode: 'ServerlessRuleMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      scaleMax: 'string',
      scaleMin: 'string',
      serverlessRuleCpuEnlargeThreshold: 'number',
      serverlessRuleCpuShrinkThreshold: 'number',
      serverlessRuleMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

