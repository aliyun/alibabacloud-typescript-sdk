// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateHybridMonitorNamespaceRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the metric repository.
   * 
   * @example
   * Metric repository for Alibaba Cloud services
   */
  description?: string;
  /**
   * @remarks
   * The name of the metric repository.
   * 
   * Format: The name can contain only lowercase letters, digits, and hyphens (-).
   * 
   * This parameter is required.
   * 
   * @example
   * aliyun
   */
  namespace?: string;
  /**
   * @remarks
   * The region where the monitoring data is stored.
   * 
   * @example
   * cn-hangzhou
   */
  namespaceRegion?: string;
  /**
   * @remarks
   * The storage solution for monitoring data. Valid values:
   * 
   * - aliyun_prometheus: Monitoring data is stored in the Prometheus service.
   * 
   * > For more information about storage solutions for monitoring data, see [Storage solutions for monitoring data in Hybrid Cloud Monitoring](https://help.aliyun.com/document_detail/2594921.html).
   * 
   * @example
   * aliyun_prometheus
   */
  namespaceType?: string;
  regionId?: string;
  /**
   * @remarks
   * The data storage duration. Valid values:
   * 
   * - cms.s1.large: Data is stored for 15 days.
   * - cms.s1.xlarge: Data is stored for 32 days.
   * - cms.s1.2xlarge: Data is stored for 63 days.
   * - cms.s1.3xlarge (default): Data is stored for 93 days.
   * - cms.s1.6xlarge: Data is stored for 185 days.
   * - cms.s1.12xlarge: Data is stored for 376 days.
   * 
   * For the prices of different storage duration specifications, see the **Price list** in [dashboard](https://help.aliyun.com/document_detail/223532.html).
   * 
   * @example
   * cms.s1.3xlarge
   */
  spec?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      namespace: 'Namespace',
      namespaceRegion: 'NamespaceRegion',
      namespaceType: 'NamespaceType',
      regionId: 'RegionId',
      spec: 'Spec',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      namespace: 'string',
      namespaceRegion: 'string',
      namespaceType: 'string',
      regionId: 'string',
      spec: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

