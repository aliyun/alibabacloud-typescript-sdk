// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValueRefundRuleAllUnusedList extends $dara.Model {
  /**
   * @remarks
   * The trip usage type to which the refund rule applies. Valid values: 0: entire trip unused; 1: partially unused.
   * 
   * @example
   * 0
   */
  type?: number;
  /**
   * @remarks
   * The unit of time: day/hour.
   * 
   * @example
   * hour
   */
  timeUnit?: string;
  /**
   * @remarks
   * The start time of the refund time range to which the refund rule applies. Unit: day/hour.
   * 
   * @example
   * 36
   */
  ruleStartTime?: number;
  /**
   * @remarks
   * The end time of the refund time range to which the refund rule applies. Unit: day/hour.
   * 
   * @example
   * 12
   */
  ruleEndTime?: number;
  /**
   * @remarks
   * Indicates whether the ticket can be refunded within X-Y hours (days) before departure.
   * 
   * @example
   * true
   */
  canRefund?: boolean;
  /**
   * @remarks
   * The refund handling fee within X-Y hours (days) before departure.
   * 
   * @example
   * 200
   */
  refundFee?: number;
  /**
   * @remarks
   * Indicates whether the full tax amount can be refunded within X-Y hours (days) before departure.
   * 
   * @example
   * true
   */
  canReturnAllTax?: boolean;
  /**
   * @remarks
   * The partially refundable tax amount within X-Y hours (days) before departure.
   * 
   * @example
   * 100
   */
  returnPartTaxFee?: number;
  static names(): { [key: string]: string } {
    return {
      type: 'type',
      timeUnit: 'time_unit',
      ruleStartTime: 'rule_start_time',
      ruleEndTime: 'rule_end_time',
      canRefund: 'can_refund',
      refundFee: 'refund_fee',
      canReturnAllTax: 'can_return_all_tax',
      returnPartTaxFee: 'return_part_tax_fee',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'number',
      timeUnit: 'string',
      ruleStartTime: 'number',
      ruleEndTime: 'number',
      canRefund: 'boolean',
      refundFee: 'number',
      canReturnAllTax: 'boolean',
      returnPartTaxFee: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValueRefundRulePartUnusedList extends $dara.Model {
  /**
   * @remarks
   * The trip usage type to which the refund rule applies. Valid values: 0: entire trip unused; 1: partially unused.
   * 
   * @example
   * 0
   */
  type?: number;
  /**
   * @remarks
   * The unit of time: day/hour.
   * 
   * @example
   * hour
   */
  timeUnit?: string;
  /**
   * @remarks
   * The start time of the refund time range to which the refund rule applies. Unit: day/hour.
   * 
   * @example
   * 36
   */
  ruleStartTime?: number;
  /**
   * @remarks
   * The end time of the refund time range to which the refund rule applies. Unit: day/hour.
   * 
   * @example
   * 12
   */
  ruleEndTime?: number;
  /**
   * @remarks
   * Indicates whether the ticket can be refunded within X-Y hours (days) before departure.
   * 
   * @example
   * true
   */
  canRefund?: boolean;
  /**
   * @remarks
   * The refund handling fee within X-Y hours (days) before departure.
   * 
   * @example
   * 200
   */
  refundFee?: number;
  /**
   * @remarks
   * Indicates whether the full tax amount can be refunded within X-Y hours (days) before departure.
   * 
   * @example
   * true
   */
  canReturnAllTax?: boolean;
  /**
   * @remarks
   * The partially refundable tax amount within X-Y hours (days) before departure.
   * 
   * @example
   * 100
   */
  returnPartTaxFee?: number;
  static names(): { [key: string]: string } {
    return {
      type: 'type',
      timeUnit: 'time_unit',
      ruleStartTime: 'rule_start_time',
      ruleEndTime: 'rule_end_time',
      canRefund: 'can_refund',
      refundFee: 'refund_fee',
      canReturnAllTax: 'can_return_all_tax',
      returnPartTaxFee: 'return_part_tax_fee',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'number',
      timeUnit: 'string',
      ruleStartTime: 'number',
      ruleEndTime: 'number',
      canRefund: 'boolean',
      refundFee: 'number',
      canReturnAllTax: 'boolean',
      returnPartTaxFee: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValueChangeRuleInUnusedList extends $dara.Model {
  /**
   * @remarks
   * The trip usage type to which the change rule applies. Valid values: 2: outbound trip unused; 3: return trip unused.
   * 
   * @example
   * 2
   */
  type?: number;
  /**
   * @remarks
   * The unit of time: day/hour.
   * 
   * @example
   * hour
   */
  timeUnit?: string;
  /**
   * @remarks
   * The start time of the refund time range to which the refund rule applies. Unit: day/hour.
   * 
   * @example
   * 36
   */
  ruleStartTime?: number;
  /**
   * @remarks
   * The end time of the refund time range to which the refund rule applies. Unit: day/hour.
   * 
   * @example
   * 12
   */
  ruleEndTime?: number;
  /**
   * @remarks
   * Indicates whether the ticket can be changed within X-Y hours (days) before departure.
   * 
   * @example
   * true
   */
  canChange?: boolean;
  /**
   * @remarks
   * The change fee within X-Y hours (days) before departure.
   * 
   * @example
   * 100
   */
  changeFee?: number;
  static names(): { [key: string]: string } {
    return {
      type: 'type',
      timeUnit: 'time_unit',
      ruleStartTime: 'rule_start_time',
      ruleEndTime: 'rule_end_time',
      canChange: 'can_change',
      changeFee: 'change_fee',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'number',
      timeUnit: 'string',
      ruleStartTime: 'number',
      ruleEndTime: 'number',
      canChange: 'boolean',
      changeFee: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValueChangeRuleOutUnusedList extends $dara.Model {
  /**
   * @remarks
   * The trip usage type to which the change rule applies. Valid values: 2: outbound trip unused; 3: return trip unused.
   * 
   * @example
   * 2
   */
  type?: number;
  /**
   * @remarks
   * The unit of time: day/hour.
   * 
   * @example
   * hour
   */
  timeUnit?: string;
  /**
   * @remarks
   * The start time of the refund time range to which the refund rule applies. Unit: day/hour.
   * 
   * @example
   * 36
   */
  ruleStartTime?: number;
  /**
   * @remarks
   * The end time of the refund time range to which the refund rule applies. Unit: day/hour.
   * 
   * @example
   * 12
   */
  ruleEndTime?: number;
  /**
   * @remarks
   * Indicates whether the ticket can be changed within X-Y hours (days) before departure.
   * 
   * @example
   * true
   */
  canChange?: boolean;
  /**
   * @remarks
   * The change fee within X-Y hours (days) before departure.
   * 
   * @example
   * 100
   */
  changeFee?: number;
  static names(): { [key: string]: string } {
    return {
      type: 'type',
      timeUnit: 'time_unit',
      ruleStartTime: 'rule_start_time',
      ruleEndTime: 'rule_end_time',
      canChange: 'can_change',
      changeFee: 'change_fee',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'number',
      timeUnit: 'string',
      ruleStartTime: 'number',
      ruleEndTime: 'number',
      canChange: 'boolean',
      changeFee: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValue extends $dara.Model {
  /**
   * @remarks
   * The refund rules for the entirely unused trip.
   */
  refundRuleAllUnusedList?: DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValueRefundRuleAllUnusedList[];
  /**
   * @remarks
   * The refund rules for the partially unused trip.
   */
  refundRulePartUnusedList?: DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValueRefundRulePartUnusedList[];
  /**
   * @remarks
   * The change rules for the unused return trip.
   */
  changeRuleInUnusedList?: DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValueChangeRuleInUnusedList[];
  /**
   * @remarks
   * The change rules for the unused outbound trip.
   */
  changeRuleOutUnusedList?: DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValueChangeRuleOutUnusedList[];
  static names(): { [key: string]: string } {
    return {
      refundRuleAllUnusedList: 'refund_rule_all_unused_list',
      refundRulePartUnusedList: 'refund_rule_part_unused_list',
      changeRuleInUnusedList: 'change_rule_in_unused_list',
      changeRuleOutUnusedList: 'change_rule_out_unused_list',
    };
  }

  static types(): { [key: string]: any } {
    return {
      refundRuleAllUnusedList: { 'type': 'array', 'itemType': DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValueRefundRuleAllUnusedList },
      refundRulePartUnusedList: { 'type': 'array', 'itemType': DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValueRefundRulePartUnusedList },
      changeRuleInUnusedList: { 'type': 'array', 'itemType': DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValueChangeRuleInUnusedList },
      changeRuleOutUnusedList: { 'type': 'array', 'itemType': DataSolutionSegmentRefundChangeRuleMappingListRefundChangeRuleMapValueChangeRuleOutUnusedList },
    };
  }

  validate() {
    if(Array.isArray(this.refundRuleAllUnusedList)) {
      $dara.Model.validateArray(this.refundRuleAllUnusedList);
    }
    if(Array.isArray(this.refundRulePartUnusedList)) {
      $dara.Model.validateArray(this.refundRulePartUnusedList);
    }
    if(Array.isArray(this.changeRuleInUnusedList)) {
      $dara.Model.validateArray(this.changeRuleInUnusedList);
    }
    if(Array.isArray(this.changeRuleOutUnusedList)) {
      $dara.Model.validateArray(this.changeRuleOutUnusedList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

