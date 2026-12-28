// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateApplicationRequestContainerWebDefenseApplicationDTOS extends $dara.Model {
  /**
   * @remarks
   * The ID of the container cluster to query.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * ceb68cc58234141828677e383bd21ff0c
   */
  clusterId?: string;
  /**
   * @remarks
   * The configuration identifier of the application. Valid values:
   * 
   * - **add**: Applies to the asset.
   * - **del**: Does not apply to the asset.
   * 
   * This parameter is required.
   * 
   * @example
   * add
   */
  flag?: string;
  /**
   * @remarks
   * The unique identifier of the application. This parameter is not required when you add an application.
   * 
   * @example
   * 196
   */
  id?: number;
  /**
   * @remarks
   * The tag value of the application.
   * 
   * This parameter is required.
   * 
   * @example
   * app:app-003
   */
  tag?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      flag: 'Flag',
      id: 'Id',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      flag: 'string',
      id: 'number',
      tag: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OperateApplicationRequest extends $dara.Model {
  /**
   * @remarks
   * The list of applications for container tamper-proofing.
   * 
   * This parameter is required.
   */
  containerWebDefenseApplicationDTOS?: OperateApplicationRequestContainerWebDefenseApplicationDTOS[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud accounts).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The rule ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 300566
   */
  ruleId?: number;
  static names(): { [key: string]: string } {
    return {
      containerWebDefenseApplicationDTOS: 'ContainerWebDefenseApplicationDTOS',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleId: 'RuleId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      containerWebDefenseApplicationDTOS: { 'type': 'array', 'itemType': OperateApplicationRequestContainerWebDefenseApplicationDTOS },
      resourceDirectoryAccountId: 'number',
      ruleId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.containerWebDefenseApplicationDTOS)) {
      $dara.Model.validateArray(this.containerWebDefenseApplicationDTOS);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

