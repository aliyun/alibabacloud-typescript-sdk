// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUnusualDesktopUserRequest extends $dara.Model {
  /**
   * @remarks
   * The number of entries to return per page during paging in a paged query.
   * 
   * - Maximum value: 10.
   * - Default value: 10.
   * 
   * @example
   * 5
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to start the next query. If this parameter is empty, no more results are available.
   * 
   * @example
   * caeba0bbb2be03f84eb48b699f0a4883
   */
  nextToken?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The resource type. Valid values:
   * 
   * - desktop: cloud desktop.
   * - desktopGroup: cloud desktop pool.
   * 
   * Default value: empty. If this parameter is left empty, only the total number of all resources is returned.
   * 
   * @example
   * desktop
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      regionId: 'RegionId',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      regionId: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

