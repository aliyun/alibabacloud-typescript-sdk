// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRcsSignMenuByVersionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details returned when access is denied.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The status code of the request. A value of OK indicates that the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The response data, which includes `MenuContent` (the menu content in JSON format).
   * 
   * @example
   * {
   *     "MenuContent": "{\n  \"menu\": {\n    \"entries\": [\n      {\n        \"reply\": {\n          \"displayText\": \"Business consultation\",\n          \"postback\": { \"data\": \"e1f2a3b4-c5d6-7890-ef12-345678901234\" }\n        }\n      },\n      {\n        \"menu\": {\n          \"displayText\": \"More services\",\n          \"entries\": [\n            {\n              \"reply\": {\n                \"displayText\": \"Plan query\",\n                \"postback\": { \"data\": \"f2a3b4c5-d6e7-8901-f234-567890123456\" }\n              }\n            }\n          ]\n        }\n      }\n    ]\n  }\n}"
   *   }
   */
  data?: { [key: string]: any };
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * A90E4451-FED7-49D2-87C8-00700A8C4D0D
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the call is successful. Valid values:
   * - **true**: The call is successful.
   * - **false**: The call fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data) {
      $dara.Model.validateMap(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

