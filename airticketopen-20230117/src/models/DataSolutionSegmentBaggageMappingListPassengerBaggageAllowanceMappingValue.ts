// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataSolutionSegmentBaggageMappingListPassengerBaggageAllowanceMappingValue extends $dara.Model {
  /**
   * @remarks
   * The number of pieces of checked baggage
   * 
   * @example
   * 1
   */
  baggageAmount?: number;
  /**
   * @remarks
   * The weight of checked baggage
   * 
   * @example
   * 10
   */
  baggageWeight?: number;
  /**
   * @remarks
   * The unit of weight for checked baggage.
   * 
   * @example
   * KG
   */
  baggageWeightUnit?: string;
  /**
   * @remarks
   * Indicates whether this is the weight of all checked baggage
   * 
   * @example
   * true
   */
  isAllWeight?: boolean;
  /**
   * @remarks
   * The number of pieces of carry-on baggage
   * 
   * @example
   * 1
   */
  carryOnAmount?: number;
  /**
   * @remarks
   * The weight of carry-on baggage
   * 
   * @example
   * 5
   */
  carryOnWeight?: number;
  /**
   * @remarks
   * The unit of weight for carry-on baggage.
   * 
   * @example
   * KG
   */
  carryOnWeightUnit?: string;
  /**
   * @remarks
   * Indicates whether this is the weight of all carry-on baggage
   * 
   * @example
   * true
   */
  isAllCarryOnWeight?: boolean;
  /**
   * @remarks
   * The length limit for carry-on baggage in centimeters.
   * 
   * @example
   * 55
   */
  carryLength?: number;
  /**
   * @remarks
   * The width limit for carry-on baggage in centimeters.
   * 
   * @example
   * 40
   */
  carryWidth?: number;
  /**
   * @remarks
   * The height limit for carry-on baggage in centimeters.
   * 
   * @example
   * 20
   */
  carryHeight?: number;
  /**
   * @remarks
   * The sum of the length, width, and height limits for carry-on baggage in centimeters.
   * 
   * @example
   * 115
   */
  carrySumOfLengthWidthHeight?: number;
  /**
   * @remarks
   * The length limit for checked baggage in centimeters.
   * 
   * @example
   * 60
   */
  length?: number;
  /**
   * @remarks
   * The width limit for checked baggage in centimeters.
   * 
   * @example
   * 40
   */
  width?: number;
  /**
   * @remarks
   * The height limit for checked baggage in centimeters.
   * 
   * @example
   * 60
   */
  height?: number;
  /**
   * @remarks
   * The sum of the length, width, and height limits for checked baggage in centimeters.
   * 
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

