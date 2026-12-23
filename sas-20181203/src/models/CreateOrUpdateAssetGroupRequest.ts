// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOrUpdateAssetGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the server group for which you want to modify the server list.
   * > When you modify the relationship between an asset and an asset group, you must specify the ID of the asset group to be modified. You can call the [DescribeAllGroups](~~DescribeAllGroups~~) operation to retrieve the ID. If you do not specify this parameter, this operation creates a new asset group.
   * 
   * @example
   * 55426
   */
  groupId?: number;
  /**
   * @remarks
   * The name of the server group for which you want to create or modify the server list.
   * > When you modify the relationship between a server and a server group, you must specify the name of the server group to be modified. You can invoke the [DescribeAllGroups](~~DescribeAllGroups~~) operation to retrieve the name. If the GroupId request parameter is not specified, this operation creates a new asset group, and you must specify this parameter.
   * 
   * @example
   * test
   */
  groupName?: string;
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The UUIDs of the servers in the server group to be created or modified. Separate multiple UUIDs with commas (,).
   * 
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to retrieve the UUIDs of the servers.
   * 
   * @example
   * aq12-***,s23***
   */
  uuids?: string;
  static names(): { [key: string]: string } {
    return {
      groupId: 'GroupId',
      groupName: 'GroupName',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'number',
      groupName: 'string',
      resourceDirectoryAccountId: 'number',
      uuids: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

