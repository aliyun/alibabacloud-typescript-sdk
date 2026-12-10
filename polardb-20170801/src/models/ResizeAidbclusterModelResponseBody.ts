// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ResizeAIDBClusterModelResponseBodyPricingPreview extends $dara.Model {
  /**
   * @remarks
   * The currency of the quote.
   * 
   * @example
   * CNY
   */
  currency?: string;
  /**
   * @remarks
   * The discounted monthly price for the current capacity, in CNY.
   * 
   * @example
   * 20700.00
   */
  currentPrice?: string;
  /**
   * @remarks
   * The discounted monthly price for the planned capacity, in CNY.
   * 
   * @example
   * 20700.00
   */
  plannedPrice?: string;
  /**
   * @remarks
   * The pricing cycle.
   * 
   * @example
   * month
   */
  pricingCycle?: string;
  static names(): { [key: string]: string } {
    return {
      currency: 'Currency',
      currentPrice: 'CurrentPrice',
      plannedPrice: 'PlannedPrice',
      pricingCycle: 'PricingCycle',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currency: 'string',
      currentPrice: 'string',
      plannedPrice: 'string',
      pricingCycle: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ResizeAIDBClusterModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current measured capacity of the instance. This parameter is returned only when DryRun is set to true.
   * 
   * @example
   * 8000
   */
  currentCapacity?: number;
  /**
   * @remarks
   * The ID of the PolarDB AI 3.0 logical instance.
   * 
   * @example
   * pm-2ze4x2mwo81knj08a
   */
  DBClusterId?: string;
  /**
   * @remarks
   * Indicates whether the current request performs a capacity trial run only.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The total planned capacity. This parameter may be returned for both trial runs and formal submissions. A null value indicates that planning is unavailable.
   * 
   * @example
   * 12500
   */
  plannedCapacity?: number;
  /**
   * @remarks
   * The capacity that can be directly borrowed from the resource pool without reshaping. This parameter is returned only when DryRun is set to true.
   * 
   * @example
   * 3000
   */
  poolHitCapacity?: number;
  /**
   * @remarks
   * The direct hit ratio of the resource pool. Valid values: 0 to 1. This parameter is returned only when DryRun is set to true.
   * 
   * @example
   * 0.75
   */
  poolHitRatio?: number;
  /**
   * @remarks
   * The monthly pricing preview for the current and planned capacities. This parameter is returned only when DryRun is set to true and a reliable quote is available.
   */
  pricingPreview?: ResizeAIDBClusterModelResponseBodyPricingPreview;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 3AA6E0E4-1234-5678-90AB-1234567890AB
   */
  requestId?: string;
  /**
   * @remarks
   * The positive difference between the target capacity and the current capacity. This parameter is returned only when DryRun is set to true.
   * 
   * @example
   * 4000
   */
  requiredDelta?: number;
  /**
   * @remarks
   * The target total capacity.
   * 
   * @example
   * 12000
   */
  targetCapacity?: number;
  static names(): { [key: string]: string } {
    return {
      currentCapacity: 'CurrentCapacity',
      DBClusterId: 'DBClusterId',
      dryRun: 'DryRun',
      plannedCapacity: 'PlannedCapacity',
      poolHitCapacity: 'PoolHitCapacity',
      poolHitRatio: 'PoolHitRatio',
      pricingPreview: 'PricingPreview',
      requestId: 'RequestId',
      requiredDelta: 'RequiredDelta',
      targetCapacity: 'TargetCapacity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentCapacity: 'number',
      DBClusterId: 'string',
      dryRun: 'boolean',
      plannedCapacity: 'number',
      poolHitCapacity: 'number',
      poolHitRatio: 'number',
      pricingPreview: ResizeAIDBClusterModelResponseBodyPricingPreview,
      requestId: 'string',
      requiredDelta: 'number',
      targetCapacity: 'number',
    };
  }

  validate() {
    if(this.pricingPreview && typeof (this.pricingPreview as any).validate === 'function') {
      (this.pricingPreview as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

