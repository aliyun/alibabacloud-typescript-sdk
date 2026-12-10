// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeMetricMetaListRequest extends $dara.Model {
  /**
   * @remarks
   * Filters resources by tag. The value is a JSON string.
   * 
   * Format: `[{"name":"Tag key","value":"Tag value"},{"name":"Tag key","value":"Tag value"}]`. The following tags are supported: 
   * 
   * - metricCategory: the category of the metric.  
   * - alertEnable: specifies whether alerts are enabled.  
   * - alertUnit: the recommended alert unit. 
   * - unitFactor: the unit conversion factor.  
   * - minAlertPeriod: the minimum alert period.  
   * - productCategory: the category of the service.
   * 
   * @example
   * [{"name":"productCategory","value":"kvstore_old"}]
   */
  labels?: string;
  /**
   * @remarks
   * The name of the metric. For more details, see [Cloud service monitoring metrics](https://help.aliyun.com/document_detail/163515.html).
   * 
   * @example
   * CPUUtilization
   */
  metricName?: string;
  /**
   * @remarks
   * The namespace of the Alibaba Cloud service.
   * 
   * For more information about the namespaces of Alibaba Cloud services, see [Cloud service monitoring metrics](https://help.aliyun.com/document_detail/163515.html).
   * 
   * @example
   * acs_kvstore
   */
  namespace?: string;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 30.
   * 
   * @example
   * 30
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      labels: 'Labels',
      metricName: 'MetricName',
      namespace: 'Namespace',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      labels: 'string',
      metricName: 'string',
      namespace: 'string',
      pageNumber: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

