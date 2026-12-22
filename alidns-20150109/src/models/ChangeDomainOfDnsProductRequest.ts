// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeDomainOfDnsProductRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to forcibly bind the domain name. Valid values:
   * 
   * - **false**: No.
   * - **true**: Yes.
   * 
   * Default value: **false**.
   * 
   * @example
   * false
   */
  force?: boolean;
  /**
   * @remarks
   * The ID of the Alibaba Cloud DNS instance.
   * <props="china">You can obtain the ID by calling the [ListCloudGtmInstances](https://www.alibabacloud.com/help/en/dns/api-alidns-2015-01-09-listcloudgtminstances) operation.
   * <props="intl">You can obtain the ID by calling the [ListCloudGtmInstances ](https://www.alibabacloud.com/help/zh/dns/api-alidns-2015-01-09-listcloudgtminstances?spm=a2c63.p38356.help-menu-search-29697.d_0) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * i-7XX
   */
  instanceId?: string;
  /**
   * @remarks
   * The language of the request and response. Valid values:
   * 
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * Default value: **zh**.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The target domain name to bind. If this parameter is left empty, the domain name is unbound.
   * 
   * @example
   * example.com
   */
  newDomain?: string;
  /**
   * @remarks
   * The IP address of the client.
   * 
   * @example
   * 1.1.XX.XX
   */
  userClientIp?: string;
  static names(): { [key: string]: string } {
    return {
      force: 'Force',
      instanceId: 'InstanceId',
      lang: 'Lang',
      newDomain: 'NewDomain',
      userClientIp: 'UserClientIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      force: 'boolean',
      instanceId: 'string',
      lang: 'string',
      newDomain: 'string',
      userClientIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

