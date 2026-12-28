// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyTagWithUuidRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the asset to be modified. Valid values:
   * - **ecs**: servers, including Alibaba Cloud and non-Alibaba Cloud servers.
   * - **cloud_product**: cloud services.
   * 
   * > If you do not specify this parameter, the default asset type is **ecs**.
   * 
   * @example
   * ecs
   */
  machineTypes?: string;
  /**
   * @remarks
   * The ID of the member account (Alibaba Cloud account) in the resource folder.
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the tag to be modified.
   * 
   * > You can call the [DescribeGroupedTags](~~DescribeGroupedTags~~) operation to query the ID of the asset tag.
   * 
   * @example
   * 3897941
   */
  tagId?: string;
  /**
   * @remarks
   * The list of names of the tags to be modified. Separate multiple tag names with commas (,).
   * 
   * > You can call the [DescribeGroupedTags](~~DescribeGroupedTags~~) operation to query the list of names of the asset tags.
   * 
   * This parameter is required.
   * 
   * @example
   * ac,ad
   */
  tagList?: string;
  /**
   * @remarks
   * The configuration information of the servers for host asset tag management. This parameter is in JSON format and includes the following fields:
   * 
   * - **Target**: the UUID of the server to be added or removed.
   * - **targetType**: the add mode for effective assets. Valid values:
   *     - **uuid**: Add by single server.
   *     - **groupId**: Add by server group.
   * - **flag**: the specific operation on the asset. Valid values:
   *     - **del**: Remove the server from the rule.
   *     - **add**: Add the server to the rule.
   * 
   * @example
   * [{"target":"inet-7c676676-06fa-432e-90fb-b802e5d6****","targetType":"uuid","flag":"add"}]
   */
  target?: string;
  /**
   * @remarks
   * The list of UUIDs of the asset instances under the tag to be modified. Separate multiple UUIDs with commas (,).
   * 
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to query the list of UUIDs of the asset instances under the asset tag. If this parameter is left empty, all asset instances under the tag specified by the **TagList** parameter are cleared.
   * 
   * @example
   * e2737dc3-78f4-4653-a986-dc5fad4b****,c189f0e3-df22-42d5-a73d-02c05667****
   */
  uuidList?: string;
  static names(): { [key: string]: string } {
    return {
      machineTypes: 'MachineTypes',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      tagId: 'TagId',
      tagList: 'TagList',
      target: 'Target',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      machineTypes: 'string',
      resourceDirectoryAccountId: 'number',
      tagId: 'string',
      tagList: 'string',
      target: 'string',
      uuidList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

