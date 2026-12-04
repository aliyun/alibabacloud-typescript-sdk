// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTenantResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The tenant settings. The key represents the setting item, and the value is a Boolean value. true indicates that the setting is enabled, and false indicates that the setting is disabled.
   * 
   * @example
   * {"namespaceSchema":true,"openStorage":false}
   */
  settings?: { [key: string]: boolean };
  /**
   * @remarks
   * The MaxCompute tenant ID.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      settings: 'settings',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      settings: { 'type': 'map', 'keyType': 'string', 'valueType': 'boolean' },
      tenantId: 'string',
    };
  }

  validate() {
    if(this.settings) {
      $dara.Model.validateMap(this.settings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTenantResponseBody extends $dara.Model {
  /**
   * @remarks
   * The tenant ID and settings.
   */
  data?: GetTenantResponseBodyData;
  /**
   * @remarks
   * The error code returned if the request fails.
   * 
   * @example
   * InvalidArgument
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned if the request fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique ID of the API request. Provide this ID when you troubleshoot API call issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetTenantResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

