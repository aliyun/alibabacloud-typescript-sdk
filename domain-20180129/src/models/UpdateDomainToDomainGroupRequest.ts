// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDomainToDomainGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The source of the domain names. Valid values:
   * - **1**: Custom input.
   * - **2**: File upload.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  dataSource?: number;
  /**
   * @remarks
   * The ID of the domain name group. You can call the [QueryDomainGroupList](https://help.aliyun.com/document_detail/69362.html) operation to query the ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234
   */
  domainGroupId?: number;
  /**
   * @remarks
   * The custom domain names. This parameter is required when the domain name source is custom input.
   * 
   * @example
   * example.com
   */
  domainName?: string[];
  /**
   * @remarks
   * The **xls** or **xlsx** file with Base64 encoding. This parameter is required when the domain name source is a file. The file must contain one domain name per line. The maximum size of a single uploaded file is **2 MB**.
   * 
   * @example
   * dGVzdA==
   */
  fileToUpload?: string;
  /**
   * @remarks
   * The language of the error message returned by the API operation. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * Default value: **en**.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * Specifies whether to replace the domain names in the current group. Valid values:
   * - **false**: Adds domain names to the group.
   * - **true**: Replaces the existing domain names in the group.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  replace?: boolean;
  /**
   * @remarks
   * The IP address of the user. You can set this parameter to **127.0.0.1**.
   * 
   * @example
   * 127.0.0.1
   */
  userClientIp?: string;
  static names(): { [key: string]: string } {
    return {
      dataSource: 'DataSource',
      domainGroupId: 'DomainGroupId',
      domainName: 'DomainName',
      fileToUpload: 'FileToUpload',
      lang: 'Lang',
      replace: 'Replace',
      userClientIp: 'UserClientIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSource: 'number',
      domainGroupId: 'number',
      domainName: { 'type': 'array', 'itemType': 'string' },
      fileToUpload: 'string',
      lang: 'string',
      replace: 'boolean',
      userClientIp: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.domainName)) {
      $dara.Model.validateArray(this.domainName);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

