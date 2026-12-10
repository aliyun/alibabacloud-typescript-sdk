// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDepartmentRequest extends $dara.Model {
  /**
   * @remarks
   * The department name.
   * 
   * This parameter is required.
   * 
   * @example
   * Department A
   */
  departmentName?: string;
  /**
   * @remarks
   * The AICCS instance ID.
   * You can obtain the instance ID in the left-side navigation pane of the [Artificial Intelligence Cloud Call Service console](https://aiccs.console.aliyun.com/overview) by choosing <b>Instance Management</b>.
   * 
   * This parameter is required.
   * 
   * @example
   * ccc_xp_pre-cn-***
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      departmentName: 'DepartmentName',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      departmentName: 'string',
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

