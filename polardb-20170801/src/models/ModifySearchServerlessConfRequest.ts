// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySearchServerlessConfRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the parent PolarDB primary cluster. This ID is used to locate the associated Search cluster and is not the Search cluster ID. This operation only manages Search and does not synchronize with DB serverless.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-bp10gr51qasnl****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The upper limit of additional elastic resources for a single node, in PCUs. This limit does not include defined specifications. The value must be a non-negative number, a multiple of 0.5, greater than or equal to ScaleMin, and less than or equal to the TraditionalScaleMaxThreshold value returned by DescribeSearchServerlessConf. If the feature is enabled and this parameter is not specified, the original value is retained. If the feature is disabled and you want to enable it, you must specify both this parameter and ScaleMin. If you explicitly specify 0 for both this parameter and ScaleMin, a shutdown is performed if the feature is enabled, or the shutdown state is maintained if it is already in a shutdown state.
   * 
   * @example
   * 16
   */
  scaleMax?: string;
  /**
   * @remarks
   * The lower limit of additional elastic resources for a single node, in PCUs. This limit does not include defined specifications. The value must be a non-negative number, a multiple of 0.5, and less than or equal to ScaleMax. If the feature is enabled and this parameter is not specified, the original value is retained. If the feature is disabled and you want to enable it, you must specify both this parameter and ScaleMax. If you explicitly specify 0 for both this parameter and ScaleMax, a shutdown is performed if the feature is enabled, or the shutdown state is maintained if it is already in a shutdown state.
   * 
   * @example
   * 0
   */
  scaleMin?: string;
  /**
   * @remarks
   * The CPU scale-up threshold, in percentage. The value must be an integer from 0 to 100. The value must be at least 30 percentage points higher than the CPU scale-down threshold. If the feature is enabled and this parameter is not specified, the original value is retained. If the feature is being enabled and this parameter is not specified, the default configurations of the Search enabling flow are used. The default value is 80. The threshold is evaluated based on the elastic rule window and does not indicate that the scale-up is immediately completed when the threshold is reached.
   * 
   * @example
   * 80
   */
  serverlessRuleCpuEnlargeThreshold?: number;
  /**
   * @remarks
   * The CPU scale-down threshold, in percentage. The value must be an integer from 0 to 100. The value must be at least 30 percentage points lower than the CPU scale-up threshold. If the feature is enabled and this parameter is not specified, the original value is retained. If the feature is being enabled and this parameter is not specified, the default configurations of the Search enabling flow are used. The default value is 50. The threshold is evaluated based on the elastic rule window and does not indicate that the scale-down is immediately completed when the threshold is reached.
   * 
   * @example
   * 50
   */
  serverlessRuleCpuShrinkThreshold?: number;
  /**
   * @remarks
   * The elastic sensitivity of Search. Valid values: normal (standard) and flexible (sensitive). If the feature is enabled and this parameter is not specified, the original value is retained. If the feature is being enabled and this parameter is not specified, the default configurations of the Search enabling flow are used. This value is saved independently of the database, and automatic synchronization with the database is not performed.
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

