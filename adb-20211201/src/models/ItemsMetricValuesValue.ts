// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ItemsMetricValuesValueTime2 extends $dara.Model {
  /**
   * @remarks
   * The sum of metric values for valid query minute buckets in Time 2. The unit is determined by MetricCode: times for QUERY_COUNT, seconds for CPU_COST, and GB for SHUFFLE_SIZE, PEAK_MEMORY, and SCAN_SIZE (calculated as 1 GB = 1024³ bytes).
   * 
   * @example
   * 180
   */
  sumValue?: number;
  /**
   * @remarks
   * The display string for the Time 2 sum, including the unit.
   * 
   * @example
   * 180s
   */
  sumDisplayValue?: string;
  /**
   * @remarks
   * The average value of valid query minute buckets in Time 2, calculated by dividing the sum by the number of minute buckets that contain queries for this pattern. The unit is determined by MetricCode: times for QUERY_COUNT, seconds for CPU_COST, and GB for SHUFFLE_SIZE, PEAK_MEMORY, and SCAN_SIZE (calculated as 1 GB = 1024³ bytes).
   * 
   * @example
   * 3
   */
  avgValue?: number;
  /**
   * @remarks
   * The display string for the average value of valid query minute buckets in Time 2, including the unit.
   * 
   * @example
   * 3s
   */
  avgDisplayValue?: string;
  /**
   * @remarks
   * The maximum metric value of a single minute bucket in Time 2. The unit is determined by MetricCode: times for QUERY_COUNT, seconds for CPU_COST, and GB for SHUFFLE_SIZE, PEAK_MEMORY, and SCAN_SIZE (calculated as 1 GB = 1024³ bytes).
   * 
   * @example
   * 9
   */
  maxValue?: number;
  /**
   * @remarks
   * The display string for the peak value of a single minute bucket in Time 2, including the unit.
   * 
   * @example
   * 9s
   */
  maxDisplayValue?: string;
  /**
   * @remarks
   * The percentage of the Time 2 sum for this pattern in the total sum of the unfiltered result set for the current report and dimension. A value of 10 indicates 10%.
   * 
   * @example
   * 10
   */
  sumRatioPercent?: number;
  /**
   * @remarks
   * The percentage of the Time 2 average value for this pattern in the sum of the average values of all patterns before filtering for the current report and dimension. A value of 10 indicates 10%.
   * 
   * @example
   * 10
   */
  avgRatioPercent?: number;
  static names(): { [key: string]: string } {
    return {
      sumValue: 'SumValue',
      sumDisplayValue: 'SumDisplayValue',
      avgValue: 'AvgValue',
      avgDisplayValue: 'AvgDisplayValue',
      maxValue: 'MaxValue',
      maxDisplayValue: 'MaxDisplayValue',
      sumRatioPercent: 'SumRatioPercent',
      avgRatioPercent: 'AvgRatioPercent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sumValue: 'number',
      sumDisplayValue: 'string',
      avgValue: 'number',
      avgDisplayValue: 'string',
      maxValue: 'number',
      maxDisplayValue: 'string',
      sumRatioPercent: 'number',
      avgRatioPercent: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ItemsMetricValuesValueAvg extends $dara.Model {
  /**
   * @remarks
   * The change rate of the average value of valid query minute buckets, calculated as (Time 2 value - Time 1 value) / Time 1 value × 100. A value of 200 indicates a 200% increase. If the Time 1 value is 0, a finite change rate cannot be calculated. In this case, this field may not be returned and should not be considered as 0%.
   * 
   * @example
   * 200
   */
  changeRatePercent?: number;
  /**
   * @remarks
   * The average value of valid query minute buckets in Time 1. The unit is determined by MetricCode: times for QUERY_COUNT, seconds for CPU_COST, and GB for SHUFFLE_SIZE, PEAK_MEMORY, and SCAN_SIZE (calculated as 1 GB = 1024³ bytes).
   * 
   * @example
   * 1
   */
  time1Value?: number;
  /**
   * @remarks
   * The display string for the average value of valid query minute buckets in Time 1, including the unit.
   * 
   * @example
   * 1s
   */
  time1DisplayValue?: string;
  /**
   * @remarks
   * The percentage of the Time 1 average value of valid query minute buckets for this pattern in the sum of the corresponding statistical values of all results before filtering for the current report and dimension. A value of 10 indicates 10%.
   * 
   * @example
   * 10
   */
  time1RatioPercent?: number;
  /**
   * @remarks
   * The average value of valid query minute buckets in Time 2. The unit is determined by MetricCode: times for QUERY_COUNT, seconds for CPU_COST, and GB for SHUFFLE_SIZE, PEAK_MEMORY, and SCAN_SIZE (calculated as 1 GB = 1024³ bytes).
   * 
   * @example
   * 3
   */
  time2Value?: number;
  /**
   * @remarks
   * The display string for the average value of valid query minute buckets in Time 2, including the unit.
   * 
   * @example
   * 3s
   */
  time2DisplayValue?: string;
  /**
   * @remarks
   * The percentage of the Time 2 average value of valid query minute buckets for this pattern in the sum of the corresponding statistical values of all results before filtering for the current report and dimension. A value of 10 indicates 10%.
   * 
   * @example
   * 10
   */
  time2RatioPercent?: number;
  static names(): { [key: string]: string } {
    return {
      changeRatePercent: 'ChangeRatePercent',
      time1Value: 'Time1Value',
      time1DisplayValue: 'Time1DisplayValue',
      time1RatioPercent: 'Time1RatioPercent',
      time2Value: 'Time2Value',
      time2DisplayValue: 'Time2DisplayValue',
      time2RatioPercent: 'Time2RatioPercent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changeRatePercent: 'number',
      time1Value: 'number',
      time1DisplayValue: 'string',
      time1RatioPercent: 'number',
      time2Value: 'number',
      time2DisplayValue: 'string',
      time2RatioPercent: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ItemsMetricValuesValueSum extends $dara.Model {
  /**
   * @remarks
   * The change rate of the sum of metric values for valid query minute buckets, calculated as (Time 2 value - Time 1 value) / Time 1 value × 100. A value of 200 indicates a 200% increase. If the Time 1 value is 0, a finite change rate cannot be calculated. In this case, this field may not be returned and should not be considered as 0%.
   * 
   * @example
   * 200
   */
  changeRatePercent?: number;
  /**
   * @remarks
   * The sum of metric values for valid query minute buckets in Time 1. The unit is determined by MetricCode: times for QUERY_COUNT, seconds for CPU_COST, and GB for SHUFFLE_SIZE, PEAK_MEMORY, and SCAN_SIZE (calculated as 1 GB = 1024³ bytes).
   * 
   * @example
   * 60
   */
  time1Value?: number;
  /**
   * @remarks
   * The display string for the sum of metric values for valid query minute buckets in Time 1, including the unit.
   * 
   * @example
   * 60s
   */
  time1DisplayValue?: string;
  /**
   * @remarks
   * The percentage of the Time 1 sum of metric values for valid query minute buckets for this pattern in the sum of the corresponding statistical values of all results before filtering for the current report and dimension. A value of 10 indicates 10%.
   * 
   * @example
   * 10
   */
  time1RatioPercent?: number;
  /**
   * @remarks
   * The sum of metric values for valid query minute buckets in Time 2. The unit is determined by MetricCode: times for QUERY_COUNT, seconds for CPU_COST, and GB for SHUFFLE_SIZE, PEAK_MEMORY, and SCAN_SIZE (calculated as 1 GB = 1024³ bytes).
   * 
   * @example
   * 180
   */
  time2Value?: number;
  /**
   * @remarks
   * The display string for the sum of metric values for valid query minute buckets in Time 2, including the unit.
   * 
   * @example
   * 180s
   */
  time2DisplayValue?: string;
  /**
   * @remarks
   * The percentage of the Time 2 sum of metric values for valid query minute buckets for this pattern in the sum of the corresponding statistical values of all results before filtering for the current report and dimension. A value of 10 indicates 10%.
   * 
   * @example
   * 10
   */
  time2RatioPercent?: number;
  static names(): { [key: string]: string } {
    return {
      changeRatePercent: 'ChangeRatePercent',
      time1Value: 'Time1Value',
      time1DisplayValue: 'Time1DisplayValue',
      time1RatioPercent: 'Time1RatioPercent',
      time2Value: 'Time2Value',
      time2DisplayValue: 'Time2DisplayValue',
      time2RatioPercent: 'Time2RatioPercent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changeRatePercent: 'number',
      time1Value: 'number',
      time1DisplayValue: 'string',
      time1RatioPercent: 'number',
      time2Value: 'number',
      time2DisplayValue: 'string',
      time2RatioPercent: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ItemsMetricValuesValueMax extends $dara.Model {
  /**
   * @remarks
   * The change rate of the peak value of a single minute bucket, calculated as (Time 2 value - Time 1 value) / Time 1 value × 100. A value of 200 indicates a 200% increase. If the Time 1 value is 0, a finite change rate cannot be calculated. In this case, this field may not be returned and should not be considered as 0%.
   * 
   * @example
   * 200
   */
  changeRatePercent?: number;
  /**
   * @remarks
   * The peak value of a single minute bucket in Time 1. The unit is determined by MetricCode: times for QUERY_COUNT, seconds for CPU_COST, and GB for SHUFFLE_SIZE, PEAK_MEMORY, and SCAN_SIZE (calculated as 1 GB = 1024³ bytes).
   * 
   * @example
   * 3
   */
  time1Value?: number;
  /**
   * @remarks
   * The display string for the peak value of a single minute bucket in Time 1, including the unit.
   * 
   * @example
   * 3s
   */
  time1DisplayValue?: string;
  /**
   * @remarks
   * The peak value of a single minute bucket in Time 2. The unit is determined by MetricCode: times for QUERY_COUNT, seconds for CPU_COST, and GB for SHUFFLE_SIZE, PEAK_MEMORY, and SCAN_SIZE (calculated as 1 GB = 1024³ bytes).
   * 
   * @example
   * 9
   */
  time2Value?: number;
  /**
   * @remarks
   * The display string for the peak value of a single minute bucket in Time 2, including the unit.
   * 
   * @example
   * 9s
   */
  time2DisplayValue?: string;
  static names(): { [key: string]: string } {
    return {
      changeRatePercent: 'ChangeRatePercent',
      time1Value: 'Time1Value',
      time1DisplayValue: 'Time1DisplayValue',
      time2Value: 'Time2Value',
      time2DisplayValue: 'Time2DisplayValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changeRatePercent: 'number',
      time1Value: 'number',
      time1DisplayValue: 'string',
      time2Value: 'number',
      time2DisplayValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ItemsMetricValuesValue extends $dara.Model {
  /**
   * @remarks
   * The primary metric code, which is consistent with the key of MetricValues and the MetricType request parameter. Valid values:
   * 
   * - QUERY_COUNT: The number of query executions.
   * - CPU_COST: The CPU consumption.
   * - SHUFFLE_SIZE: The shuffle data volume.
   * - PEAK_MEMORY: The peak memory consumption.
   * - SCAN_SIZE: The scan data volume.
   * 
   * @example
   * CPU_COST
   */
  metricCode?: string;
  /**
   * @remarks
   * The primary metric name. The mappings are as follows:
   * 
   * - QUERY_COUNT: QueryCount.
   * - CPU_COST: OperatorCost.
   * - SHUFFLE_SIZE: ShuffleSize.
   * - PEAK_MEMORY: PeakMemory.
   * - SCAN_SIZE: ScanSize.
   * 
   * @example
   * OperatorCost
   */
  metricName?: string;
  /**
   * @remarks
   * Indicates whether the metric is the primary metric for the current analysis dimension. Currently, true is returned.
   * 
   * @example
   * true
   */
  primary?: boolean;
  /**
   * @remarks
   * The Time 2 aggregation result for NEW reports. Returned only in NEW reports.
   */
  time2?: ItemsMetricValuesValueTime2;
  /**
   * @remarks
   * The dual-window comparison of the average value of valid query minute buckets for CHANGED reports. Returned only in CHANGED reports.
   */
  avg?: ItemsMetricValuesValueAvg;
  /**
   * @remarks
   * The dual-window comparison of the sum of metric values for valid query minute buckets for CHANGED reports. Returned only in CHANGED reports.
   */
  sum?: ItemsMetricValuesValueSum;
  /**
   * @remarks
   * The dual-window comparison of the peak value of a single minute bucket for CHANGED reports. Returned only in CHANGED reports.
   */
  max?: ItemsMetricValuesValueMax;
  static names(): { [key: string]: string } {
    return {
      metricCode: 'MetricCode',
      metricName: 'MetricName',
      primary: 'Primary',
      time2: 'Time2',
      avg: 'Avg',
      sum: 'Sum',
      max: 'Max',
    };
  }

  static types(): { [key: string]: any } {
    return {
      metricCode: 'string',
      metricName: 'string',
      primary: 'boolean',
      time2: ItemsMetricValuesValueTime2,
      avg: ItemsMetricValuesValueAvg,
      sum: ItemsMetricValuesValueSum,
      max: ItemsMetricValuesValueMax,
    };
  }

  validate() {
    if(this.time2 && typeof (this.time2 as any).validate === 'function') {
      (this.time2 as any).validate();
    }
    if(this.avg && typeof (this.avg as any).validate === 'function') {
      (this.avg as any).validate();
    }
    if(this.sum && typeof (this.sum as any).validate === 'function') {
      (this.sum as any).validate();
    }
    if(this.max && typeof (this.max as any).validate === 'function') {
      (this.max as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

