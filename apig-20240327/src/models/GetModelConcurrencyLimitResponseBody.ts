// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetModelConcurrencyLimitResponseBodyDataConsumerGroups extends $dara.Model {
  /**
   * @remarks
   * The maximum number of concurrent requests for each member of the group using this model.
   * 
   * @example
   * 300
   */
  concurrency?: number;
  /**
   * @remarks
   * The ID of the consumer group.
   * 
   * @example
   * csg-example01
   */
  consumerGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      concurrency: 'concurrency',
      consumerGroupId: 'consumerGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      concurrency: 'number',
      consumerGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetModelConcurrencyLimitResponseBodyDataConsumers extends $dara.Model {
  /**
   * @remarks
   * The maximum number of concurrent requests for this consumer using this model.
   * 
   * @example
   * 300
   */
  concurrency?: number;
  /**
   * @remarks
   * The ID of the consumer.
   * 
   * @example
   * cs-example01
   */
  consumerId?: string;
  static names(): { [key: string]: string } {
    return {
      concurrency: 'concurrency',
      consumerId: 'consumerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      concurrency: 'number',
      consumerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetModelConcurrencyLimitResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The configuration version that was most recently delivered to the control plane successfully.
   * 
   * @example
   * 1
   */
  appliedRevision?: number;
  /**
   * @remarks
   * The mapping from consumer group IDs to model throttling rule IDs.
   * 
   * @example
   * {"csg-example01":"model-concurrency/gw-example01/msc-example01/consumer-group/csg-example01"}
   */
  consumerGroupRuleIds?: { [key: string]: string };
  /**
   * @remarks
   * The list of per-member quotas for consumer groups. Members of the same group are counted independently.
   * 
   * @example
   * [{"consumerGroupId":"csg-example01","concurrency":300}]
   */
  consumerGroups?: GetModelConcurrencyLimitResponseBodyDataConsumerGroups[];
  /**
   * @remarks
   * The mapping from consumer IDs to model throttling rule IDs.
   * 
   * @example
   * {"cs-example01":"model-concurrency/gw-example01/msc-example01/consumer/cs-example01"}
   */
  consumerRuleIds?: { [key: string]: string };
  /**
   * @remarks
   * The list of configured consumer quotas for this model.
   * 
   * @example
   * [{"consumerId":"cs-example01","concurrency":300}]
   */
  consumers?: GetModelConcurrencyLimitResponseBodyDataConsumers[];
  /**
   * @remarks
   * The instance ID of the dedicated AI gateway.
   * 
   * @example
   * gw-example01
   */
  gatewayId?: string;
  /**
   * @remarks
   * The maximum number of concurrent requests shared by all consumers for this model within the instance.
   * 
   * @example
   * 1800
   */
  globalConcurrency?: number;
  /**
   * @remarks
   * The rule ID for the global quota of the model, which can be matched with the rule hits in the gateway throttling logs. This field is returned only when the global quota is configured.
   * 
   * @example
   * model-concurrency/gw-example01/msc-example01/global
   */
  globalRuleId?: string;
  /**
   * @remarks
   * The actual model card ID (starting with mc- or msc-) or the logical model ID (starting with vm-).
   * 
   * @example
   * msc-example01
   */
  modelId?: string;
  /**
   * @remarks
   * The saved version shared by the TPM, RPM, and concurrency configurations of the model. Pass this value as expectedRevision for subsequent modifications.
   * 
   * @example
   * 1
   */
  revision?: number;
  static names(): { [key: string]: string } {
    return {
      appliedRevision: 'appliedRevision',
      consumerGroupRuleIds: 'consumerGroupRuleIds',
      consumerGroups: 'consumerGroups',
      consumerRuleIds: 'consumerRuleIds',
      consumers: 'consumers',
      gatewayId: 'gatewayId',
      globalConcurrency: 'globalConcurrency',
      globalRuleId: 'globalRuleId',
      modelId: 'modelId',
      revision: 'revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appliedRevision: 'number',
      consumerGroupRuleIds: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      consumerGroups: { 'type': 'array', 'itemType': GetModelConcurrencyLimitResponseBodyDataConsumerGroups },
      consumerRuleIds: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      consumers: { 'type': 'array', 'itemType': GetModelConcurrencyLimitResponseBodyDataConsumers },
      gatewayId: 'string',
      globalConcurrency: 'number',
      globalRuleId: 'string',
      modelId: 'string',
      revision: 'number',
    };
  }

  validate() {
    if(this.consumerGroupRuleIds) {
      $dara.Model.validateMap(this.consumerGroupRuleIds);
    }
    if(Array.isArray(this.consumerGroups)) {
      $dara.Model.validateArray(this.consumerGroups);
    }
    if(this.consumerRuleIds) {
      $dara.Model.validateMap(this.consumerRuleIds);
    }
    if(Array.isArray(this.consumers)) {
      $dara.Model.validateArray(this.consumers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetModelConcurrencyLimitResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. The value is Ok if the request is successful.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The saved quotas, versions, and rule IDs for the current model.
   * 
   * @example
   * {"gatewayId":"gw-example01","modelId":"msc-example01","revision":1,"appliedRevision":1,"globalConcurrency":1800,"consumers":[{"consumerId":"cs-example01","concurrency":300}],"globalRuleId":"model-concurrency/gw-example01/msc-example01/global","consumerRuleIds":{"cs-example01":"model-concurrency/gw-example01/msc-example01/consumer/cs-example01"}}
   */
  data?: GetModelConcurrencyLimitResponseBodyData;
  /**
   * @remarks
   * The cause of the error. This field can be omitted if the request is successful.
   * 
   * @example
   * The specified gateway does not exist.
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used for troubleshooting.
   * 
   * @example
   * 7A35E9B2-4C16-4E90-8A71-24F3BB508C01
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetModelConcurrencyLimitResponseBodyData,
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

