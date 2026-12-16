// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateModelTokenRateLimitResponseBodyDataConsumerGroups extends $dara.Model {
  /**
   * @remarks
   * The ID of the API consumer group. This parameter is required when submitting rules for this group.
   * 
   * @example
   * csg-example01
   */
  consumerGroupId?: string;
  /**
   * @remarks
   * The tokens per minute (TPM) limit for each member of the group using this model. This parameter is required when submitting rules for this group.
   * 
   * @example
   * 300
   */
  tpm?: number;
  static names(): { [key: string]: string } {
    return {
      consumerGroupId: 'consumerGroupId',
      tpm: 'tpm',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerGroupId: 'string',
      tpm: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateModelTokenRateLimitResponseBodyDataConsumers extends $dara.Model {
  /**
   * @remarks
   * The ID of the API consumer.
   * 
   * This parameter is required.
   * 
   * @example
   * cs-example01
   */
  consumerId?: string;
  /**
   * @remarks
   * The tokens per minute (TPM) limit for the API consumer using this model.
   * 
   * This parameter is required.
   * 
   * @example
   * 300
   */
  tpm?: number;
  static names(): { [key: string]: string } {
    return {
      consumerId: 'consumerId',
      tpm: 'tpm',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerId: 'string',
      tpm: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateModelTokenRateLimitResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The configuration version most recently delivered to the control plane.
   * 
   * @example
   * 1
   */
  appliedRevision?: number;
  /**
   * @remarks
   * The mapping of API consumer group IDs to model throttling rule IDs.
   * 
   * @example
   * {"csg-example01":"model-tpm/gw-example01/msc-example01/consumer-group/csg-example01"}
   */
  consumerGroupRuleIds?: { [key: string]: string };
  /**
   * @remarks
   * The list of per-member limits for API consumer groups. Members of the same group are counted independently.
   * 
   * @example
   * [{"consumerGroupId":"csg-example01","tpm":300}]
   */
  consumerGroups?: UpdateModelTokenRateLimitResponseBodyDataConsumerGroups[];
  /**
   * @remarks
   * The mapping of API consumer IDs to model throttling rule IDs.
   * 
   * @example
   * {"cs-example01":"model-tpm/gw-example01/msc-example01/consumer/cs-example01"}
   */
  consumerRuleIds?: { [key: string]: string };
  /**
   * @remarks
   * The list of configured API consumer limits for this model.
   * 
   * @example
   * [{"consumerId":"cs-example01","tpm":300}]
   */
  consumers?: UpdateModelTokenRateLimitResponseBodyDataConsumers[];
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
   * The rule ID of the global model limit, which can be matched with the rule hits in the gateway throttling logs. This parameter is returned only when the global limit is configured.
   * 
   * @example
   * model-tpm/gw-example01/msc-example01/global
   */
  globalRuleId?: string;
  /**
   * @remarks
   * The global tokens per minute (TPM) limit shared by all API consumers for this model within the instance.
   * 
   * @example
   * 1800
   */
  globalTpm?: number;
  /**
   * @remarks
   * The actual model card ID (starting with msc-) or the logical model ID (starting with vm-).
   * 
   * @example
   * msc-example01
   */
  modelId?: string;
  /**
   * @remarks
   * The saved version of the model throttling configuration. Pass this value as expectedRevision in subsequent modifications.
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
      globalRuleId: 'globalRuleId',
      globalTpm: 'globalTpm',
      modelId: 'modelId',
      revision: 'revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appliedRevision: 'number',
      consumerGroupRuleIds: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      consumerGroups: { 'type': 'array', 'itemType': UpdateModelTokenRateLimitResponseBodyDataConsumerGroups },
      consumerRuleIds: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      consumers: { 'type': 'array', 'itemType': UpdateModelTokenRateLimitResponseBodyDataConsumers },
      gatewayId: 'string',
      globalRuleId: 'string',
      globalTpm: 'number',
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

export class UpdateModelTokenRateLimitResponseBody extends $dara.Model {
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
   * {"gatewayId":"gw-example01","modelId":"msc-example01","revision":1,"appliedRevision":1,"globalTpm":1800,"consumers":[{"consumerId":"cs-example01","tpm":300}],"globalRuleId":"model-tpm/gw-example01/msc-example01/global","consumerRuleIds":{"cs-example01":"model-tpm/gw-example01/msc-example01/consumer/cs-example01"}}
   */
  data?: UpdateModelTokenRateLimitResponseBodyData;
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
      data: UpdateModelTokenRateLimitResponseBodyData,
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

