// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListInstancesResponseBodyInstances extends $dara.Model {
  /**
   * @remarks
   * The list of available operations for the instance.
   */
  applicableOperations?: string[];
  /**
   * @remarks
   * The concurrency.
   * 
   * @example
   * 10
   */
  concurrency?: number;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1658202465000
   */
  createTime?: number;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Test instance
   */
  description?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * dc437bba-5a25-4bbc-b4c2-f268864bebb5
   */
  instanceId?: string;
  /**
   * @remarks
   * The configured concurrency upper limit for the navigation instance. The value equals the sum of the guaranteed concurrency, valid subscribed shared concurrency, and valid hybrid shared concurrency. This value does not represent the real-time remaining concurrency. If the upper-level concurrency configuration is insufficient to cover the configured guaranteed concurrency, this parameter returns -1.
   * 
   * @example
   * 20
   */
  maxAvailableConcurrency?: number;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 1582266750353
   */
  modifyTime?: number;
  /**
   * @remarks
   * The operator.
   * 
   * @example
   * Zhang San
   */
  modifyUserName?: string;
  /**
   * @remarks
   * The name.
   * 
   * @example
   * Test instance
   */
  name?: string;
  /**
   * @remarks
   * The JSON string of large language model service parameters.
   * 
   * @example
   * {"agentId":"1213503","isCCCAgent":"true","agentKey":"107e04a7519243eb83c9b549ea3b6829_p_ccc_public"}
   */
  nluServiceParamsJson?: string;
  /**
   * @remarks
   * The list of inbound numbers.
   */
  numbers?: string[];
  /**
   * @remarks
   * Specifies whether the navigation instance is allowed to use the subscribed shared concurrency of the associated Cloud Call Center instance. A value of true indicates that the navigation instance is allowed to use the shared concurrency. A value of false indicates that the navigation instance does not use the shared concurrency.
   * 
   * @example
   * true
   */
  sharedConcurrencyEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether the navigation instance is allowed to use the hybrid billing shared concurrency. This parameter returns true only when the tenant uses the hybrid billing mode and both the associated Cloud Call Center instance and the navigation instance have hybrid sharing enabled. Otherwise, this parameter returns false.
   * 
   * @example
   * false
   */
  sharedHybridConcurrencyEnabled?: boolean;
  /**
   * @remarks
   * The instance status.
   * 
   * @example
   * Published
   */
  status?: string;
  /**
   * @remarks
   * The instance ID. If UnionSource is set to CCC, this parameter indicates the ID of the Cloud Call Center instance.
   * 
   * @example
   * zhyl
   */
  unionInstanceId?: string;
  /**
   * @remarks
   * The source. Valid values:
   * 
   * - CCC: Cloud Call Center.
   * 
   * @example
   * CCC
   */
  unionSource?: string;
  static names(): { [key: string]: string } {
    return {
      applicableOperations: 'ApplicableOperations',
      concurrency: 'Concurrency',
      createTime: 'CreateTime',
      description: 'Description',
      instanceId: 'InstanceId',
      maxAvailableConcurrency: 'MaxAvailableConcurrency',
      modifyTime: 'ModifyTime',
      modifyUserName: 'ModifyUserName',
      name: 'Name',
      nluServiceParamsJson: 'NluServiceParamsJson',
      numbers: 'Numbers',
      sharedConcurrencyEnabled: 'SharedConcurrencyEnabled',
      sharedHybridConcurrencyEnabled: 'SharedHybridConcurrencyEnabled',
      status: 'Status',
      unionInstanceId: 'UnionInstanceId',
      unionSource: 'UnionSource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicableOperations: { 'type': 'array', 'itemType': 'string' },
      concurrency: 'number',
      createTime: 'number',
      description: 'string',
      instanceId: 'string',
      maxAvailableConcurrency: 'number',
      modifyTime: 'number',
      modifyUserName: 'string',
      name: 'string',
      nluServiceParamsJson: 'string',
      numbers: { 'type': 'array', 'itemType': 'string' },
      sharedConcurrencyEnabled: 'boolean',
      sharedHybridConcurrencyEnabled: 'boolean',
      status: 'string',
      unionInstanceId: 'string',
      unionSource: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.applicableOperations)) {
      $dara.Model.validateArray(this.applicableOperations);
    }
    if(Array.isArray(this.numbers)) {
      $dara.Model.validateArray(this.numbers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The array of instances.
   */
  instances?: ListInstancesResponseBodyInstances[];
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 2
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A8AED3C8-F57B-5D71-9A34-4A170287533F
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      instances: 'Instances',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instances: { 'type': 'array', 'itemType': ListInstancesResponseBodyInstances },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.instances)) {
      $dara.Model.validateArray(this.instances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

