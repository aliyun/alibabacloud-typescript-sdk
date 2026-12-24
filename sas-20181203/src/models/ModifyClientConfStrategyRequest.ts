// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyClientConfStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 1766185894104675
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The client configuration tag.
   * 
   * This parameter is required.
   * 
   * @example
   * machineResource
   */
  tag?: string;
  /**
   * @remarks
   * The extended tag.
   * 
   * @example
   * auto
   */
  tagExt?: string;
  /**
   * @remarks
   * The client tag value. Valid values:
   * - major
   * - advanced
   * - basic
   * 
   * This parameter is required.
   * 
   * @example
   * advanced
   */
  tagValue?: string;
  /**
   * @remarks
   * The UUID of the asset. You must specify either the Uuid parameter for a single asset or the Uuids parameter for multiple assets. Otherwise, the API returns a 400 error.
   * 
   * @example
   * 4fe8e1cd-3c37-4851-b9de-124da32c****
   */
  uuid?: string;
  /**
   * @remarks
   * The UUIDs of the asset instances. You can specify up to 500 UUIDs at a time. You must specify either the Uuids parameter for multiple assets or the Uuid parameter for a single asset. Otherwise, the API returns a 400 error.
   */
  uuids?: string[];
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      tag: 'Tag',
      tagExt: 'TagExt',
      tagValue: 'TagValue',
      uuid: 'Uuid',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      tag: 'string',
      tagExt: 'string',
      tagValue: 'string',
      uuid: 'string',
      uuids: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.uuids)) {
      $dara.Model.validateArray(this.uuids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

