// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ClientNodeConfiguration } from "./ClientNodeConfiguration";
import { ElasticDataNodeConfiguration } from "./ElasticDataNodeConfiguration";
import { IndexNodeConfiguration } from "./IndexNodeConfiguration";
import { KibanaNodeConfiguration } from "./KibanaNodeConfiguration";
import { MasterNodeConfiguration } from "./MasterNodeConfiguration";
import { NetworkConfig } from "./NetworkConfig";
import { NodeSpec } from "./NodeSpec";
import { PaymentInfo } from "./PaymentInfo";
import { SearchNodeConfiguration } from "./SearchNodeConfiguration";
import { WarmNodeConfiguration } from "./WarmNodeConfiguration";


export class CreateInstanceRequestTags extends $dara.Model {
  /**
   * @remarks
   * The key of the tag.
   * 
   * @example
   * KeyTest
   */
  tagKey?: string;
  /**
   * @remarks
   * The value of the tag.
   * 
   * @example
   * KeyValue
   */
  tagValue?: string;
  static names(): { [key: string]: string } {
    return {
      tagKey: 'tagKey',
      tagValue: 'tagValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tagKey: 'string',
      tagValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration of the client node.
   */
  clientNodeConfiguration?: ClientNodeConfiguration;
  /**
   * @remarks
   * The name of the instance.
   * 
   * @example
   * es
   */
  description?: string;
  /**
   * @remarks
   * The configuration of the elastic node.
   */
  elasticDataNodeConfiguration?: ElasticDataNodeConfiguration;
  /**
   * @remarks
   * The access password of the instance. The password must be 8 to 32 characters in length and contain at least three of the following character types: uppercase letters, lowercase letters, digits, and special characters. Special characters include !@#$%^&*()_+-=.
   * 
   * This parameter is required.
   * 
   * @example
   * Es_password
   */
  esAdminPassword?: string;
  /**
   * @remarks
   * The version of the instance. Valid values:
   * - 8.5.1_with_X-Pack
   * - 7.10_with_X-Pack
   * - 6.7_with_X-Pack
   * - 7.7_with_X-Pack
   * - 6.8_with_X-Pack
   * - 6.3_with_X-Pack
   * - 5.6_with_X-Pack
   * - 5.5.3_with_X-Pack
   * 
   * > The preceding versions may not include all versions supported by Elasticsearch instances. To view the actually supported versions, call the [GetRegionConfiguration](https://help.aliyun.com/document_detail/254099.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 5.5.3_with_X-Pack
   */
  esVersion?: string;
  /**
   * @remarks
   * The configuration of the index node. This parameter is supported only for instances that use the AI engine.
   */
  indexNodeConfiguration?: IndexNodeConfiguration;
  /**
   * @remarks
   * The edition type. Valid values:
   * - x-pack: creates a Commercial Edition instance or an Advanced Edition instance with Indexing Service and OpenStore disabled.
   * - IS: creates an Advanced Edition instance with Indexing Service or OpenStore enabled.
   * 
   * @example
   * advanced
   */
  instanceCategory?: string;
  /**
   * @remarks
   * The configuration of the Kibana node.
   * 
   * > We strongly recommend that you enable the Kibana node.
   */
  kibanaConfiguration?: KibanaNodeConfiguration;
  /**
   * @remarks
   * The configuration of the dedicated master node.
   * > In the China (Beijing), China (Shanghai), China (Hangzhou), and China (Shenzhen) regions, when you call the createInstance operation to create an instance with a next-generation cloud disk-based dedicated master node, you must specify the instance family with the `.new` suffix, such as elasticsearch.sn1ne.large.new.
   */
  masterConfiguration?: MasterNodeConfiguration;
  /**
   * @remarks
   * The network configuration.
   * 
   * > You cannot specify an IP address whitelist when creating an instance.
   * 
   * This parameter is required.
   */
  networkConfig?: NetworkConfig;
  /**
   * @remarks
   * The number of data nodes. Valid values: 2 to 50.
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  nodeAmount?: number;
  /**
   * @remarks
   * The configuration of the data node.
   * 
   * > In the China (Beijing), China (Shanghai), China (Hangzhou), and China (Shenzhen) regions, when you call the createInstance operation to create an instance with a next-generation cloud disk-based data node, you must specify the instance family with the `.new` suffix, such as elasticsearch.sn1ne.large.new.
   */
  nodeSpec?: NodeSpec;
  /**
   * @remarks
   * The billing details of the subscription instance. This parameter is required when you create a subscription instance.
   */
  paymentInfo?: PaymentInfo;
  /**
   * @remarks
   * The billing method. Valid values:
   * 
   * - postpaid: pay-as-you-go billing method
   * - prepaid: subscription
   * 
   * @example
   * postpaid
   */
  paymentType?: string;
  /**
   * @remarks
   * The ID of the resource group to which the instance belongs.
   * 
   * @example
   * rg-aekzu7tsu4n****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The configuration of the search node. This parameter is supported only for instances that use the AI engine.
   */
  searchNodeConfiguration?: SearchNodeConfiguration;
  /**
   * @remarks
   * The instance label group.
   */
  tags?: CreateInstanceRequestTags[];
  /**
   * @remarks
   * The configuration of the warm data node.
   */
  warmNodeConfiguration?: WarmNodeConfiguration;
  /**
   * @remarks
   * The number of zones for the instance. Valid values: 1, 2, and 3. Default value: 1.
   * 
   * @example
   * 2
   */
  zoneCount?: number;
  /**
   * @remarks
   * Ensures the idempotence of the request. The value is generated by the client and must be unique across different requests. The value can be up to 64 ASCII characters in length.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B3FF****
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      clientNodeConfiguration: 'clientNodeConfiguration',
      description: 'description',
      elasticDataNodeConfiguration: 'elasticDataNodeConfiguration',
      esAdminPassword: 'esAdminPassword',
      esVersion: 'esVersion',
      indexNodeConfiguration: 'indexNodeConfiguration',
      instanceCategory: 'instanceCategory',
      kibanaConfiguration: 'kibanaConfiguration',
      masterConfiguration: 'masterConfiguration',
      networkConfig: 'networkConfig',
      nodeAmount: 'nodeAmount',
      nodeSpec: 'nodeSpec',
      paymentInfo: 'paymentInfo',
      paymentType: 'paymentType',
      resourceGroupId: 'resourceGroupId',
      searchNodeConfiguration: 'searchNodeConfiguration',
      tags: 'tags',
      warmNodeConfiguration: 'warmNodeConfiguration',
      zoneCount: 'zoneCount',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientNodeConfiguration: ClientNodeConfiguration,
      description: 'string',
      elasticDataNodeConfiguration: ElasticDataNodeConfiguration,
      esAdminPassword: 'string',
      esVersion: 'string',
      indexNodeConfiguration: IndexNodeConfiguration,
      instanceCategory: 'string',
      kibanaConfiguration: KibanaNodeConfiguration,
      masterConfiguration: MasterNodeConfiguration,
      networkConfig: NetworkConfig,
      nodeAmount: 'number',
      nodeSpec: NodeSpec,
      paymentInfo: PaymentInfo,
      paymentType: 'string',
      resourceGroupId: 'string',
      searchNodeConfiguration: SearchNodeConfiguration,
      tags: { 'type': 'array', 'itemType': CreateInstanceRequestTags },
      warmNodeConfiguration: WarmNodeConfiguration,
      zoneCount: 'number',
      clientToken: 'string',
    };
  }

  validate() {
    if(this.clientNodeConfiguration && typeof (this.clientNodeConfiguration as any).validate === 'function') {
      (this.clientNodeConfiguration as any).validate();
    }
    if(this.elasticDataNodeConfiguration && typeof (this.elasticDataNodeConfiguration as any).validate === 'function') {
      (this.elasticDataNodeConfiguration as any).validate();
    }
    if(this.indexNodeConfiguration && typeof (this.indexNodeConfiguration as any).validate === 'function') {
      (this.indexNodeConfiguration as any).validate();
    }
    if(this.kibanaConfiguration && typeof (this.kibanaConfiguration as any).validate === 'function') {
      (this.kibanaConfiguration as any).validate();
    }
    if(this.masterConfiguration && typeof (this.masterConfiguration as any).validate === 'function') {
      (this.masterConfiguration as any).validate();
    }
    if(this.networkConfig && typeof (this.networkConfig as any).validate === 'function') {
      (this.networkConfig as any).validate();
    }
    if(this.nodeSpec && typeof (this.nodeSpec as any).validate === 'function') {
      (this.nodeSpec as any).validate();
    }
    if(this.paymentInfo && typeof (this.paymentInfo as any).validate === 'function') {
      (this.paymentInfo as any).validate();
    }
    if(this.searchNodeConfiguration && typeof (this.searchNodeConfiguration as any).validate === 'function') {
      (this.searchNodeConfiguration as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(this.warmNodeConfiguration && typeof (this.warmNodeConfiguration as any).validate === 'function') {
      (this.warmNodeConfiguration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

