// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpgradePrePayOrderShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The configurations of Confluent components.
   */
  confluentConfigShrink?: string;
  /**
   * @remarks
   * The disk capacity.
   * 
   * - The specified disk capacity must be greater than or equal to the current disk capacity of the instance.
   * 
   * - For the valid values, see [Billing](https://help.aliyun.com/document_detail/84737.html).
   * 
   * > If you upgrade a Confluent series instance, you do not need to specify this parameter. You must specify this parameter for subscription instances.
   * 
   * @example
   * 900
   */
  diskSize?: number;
  /**
   * @remarks
   * The Internet traffic.
   * 
   * - The specified Internet traffic must be greater than or equal to the current Internet traffic of the instance.
   * 
   * - For the valid values, see [Billing](https://help.aliyun.com/document_detail/84737.html).
   * 
   * > - If **EipModel** is set to **true**, **EipMax** must be greater than 0.
   * > - If **EipModel** is set to **false**, **EipMax** must be set to **0**.
   * 
   * @example
   * 3
   */
  eipMax?: number;
  /**
   * @remarks
   * Specifies whether to enable Internet access. Valid values:
   * 
   * - true: Enable Internet access.
   * 
   * - false: Disable Internet access.
   * 
   * > If you upgrade a Confluent series instance, you do not need to specify this parameter. You must specify this parameter for subscription instances.
   * 
   * @example
   * true
   */
  eipModel?: boolean;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * alikafka_post-cn-mp919o4v****
   */
  instanceId?: string;
  /**
   * @remarks
   * The peak traffic (not recommended).
   * 
   * - The specified peak traffic must be greater than or equal to the current peak traffic of the instance.
   * 
   * - You must specify either the peak traffic or the traffic specification. If you specify both, the traffic specification takes precedence. We recommend that you specify only the traffic specification.
   * 
   * - For the valid values, see [Billing](https://help.aliyun.com/document_detail/84737.html).
   * 
   * @example
   * 40
   */
  ioMax?: number;
  /**
   * @remarks
   * The traffic specification (recommended).
   * 
   * - The specified traffic specification must be greater than or equal to the current traffic specification of the instance.
   * 
   * - You must specify either the peak traffic or the traffic specification. If you specify both, the traffic specification takes precedence. We recommend that you specify only the traffic specification.
   * 
   * - For the valid values, see [Billing](https://help.aliyun.com/document_detail/84737.html).
   * 
   * > If you upgrade a Confluent series instance, you do not need to specify this parameter. You must specify this parameter for subscription instances.
   * 
   * @example
   * alikafka.hw.2xlarge
   */
  ioMaxSpec?: string;
  /**
   * @remarks
   * The billing method. Valid values:
   * 
   * - **0**: Subscription
   * 
   * - **4**: Subscription for Confluent series
   * 
   * @example
   * 4
   */
  paidType?: number;
  /**
   * @remarks
   * The number of partitions (recommended).
   * 
   * * You must specify either the number of partitions or the topic specification. We recommend that you specify only the number of partitions.
   * 
   * * If you specify both the number of partitions and the topic specification, the system verifies whether they are equivalent based on the legacy topic sales model. If they are not equivalent, the request fails. If they are equivalent, the purchase is based on the number of partitions.
   * 
   * * For the valid values, see [Billing](https://help.aliyun.com/document_detail/84737.html).
   * 
   * > If you upgrade a Confluent series instance, you do not need to specify this parameter. You must specify this parameter for subscription instances.
   * 
   * @example
   * 50
   */
  partitionNum?: number;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The edition type.
   * 
   * Valid values for ApsaraMQ for Kafka instances:
   * 
   * - **normal**: Standard Edition (High Write)
   * 
   * - **professional**: Professional Edition (High Write)
   * 
   * - **professionalForHighRead**: Professional Edition (High Read)
   * 
   * Valid values for Confluent instances:
   * 
   * - **professional**: Professional Edition
   * 
   * - **enterprise**: Enterprise Edition
   * 
   * You cannot downgrade an instance from Professional Edition to Standard Edition. For more information about the preceding edition types, see [Billing](https://help.aliyun.com/document_detail/84737.html).
   * 
   * @example
   * professional
   */
  specType?: string;
  /**
   * @remarks
   * The number of topics (not recommended).
   * 
   * - You must specify either the number of partitions or the topic specification. We recommend that you specify only the number of partitions.
   * 
   * - If you specify both the number of partitions and the topic specification, the system verifies whether they are equivalent based on the legacy topic sales model. If they are not equivalent, the request fails. If they are equivalent, the purchase is based on the number of partitions.
   * 
   * - The default value varies based on the traffic specification. If the number of topics exceeds the default value, you are charged extra fees.
   * 
   * - For the valid values, see [Billing](https://help.aliyun.com/document_detail/84737.html).
   * 
   * @example
   * 50
   */
  topicQuota?: number;
  static names(): { [key: string]: string } {
    return {
      confluentConfigShrink: 'ConfluentConfig',
      diskSize: 'DiskSize',
      eipMax: 'EipMax',
      eipModel: 'EipModel',
      instanceId: 'InstanceId',
      ioMax: 'IoMax',
      ioMaxSpec: 'IoMaxSpec',
      paidType: 'PaidType',
      partitionNum: 'PartitionNum',
      regionId: 'RegionId',
      specType: 'SpecType',
      topicQuota: 'TopicQuota',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confluentConfigShrink: 'string',
      diskSize: 'number',
      eipMax: 'number',
      eipModel: 'boolean',
      instanceId: 'string',
      ioMax: 'number',
      ioMaxSpec: 'string',
      paidType: 'number',
      partitionNum: 'number',
      regionId: 'string',
      specType: 'string',
      topicQuota: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

