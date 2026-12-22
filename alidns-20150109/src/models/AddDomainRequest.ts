// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddDomainRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The ID of the domain name group. If this parameter is left empty, set to an empty string, or set to defaultGroup, the domain name is added to the default group. You can obtain the group ID by calling the AddDomainGroup operation.
   * 
   * @example
   * defaultGroup
   */
  groupId?: string;
  /**
   * @remarks
   * The language of the response. Valid values:
   * - zh: Chinese
   * - en: English
   * 
   * Default value: en.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the resource group to which the domain name belongs in Resource Management. If this parameter is left empty, the domain name belongs to the default resource group.
   * 
   * @example
   * ******resourcegroupid
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      groupId: 'GroupId',
      lang: 'Lang',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      groupId: 'string',
      lang: 'string',
      resourceGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

