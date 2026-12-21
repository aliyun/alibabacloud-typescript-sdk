// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateModelConcurrencyLimitRequestConsumerGroups extends $dara.Model {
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

export class UpdateModelConcurrencyLimitRequestConsumers extends $dara.Model {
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

export class UpdateModelConcurrencyLimitRequest extends $dara.Model {
  /**
   * @remarks
   * The list of per-member limits for consumer groups. Members of the same group are counted independently. If this parameter is omitted or an empty array is passed, all concurrency rules for the model are cleared.
   * 
   * @example
   * [{"consumerGroupId":"csg-example01","concurrency":300}]
   */
  consumerGroups?: UpdateModelConcurrencyLimitRequestConsumerGroups[];
  /**
   * @remarks
   * The complete list of consumer limits. Pass an empty array to clear the consumer limits for the model.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"consumerId":"cs-example01","concurrency":300}]
   */
  consumers?: UpdateModelConcurrencyLimitRequestConsumers[];
  /**
   * @remarks
   * The revision returned by the last query. Set this parameter to 0 for the first configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  expectedRevision?: number;
  /**
   * @remarks
   * The maximum total number of concurrent requests for the model within the instance. If this parameter is omitted, the global limit is disabled.
   * 
   * @example
   * 1800
   */
  globalConcurrency?: number;
  static names(): { [key: string]: string } {
    return {
      consumerGroups: 'consumerGroups',
      consumers: 'consumers',
      expectedRevision: 'expectedRevision',
      globalConcurrency: 'globalConcurrency',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerGroups: { 'type': 'array', 'itemType': UpdateModelConcurrencyLimitRequestConsumerGroups },
      consumers: { 'type': 'array', 'itemType': UpdateModelConcurrencyLimitRequestConsumers },
      expectedRevision: 'number',
      globalConcurrency: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.consumerGroups)) {
      $dara.Model.validateArray(this.consumerGroups);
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

