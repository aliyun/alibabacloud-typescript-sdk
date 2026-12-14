// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelDomainVerificationRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the operation. Valid values:
   * - **DOMAINAUDIT**: Domain name audit.
   * - **AUDITCONTACT**: Contact audit.
   * 
   * This parameter is required.
   * 
   * @example
   * AUDITCONTACT
   */
  actionType?: string;
  /**
   * @remarks
   * The ID of the domain name instance. You can obtain the ID by calling the [QueryDomainList](https://help.aliyun.com/document_detail/67712.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * S2019270W570xxxx
   */
  instanceId?: string;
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
   * The user IP address. You can set this parameter to **127.0.0.1**.
   * 
   * @example
   * 127.0.0.1
   */
  userClientIp?: string;
  static names(): { [key: string]: string } {
    return {
      actionType: 'ActionType',
      instanceId: 'InstanceId',
      lang: 'Lang',
      userClientIp: 'UserClientIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionType: 'string',
      instanceId: 'string',
      lang: 'string',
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

