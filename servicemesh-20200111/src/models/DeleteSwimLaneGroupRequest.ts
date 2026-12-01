// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSwimLaneGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the swim lane group.
   * 
   * @example
   * test
   */
  groupName?: string;
  /**
   * @remarks
   * The ID of the Service Mesh instance.
   * 
   * This parameter is required.
   * 
   * @example
   * c1234567890abcdef1234567890abcdef
   */
  serviceMeshId?: string;
  static names(): { [key: string]: string } {
    return {
      groupName: 'GroupName',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupName: 'string',
      serviceMeshId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

