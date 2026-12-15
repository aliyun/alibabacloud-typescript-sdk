// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMachineGroupRequestGroupAttribute extends $dara.Model {
  /**
   * @remarks
   * The identifier of the external management system on which the machine group depends.
   * 
   * @example
   * testgroup
   */
  externalName?: string;
  /**
   * @remarks
   * The topic of the machine group.
   * 
   * @example
   * testtopic
   */
  groupTopic?: string;
  static names(): { [key: string]: string } {
    return {
      externalName: 'externalName',
      groupTopic: 'groupTopic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      externalName: 'string',
      groupTopic: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMachineGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The attributes of the machine group. For more information, see the groupAttribute parameter description in the following table.
   */
  groupAttribute?: CreateMachineGroupRequestGroupAttribute;
  /**
   * @remarks
   * The name of the machine group. The naming rules are as follows:
   * 
   * - The name must be unique within the same project.
   * - The name can contain only lowercase letters, digits, hyphens (-), and underscores (_).
   * - The name must start and end with a lowercase letter or a digit.
   * - The name must be 3 to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * test-machine-group
   */
  groupName?: string;
  /**
   * @remarks
   * The type of the machine group. This parameter is optional and empty by default.
   * 
   * @example
   * ""
   */
  groupType?: string;
  /**
   * @remarks
   * The type of the machine identifier. Valid values:
   * 
   * - ip: IP-based machine group.
   * - userdefined: custom identifier-based machine group.
   * 
   * This parameter is required.
   * 
   * @example
   * ip
   */
  machineIdentifyType?: string;
  /**
   * @remarks
   * The identifier information of the machine group.
   * 
   * - If machineIdentifyType is set to ip, enter the IP addresses of the servers.
   * - If machineIdentifyType is set to userdefined, enter the custom identifiers.
   * 
   * This parameter is required.
   */
  machineList?: string[];
  static names(): { [key: string]: string } {
    return {
      groupAttribute: 'groupAttribute',
      groupName: 'groupName',
      groupType: 'groupType',
      machineIdentifyType: 'machineIdentifyType',
      machineList: 'machineList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupAttribute: CreateMachineGroupRequestGroupAttribute,
      groupName: 'string',
      groupType: 'string',
      machineIdentifyType: 'string',
      machineList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.groupAttribute && typeof (this.groupAttribute as any).validate === 'function') {
      (this.groupAttribute as any).validate();
    }
    if(Array.isArray(this.machineList)) {
      $dara.Model.validateArray(this.machineList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

