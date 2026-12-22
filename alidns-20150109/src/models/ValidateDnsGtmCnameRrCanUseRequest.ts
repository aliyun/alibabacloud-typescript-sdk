// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ValidateDnsGtmCnameRrCanUseRequest extends $dara.Model {
  /**
   * @remarks
   * The CNAME access mode. Valid values: CUSTOM (custom), SYSTEM_ASSIGN (system-assigned).
   * 
   * This parameter is required.
   * 
   * @example
   * CUSTOM
   */
  cnameMode?: string;
  /**
   * @remarks
   * The custom CNAME host record to be checked.
   * 
   * This parameter is required.
   * 
   * @example
   * www
   */
  cnameRr?: string;
  /**
   * @remarks
   * The CNAME access type. Valid values: PUBLIC (Internet-facing).
   * 
   * This parameter is required.
   * 
   * @example
   * PUBLIC
   */
  cnameType?: string;
  /**
   * @remarks
   * The primary domain name used for CNAME access.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  cnameZone?: string;
  /**
   * @remarks
   * The ID of the GTM instance whose hostname is to be checked.
   * 
   * This parameter is required.
   * 
   * @example
   * gtm-cn-wwo3a3hbz**
   */
  instanceId?: string;
  /**
   * @remarks
   * The language of the response. Valid values: zh for Chinese, en for English.
   * 
   * @example
   * zh
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      cnameMode: 'CnameMode',
      cnameRr: 'CnameRr',
      cnameType: 'CnameType',
      cnameZone: 'CnameZone',
      instanceId: 'InstanceId',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cnameMode: 'string',
      cnameRr: 'string',
      cnameType: 'string',
      cnameZone: 'string',
      instanceId: 'string',
      lang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

