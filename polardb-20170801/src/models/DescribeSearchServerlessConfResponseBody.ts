// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSearchServerlessConfResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the PolarDB primary cluster to which the Search cluster belongs. This corresponds to the DBClusterId parameter in the request.
   * 
   * @example
   * pc-bp10gr51qasnl****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The ID of the Search cluster queried through the association with the PolarDB primary cluster.
   * 
   * @example
   * psc-2zeibw6eox3m****
   */
  DBSearchClusterId?: string;
  /**
   * @remarks
   * The unique identifier of the request, which is used to locate the request. This is not a background task ID.
   * 
   * @example
   * 5E71541A-6007-4DCC-A38A-F872C31FEB45
   */
  requestId?: string;
  /**
   * @remarks
   * The upper limit of additional elastic PCUs per node, in PCUs. This value does not include defined specifications. If the feature is enabled, this value indicates the current saved upper limit of additional elastic PCUs. If the feature is disabled, this value indicates the maximum allowed additional elastic PCUs for the instance, which serves as a reference for enabling the feature. A non-zero value does not indicate that the feature is enabled. Use TraditionalScaleMaxThreshold to validate the upper limit setting during modification.
   * 
   * @example
   * 16
   */
  scaleMax?: string;
  /**
   * @remarks
   * The lower limit of additional elastic PCUs per node, in PCUs. This value does not include defined specifications. If the feature is enabled, this value indicates the current saved lower limit of additional elastic PCUs. If the feature is disabled, this value is 0. You cannot determine whether the feature is enabled based solely on this value.
   * 
   * @example
   * 0
   */
  scaleMin?: string;
  /**
   * @remarks
   * The current saved CPU scale-up threshold of Search, in percentage. This field may not be returned if the feature is disabled.
   * 
   * @example
   * 80
   */
  serverlessRuleCpuEnlargeThreshold?: number;
  /**
   * @remarks
   * The current saved CPU scale-down threshold of Search, in percentage. This field may not be returned if the feature is disabled.
   * 
   * @example
   * 50
   */
  serverlessRuleCpuShrinkThreshold?: number;
  /**
   * @remarks
   * The current saved elastic sensitivity of Search. Valid values: normal: Standard. flexible: Sensitive. This field may not be returned if the feature is disabled.
   * 
   * @example
   * normal
   */
  serverlessRuleMode?: string;
  /**
   * @remarks
   * The enabling status of Search Serverless. A value of 1 indicates that the feature is enabled. A value of 0 indicates that the feature is disabled or not enabled. This field does not indicate the current PCU usage or the execution status of background tasks.
   * 
   * @example
   * 1
   */
  switchs?: string;
  /**
   * @remarks
   * The maximum allowed additional elastic PCUs for the current instance, in PCUs. This value does not include defined specifications. This value is returned regardless of whether the feature is enabled or disabled. It is used to validate ScaleMax and does not represent the current configuration value or actual usage. The value is dynamically determined based on global configurations, customer UID policies, and instance configurations. Instance configurations have the highest priority.
   * 
   * @example
   * 28
   */
  traditionalScaleMaxThreshold?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      DBSearchClusterId: 'DBSearchClusterId',
      requestId: 'RequestId',
      scaleMax: 'ScaleMax',
      scaleMin: 'ScaleMin',
      serverlessRuleCpuEnlargeThreshold: 'ServerlessRuleCpuEnlargeThreshold',
      serverlessRuleCpuShrinkThreshold: 'ServerlessRuleCpuShrinkThreshold',
      serverlessRuleMode: 'ServerlessRuleMode',
      switchs: 'Switchs',
      traditionalScaleMaxThreshold: 'TraditionalScaleMaxThreshold',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      DBSearchClusterId: 'string',
      requestId: 'string',
      scaleMax: 'string',
      scaleMin: 'string',
      serverlessRuleCpuEnlargeThreshold: 'number',
      serverlessRuleCpuShrinkThreshold: 'number',
      serverlessRuleMode: 'string',
      switchs: 'string',
      traditionalScaleMaxThreshold: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

