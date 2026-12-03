// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInstanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The capability type of the instance.<br>Valid values:<br>- DEFAULT: All capabilities.<br>- VOICE_ONLY: Voice capabilities only, excluding dialog intervention.
   * 
   * @example
   * VOICE_ONLY
   */
  abilityType?: string;
  /**
   * @remarks
   * The list of applicable operations.
   */
  applicableOperations?: string[];
  /**
   * @remarks
   * The instance concurrency.
   * 
   * @example
   * 10
   */
  concurrency?: number;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Description of the navigation test instance
   */
  description?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * cd6fc91bc13445c2af7f2e3e31418520
   */
  instanceId?: string;
  /**
   * @remarks
   * The configured concurrency upper limit of the navigation instance. This value equals the sum of the guaranteed concurrency, valid subscribed shared concurrency, and valid hybrid shared concurrency, and does not represent the real-time remaining concurrency. A value of -1 is returned when the parent concurrency configuration is insufficient to cover the configured guaranteed concurrency.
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
   * 1683216000000
   */
  modifyTime?: number;
  /**
   * @remarks
   * The updater.
   * 
   * @example
   * 2508711*******
   */
  modifyUserName?: string;
  /**
   * @remarks
   * The instance name.
   * 
   * @example
   * Navigation test instance
   */
  name?: string;
  /**
   * @remarks
   * The natural language understanding (NLU) service parameters, represented as a JSON object string. The specific content corresponds to the service type used.
   * 
   * @example
   * {"agentId":"3041140","agentLlm":"true","isCCCAgent":"false","agentKey":"cc57558e0186d57c3911fd9c6d67effd"}
   */
  nluServiceParamsJson?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 790B5EA3-D251-1666-B1E0-4D1F4B33A592
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the navigation instance is allowed to use the subscribed shared concurrency of the associated Cloud Call Center instance. Valid values: true: Allowed. false: Not allowed.
   * 
   * @example
   * true
   */
  sharedConcurrencyEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether the navigation instance is allowed to use hybrid billing shared concurrency. A value of true is returned only when the tenant uses the hybrid billing mode and both the associated Cloud Call Center instance and the navigation instance have hybrid sharing enabled. Otherwise, false is returned.
   * 
   * @example
   * false
   */
  sharedHybridConcurrencyEnabled?: boolean;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * Published
   */
  status?: string;
  /**
   * @remarks
   * The ID of the associated source instance.
   * 
   * @example
   * demo-llm-test
   */
  unionInstanceId?: string;
  /**
   * @remarks
   * The source of the associated instance.
   * 
   * @example
   * CCC
   */
  unionSource?: string;
  static names(): { [key: string]: string } {
    return {
      abilityType: 'AbilityType',
      applicableOperations: 'ApplicableOperations',
      concurrency: 'Concurrency',
      description: 'Description',
      instanceId: 'InstanceId',
      maxAvailableConcurrency: 'MaxAvailableConcurrency',
      modifyTime: 'ModifyTime',
      modifyUserName: 'ModifyUserName',
      name: 'Name',
      nluServiceParamsJson: 'NluServiceParamsJson',
      requestId: 'RequestId',
      sharedConcurrencyEnabled: 'SharedConcurrencyEnabled',
      sharedHybridConcurrencyEnabled: 'SharedHybridConcurrencyEnabled',
      status: 'Status',
      unionInstanceId: 'UnionInstanceId',
      unionSource: 'UnionSource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abilityType: 'string',
      applicableOperations: { 'type': 'array', 'itemType': 'string' },
      concurrency: 'number',
      description: 'string',
      instanceId: 'string',
      maxAvailableConcurrency: 'number',
      modifyTime: 'number',
      modifyUserName: 'string',
      name: 'string',
      nluServiceParamsJson: 'string',
      requestId: 'string',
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
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

