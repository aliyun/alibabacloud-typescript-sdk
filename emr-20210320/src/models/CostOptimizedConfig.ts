// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CostOptimizedConfig extends $dara.Model {
  /**
   * @remarks
   * The minimum number of pay-as-you-go instances required by the node group. Valid values: 0 to 1000. When the number of pay-as-you-go instances is less than this value, pay-as-you-go instances are prioritized.
   * 
   * This parameter is required.
   * 
   * @example
   * 80
   */
  onDemandBaseCapacity?: number;
  /**
   * @remarks
   * The percentage of pay-as-you-go instances among the excess instances after the node group meets the minimum pay-as-you-go instance requirement specified by OnDemandBaseCapacity. Valid values: 0 to 100.
   * 
   * This parameter is required.
   * 
   * @example
   * 80
   */
  onDemandPercentageAboveBaseCapacity?: number;
  /**
   * @remarks
   * The number of available instance types. The scaling group evenly creates spot instances across multiple instance types with the lowest cost. Valid values: 0 to 10.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  spotInstancePools?: number;
  static names(): { [key: string]: string } {
    return {
      onDemandBaseCapacity: 'OnDemandBaseCapacity',
      onDemandPercentageAboveBaseCapacity: 'OnDemandPercentageAboveBaseCapacity',
      spotInstancePools: 'SpotInstancePools',
    };
  }

  static types(): { [key: string]: any } {
    return {
      onDemandBaseCapacity: 'number',
      onDemandPercentageAboveBaseCapacity: 'number',
      spotInstancePools: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

