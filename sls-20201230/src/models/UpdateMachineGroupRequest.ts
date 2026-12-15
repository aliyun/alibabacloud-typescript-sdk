// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMachineGroupRequestGroupAttribute extends $dara.Model {
  /**
   * @remarks
   * The identifier of the external management system on which the machine group depends. Default value: empty.
   * 
   * @example
   * testgroup2
   */
  externalName?: string;
  /**
   * @remarks
   * The topic of the machine group. Default value: empty.
   * 
   * @example
   * testtopic2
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

export class UpdateMachineGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The attributes of the machine group. Default value: empty.
   */
  groupAttribute?: UpdateMachineGroupRequestGroupAttribute;
  /**
   * @remarks
   * The name of the machine group.
   * 
   * This parameter is required.
   * 
   * @example
   * test-machine-group
   */
  groupName?: string;
  /**
   * @remarks
   * The type of the machine group. Set the value to an empty string.
   * 
   * @example
   * ""
   */
  groupType?: string;
  /**
   * @remarks
   * The identifier type of the machine group. Valid values:
   * 
   * - ip: IP-based machine group.
   * - userdefined: custom identifier-based machine group.
   * 
   * This parameter is required.
   * 
   * @example
   * userdefined
   */
  machineIdentifyType?: string;
  /**
   * @remarks
   * The identifier information of the machine group.
   * 
   * - If machineIdentifyType is set to ip, specify the IP addresses of the servers.
   * - If machineIdentifyType is set to userdefined, specify the custom identifiers.
   * 
   * This parameter is required.
   * 
   * @example
   * ["uu_id_1","uu_id_2"]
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
      groupAttribute: UpdateMachineGroupRequestGroupAttribute,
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

