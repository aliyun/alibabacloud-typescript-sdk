// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGuardAccessResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The channel.
   * 
   * @example
   * bailian
   */
  channel?: string;
  /**
   * @remarks
   * The detailed provisioning configuration.
   * 
   * @example
   * {}
   */
  config?: { [key: string]: any };
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-12-21 10:35:45
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The time when the configuration was last modified.
   * 
   * @example
   * 2026-12-21 10:35:45
   */
  gmtModified?: string;
  /**
   * @remarks
   * Indicates whether the configuration is the default value.
   * 
   * @example
   * false
   */
  isDefault?: boolean;
  /**
   * @remarks
   * The name.
   * 
   * @example
   * Model Studio default protection
   */
  name?: string;
  /**
   * @remarks
   * The ID of the provisioning configuration.
   * 
   * @example
   * bailian_9dqbxzvbvv5g7xhg
   */
  templateId?: string;
  /**
   * @remarks
   * The version number.
   * 
   * @example
   * 1785898163
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      channel: 'Channel',
      config: 'Config',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      isDefault: 'IsDefault',
      name: 'Name',
      templateId: 'TemplateId',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channel: 'string',
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      gmtCreate: 'string',
      gmtModified: 'string',
      isDefault: 'boolean',
      name: 'string',
      templateId: 'string',
      version: 'number',
    };
  }

  validate() {
    if(this.config) {
      $dara.Model.validateMap(this.config);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGuardAccessResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * []
   */
  data?: ListGuardAccessResponseBodyData[];
  /**
   * @remarks
   * The ID assigned by the backend to uniquely identify a request. You can use this ID to troubleshoot issues.
   * 
   * @example
   * 01A29771-4439-539C-9958-D03852222EB0
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListGuardAccessResponseBodyData },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

