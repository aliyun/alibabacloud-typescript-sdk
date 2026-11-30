// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VodPackagingGroup extends $dara.Model {
  /**
   * @remarks
   * The approximate number of packaged assets in the packaging group. This value cannot be used as a strict real-time count.
   * 
   * @example
   * 1
   */
  approximateAssetCount?: number;
  /**
   * @remarks
   * The number of packaging configurations in the packaging group.
   * 
   * @example
   * 1
   */
  configurationCount?: number;
  /**
   * @remarks
   * The creation time of the packaging group. This value is returned by the service.
   * 
   * @example
   * 2024-11-21T06:45:32Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the packaging group.
   * 
   * @example
   * Course video VOD packaging group
   */
  description?: string;
  /**
   * @remarks
   * The playback domain name of the packaging group. All VOD packaged assets in the same packaging group share the same domain name.
   * 
   * @example
   * vod.example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The name of the packaging group. It is unique per user, up to 128 characters in length, and matches the format [A-Za-z0-9_-]+.
   * 
   * @example
   * example-group
   */
  groupName?: string;
  static names(): { [key: string]: string } {
    return {
      approximateAssetCount: 'ApproximateAssetCount',
      configurationCount: 'ConfigurationCount',
      createTime: 'CreateTime',
      description: 'Description',
      domainName: 'DomainName',
      groupName: 'GroupName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approximateAssetCount: 'number',
      configurationCount: 'number',
      createTime: 'string',
      description: 'string',
      domainName: 'string',
      groupName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

