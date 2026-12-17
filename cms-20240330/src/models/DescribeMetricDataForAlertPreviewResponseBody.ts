// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeMetricDataForAlertPreviewResponseBodyMetricListPoints extends $dara.Model {
  /**
   * @remarks
   * The timestamp of the data point in seconds, returned as a string.
   * 
   * @example
   * 1790000007
   */
  t?: string;
  /**
   * @remarks
   * The value in string format.
   * 
   * @example
   * "0.8"
   */
  v?: string;
  static names(): { [key: string]: string } {
    return {
      t: 't',
      v: 'v',
    };
  }

  static types(): { [key: string]: any } {
    return {
      t: 'string',
      v: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMetricDataForAlertPreviewResponseBodyMetricList extends $dara.Model {
  /**
   * @remarks
   * The set of labels.
   * 
   * @example
   * {"gitUID":"25f8bb79a3a90eb06a9ac7fad0c7d380","platform":"github"}
   */
  labels?: { [key: string]: any };
  /**
   * @remarks
   * The list of data points.
   */
  points?: DescribeMetricDataForAlertPreviewResponseBodyMetricListPoints[];
  static names(): { [key: string]: string } {
    return {
      labels: 'labels',
      points: 'points',
    };
  }

  static types(): { [key: string]: any } {
    return {
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      points: { 'type': 'array', 'itemType': DescribeMetricDataForAlertPreviewResponseBodyMetricListPoints },
    };
  }

  validate() {
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    if(Array.isArray(this.points)) {
      $dara.Model.validateArray(this.points);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMetricDataForAlertPreviewResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of metric data, where each element represents a time series.
   */
  metricList?: DescribeMetricDataForAlertPreviewResponseBodyMetricList[];
  /**
   * @remarks
   * The response body of the preview action.
   * 
   * @example
   * {"seriesCount":0,"series":[],"totalSeriesCount":0,"truncated":false,"meta":{"aggregateMode":"none"}}
   */
  previewResult?: any;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0B9377D9-C56B-5C2E-A8A4-************
   */
  requestId?: string;
  /**
   * @remarks
   * The list of warnings returned by the preview query.
   */
  warnings?: string[];
  static names(): { [key: string]: string } {
    return {
      metricList: 'metricList',
      previewResult: 'previewResult',
      requestId: 'requestId',
      warnings: 'warnings',
    };
  }

  static types(): { [key: string]: any } {
    return {
      metricList: { 'type': 'array', 'itemType': DescribeMetricDataForAlertPreviewResponseBodyMetricList },
      previewResult: 'any',
      requestId: 'string',
      warnings: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.metricList)) {
      $dara.Model.validateArray(this.metricList);
    }
    if(Array.isArray(this.warnings)) {
      $dara.Model.validateArray(this.warnings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

