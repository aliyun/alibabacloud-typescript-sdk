// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyJVSInstanceShrinkRequestCreditConfig extends $dara.Model {
  /**
   * @remarks
   * The credit limit.
   * 
   * @example
   * 10
   */
  creditLimit?: number;
  /**
   * @remarks
   * The dimension of the current credit.
   * 
   * @example
   * day
   */
  limitPeriod?: string;
  static names(): { [key: string]: string } {
    return {
      creditLimit: 'CreditLimit',
      limitPeriod: 'LimitPeriod',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creditLimit: 'number',
      limitPeriod: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyJVSInstanceShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The target version of AI Engine, such as 2607W1. You can also set this parameter to latest to automatically resolve to the latest available version.
   * 
   * @example
   * latest
   */
  agentVersion?: string;
  /**
   * @remarks
   * Specifies whether to apply the configuration to all instances.
   * 
   * @example
   * true
   */
  applyToAll?: boolean;
  /**
   * @remarks
   * The Credit limit configuration. If you submit the configuration multiple times, the subsequent configurations overwrite the previous ones.
   */
  creditConfig?: ModifyJVSInstanceShrinkRequestCreditConfig[];
  /**
   * @remarks
   * The custom display configuration. This parameter is optional. If you do not specify this parameter, the display configuration remains unchanged. If you specify this parameter, it must contain at least one valid sub-field. Empty objects or null values are not accepted. Unspecified sub-fields retain their saved values for the node. ResolutionWidth and ResolutionHeight must be specified together. If you specify only one of them, the InvalidDisplayConfig error is returned. Valid values for Dpi range from 120 to 600. Dpi is supported only by matrix (CPS) nodes. If the target node contains an instance group (VM), specifying Dpi returns the InvalidDpi error for the entire batch. The effective time varies by node type. Modifications to an instance group (VM) take effect immediately. Modifications to a matrix (CPS) take effect after the next container creation, such as a restart or reset. This operation does not automatically restart the node.
   */
  displayConfigShrink?: string;
  /**
   * @remarks
   * The image ID.
   * 
   * @example
   * imgc-075cllfeuazh0****
   */
  imageId?: string;
  /**
   * @remarks
   * The list of instance IDs.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The instance name.
   * 
   * @example
   * defaultInstanceName
   */
  instanceName?: string;
  static names(): { [key: string]: string } {
    return {
      agentVersion: 'AgentVersion',
      applyToAll: 'ApplyToAll',
      creditConfig: 'CreditConfig',
      displayConfigShrink: 'DisplayConfig',
      imageId: 'ImageId',
      instanceIds: 'InstanceIds',
      instanceName: 'InstanceName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentVersion: 'string',
      applyToAll: 'boolean',
      creditConfig: { 'type': 'array', 'itemType': ModifyJVSInstanceShrinkRequestCreditConfig },
      displayConfigShrink: 'string',
      imageId: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      instanceName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.creditConfig)) {
      $dara.Model.validateArray(this.creditConfig);
    }
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

