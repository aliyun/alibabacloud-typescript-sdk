// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataSolutionSegmentBaggageMappingListPassengerBaggageAllowanceMappingValue extends $dara.Model {
  /**
   * @remarks
   * The number of checked baggage pieces.
   * 
   * @example
   * 1
   */
  baggageAmount?: number;
  /**
   * @remarks
   * The weight of checked baggage.
   * 
   * @example
   * 10
   */
  baggageWeight?: number;
  /**
   * @remarks
   * The unit of the weight of checked baggage.
   * 
   * @example
   * KG
   */
  baggageWeightUnit?: string;
  /**
   * @remarks
   * Indicates whether the weight applies to all checked baggage.
   * 
   * @example
   * true
   */
  isAllWeight?: boolean;
  /**
   * @remarks
   * The number of carry-on baggage pieces.
   * 
   * @example
   * 1
   */
  carryOnAmount?: number;
  /**
   * @remarks
   * The weight of carry-on baggage.
   * 
   * @example
   * 5
   */
  carryOnWeight?: number;
  /**
   * @remarks
   * The unit of the weight of carry-on baggage.
   * 
   * @example
   * KG
   */
  carryOnWeightUnit?: string;
  /**
   * @remarks
   * Indicates whether the weight applies to all carry-on baggage.
   * 
   * @example
   * true
   */
  isAllCarryOnWeight?: boolean;
  /**
   * @example
   * 55
   */
  carryLength?: number;
  /**
   * @example
   * 40
   */
  carryWidth?: number;
  /**
   * @example
   * 20
   */
  carryHeight?: number;
  /**
   * @example
   * 115
   */
  carrySumOfLengthWidthHeight?: number;
  /**
   * @example
   * 60
   */
  length?: number;
  /**
   * @example
   * 40
   */
  width?: number;
  /**
   * @example
   * 60
   */
  height?: number;
  /**
   * @example
   * 200
   */
  sumOfLengthWidthHeight?: number;
  static names(): { [key: string]: string } {
    return {
      baggageAmount: 'baggage_amount',
      baggageWeight: 'baggage_weight',
      baggageWeightUnit: 'baggage_weight_unit',
      isAllWeight: 'is_all_weight',
      carryOnAmount: 'carry_on_amount',
      carryOnWeight: 'carry_on_weight',
      carryOnWeightUnit: 'carry_on_weight_unit',
      isAllCarryOnWeight: 'is_all_carry_on_weight',
      carryLength: 'carry_length',
      carryWidth: 'carry_width',
      carryHeight: 'carry_height',
      carrySumOfLengthWidthHeight: 'carry_sum_of_length_width_height',
      length: 'length',
      width: 'width',
      height: 'height',
      sumOfLengthWidthHeight: 'sum_of_length_width_height',
    };
  }

  static types(): { [key: string]: any } {
    return {
      baggageAmount: 'number',
      baggageWeight: 'number',
      baggageWeightUnit: 'string',
      isAllWeight: 'boolean',
      carryOnAmount: 'number',
      carryOnWeight: 'number',
      carryOnWeightUnit: 'string',
      isAllCarryOnWeight: 'boolean',
      carryLength: 'number',
      carryWidth: 'number',
      carryHeight: 'number',
      carrySumOfLengthWidthHeight: 'number',
      length: 'number',
      width: 'number',
      height: 'number',
      sumOfLengthWidthHeight: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

