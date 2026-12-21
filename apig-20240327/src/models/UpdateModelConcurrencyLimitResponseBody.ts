// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateModelConcurrencyLimitResponseBodyDataConsumerGroups extends $dara.Model {
  /**
   * @remarks
   * The maximum number of concurrent requests for each member of the group using the model. This parameter is required when submitting rules for the group.
   * 
   * @example
   * 300
   */
  concurrency?: number;
  /**
   * @remarks
   * The consumer group ID. This parameter is required when submitting rules for the group.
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

export class UpdateModelConcurrencyLimitResponseBodyDataConsumers extends $dara.Model {
  /**
   * @remarks
   * The maximum number of concurrent requests for the consumer using the model.
   * 
   * This parameter is required.
   * 
   * @example
   * 300
   */
  concurrency?: number;
  /**
   * @remarks
   * The consumer ID.
   * 
   * This parameter is required.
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

export class UpdateModelConcurrencyLimitResponseBodyData extends $dara.Model {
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
   * The list of per-member limits for consumer groups. Members of the same group are counted independently.
   * 
   * @example
   * [{"consumerGroupId":"csg-example01","concurrency":300}]
   */
  consumerGroups?: UpdateModelConcurrencyLimitResponseBodyDataConsumerGroups[];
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
   * The list of configured consumer limits for the model.
   * 
   * @example
   * [{"consumerId":"cs-example01","concurrency":300}]
   */
  consumers?: UpdateModelConcurrencyLimitResponseBodyDataConsumers[];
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
   * The maximum number of concurrent requests shared by all consumers for the model within the instance.
   * 
   * @example
   * 1800
   */
  globalConcurrency?: number;
  /**
   * @remarks
   * The rule ID of the global limit for the model, which can be matched with the rule hits in the gateway throttling logs. This parameter is returned only when the global limit is configured.
   * 
   * @example
   * model-concurrency/gw-example01/msc-example01/global
   */
  globalRuleId?: string;
  /**
   * @remarks
   * The actual model card ID, which starts with mc- or msc-, or the logical model ID, which starts with vm-.
   * 
   * @example
   * msc-example01
   */
  modelId?: string;
  /**
   * @remarks
   * The saved version shared by the model TPM, RPM, and concurrency configurations. Pass this value as expectedRevision for subsequent modifications.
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
      consumerGroups: { 'type': 'array', 'itemType': UpdateModelConcurrencyLimitResponseBodyDataConsumerGroups },
      consumerRuleIds: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      consumers: { 'type': 'array', 'itemType': UpdateModelConcurrencyLimitResponseBodyDataConsumers },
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

export class UpdateModelConcurrencyLimitResponseBody extends $dara.Model {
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
   * The saved limits, version, and rule IDs of the current model.
   * 
   * @example
   * {"gatewayId":"gw-example01","modelId":"msc-example01","revision":1,"appliedRevision":1,"globalConcurrency":1800,"consumers":[{"consumerId":"cs-example01","concurrency":300}],"globalRuleId":"model-concurrency/gw-example01/msc-example01/global","consumerRuleIds":{"cs-example01":"model-concurrency/gw-example01/msc-example01/consumer/cs-example01"}}
   */
  data?: UpdateModelConcurrencyLimitResponseBodyData;
  /**
   * @remarks
   * The cause of the error. This parameter can be omitted if the request is successful.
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
      data: UpdateModelConcurrencyLimitResponseBodyData,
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

