// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetIndexCurrentValueRequest extends $dara.Model {
  /**
   * @remarks
   * The list of department IDs. Separate multiple IDs with commas (,).
   * 
   * You can call the [GetAllDepartment](https://help.aliyun.com/document_detail/2717975.html) operation to view the **DepartmentId** response parameter, which is the department ID.
   * 
   * > When this parameter is not empty:
   * > - If GroupIds is not empty, the query prioritizes the skill group list corresponding to the GroupIds parameter.
   * > - If GroupIds is empty, the query prioritizes the department list corresponding to this parameter.
   * 
   * @example
   * 2332****,2334****
   */
  depIds?: string;
  /**
   * @remarks
   * The list of skill group IDs. Separate multiple IDs with commas (,).
   * 
   * You can call the [QuerySkillGroups](https://help.aliyun.com/document_detail/2717970.html) operation to view the **SkillGroupId** response parameter, which is the skill group ID.
   * 
   * > When this parameter is not empty, the query prioritizes the skill group list corresponding to this parameter.
   * 
   * @example
   * 2323****,2324****
   */
  groupIds?: string;
  /**
   * @remarks
   * The ID of the AICCS instance.
   * You can obtain the ID in the left-side navigation pane of the [Artificial Intelligence Cloud Call Service console](https://aiccs.console.aliyun.com/overview) by choosing <b>Instance management</b>.
   * 
   * > The AICCS instance ID is required.
   * 
   * @example
   * ccc_xp_pre-cn-***
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      depIds: 'DepIds',
      groupIds: 'GroupIds',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      depIds: 'string',
      groupIds: 'string',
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

