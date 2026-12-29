// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCostRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cost rule.
   * 
   * @example
   * cr-xxx
   */
  costRuleId?: string;
  /**
   * @remarks
   * The type of the effective target. Valid values:
   * - global
   * - consumerGroup
   * - consumer
   * 
   * @example
   * global
   */
  effectiveTargetType?: string;
  /**
   * @remarks
   * The value of the effective target.
   * 
   * @example
   * user
   */
  effectiveTargetValue?: string;
  /**
   * @remarks
   * The gateway instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pg-xxxxxxxx
   */
  gwClusterId?: string;
  /**
   * @remarks
   * The input token tier used for filtering. Rules that include this tier are returned. An empty string specifies the default tier. Valid values:
   * - 0-32K
   * - 32K-64K
   * - 64K-128K
   * - 128K-256K
   * - 256K-512K
   * - 512K-1M
   * - 1M+
   * 
   * @example
   * 0-32K
   */
  inputTokenTier?: string;
  /**
   * @remarks
   * The name of the model, such as gpt-4 or qwen-turbo.
   * 
   * @example
   * qwen3-max
   */
  modelName?: string;
  /**
   * @remarks
   * The prefix of the model name. You do not need to add wildcards. The percent sign (%) and underscore (_) are matched as regular characters. If both ModelPrefix and ModelName are specified, the intersection of the two conditions is used.
   * 
   * @example
   * qwen3.5-
   */
  modelPrefix?: string;
  /**
   * @remarks
   * The ID of the model service.
   * 
   * @example
   * ms-xxxxxx
   */
  modelServiceId?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values:
   * * **30**
   * * **50**
   * * **100**
   * 
   * Default value: 30.
   * 
   * @example
   * 30
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      costRuleId: 'CostRuleId',
      effectiveTargetType: 'EffectiveTargetType',
      effectiveTargetValue: 'EffectiveTargetValue',
      gwClusterId: 'GwClusterId',
      inputTokenTier: 'InputTokenTier',
      modelName: 'ModelName',
      modelPrefix: 'ModelPrefix',
      modelServiceId: 'ModelServiceId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      costRuleId: 'string',
      effectiveTargetType: 'string',
      effectiveTargetValue: 'string',
      gwClusterId: 'string',
      inputTokenTier: 'string',
      modelName: 'string',
      modelPrefix: 'string',
      modelServiceId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

