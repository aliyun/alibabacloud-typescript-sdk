// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyStrategyTargetRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the policy returned after you save the policy. This parameter is in JSON format and must contain the following field:
   * 
   * - **strategyId**: the policy ID.
   * 
   * This parameter is required.
   * 
   * @example
   * {"strategyId":8070645}
   */
  config?: string;
  resourceDirectoryAccountId?: string;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 192.168.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The asset group to which the policy applies. This parameter is in JSON format and contains the following fields:
   * 
   * - **TargetType**: the type of the target to which the policy applies. Set the value to **groupId**, which indicates that the policy applies to assets based on their groups.
   * - **BindUuidCount**: the number of bound servers.
   * - **Target**: the ID of the asset group.
   * - **Flag**: the operation. Valid values:
   *     - **del**: delete.
   *     - **add**: add.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"Target":"9273980","BindUuidCount":5320,"TargetType":"groupId","Flag":"del"},{"Target":"9677606","TargetType":"groupId","Flag":"del"},{"Target":"10121607","BindUuidCount":7,"TargetType":"groupId","Flag":"add"},{"Target":"10670708","BindUuidCount":2,"TargetType":"groupId","Flag":"del"},{"Target":"11246338","BindUuidCount":6,"TargetType":"groupId","Flag":"del"},{"Target":"11291161","BindUuidCount":13,"TargetType":"groupId","Flag":"del"}]
   */
  target?: string;
  /**
   * @remarks
   * The configuration type. Set the value to **hc_strategy**.
   * 
   * This parameter is required.
   * 
   * @example
   * hc_strategy
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      target: 'Target',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      resourceDirectoryAccountId: 'string',
      sourceIp: 'string',
      target: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

