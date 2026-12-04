// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetKnowledgeBaseConfigurationResponseBody extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the AI version summary for subsequent content updates. If this parameter was not configured historically, false is returned.
   */
  changeRecordEnabled?: boolean;
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. If the call fails, a specific business error code is returned.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The business ID of the root directory for the enterprise knowledge base. Subsequent configuration operations use this ID.
   * 
   * @example
   * kb-example
   */
  directoryId?: string;
  /**
   * @remarks
   * The response message. The value is success if the call is successful. If the call fails, this parameter describes the cause of the error.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The digital employee association mode. A value of ALL indicates that the knowledge base is visible to all digital employees. A value of SPECIFIED indicates that the knowledge base is associated based on an explicit list. If ALL was not explicitly configured historically, SPECIFIED is returned. You cannot infer the mode solely based on whether the list is empty.
   * 
   * @example
   * SPECIFIED
   */
  ooVisibilityMode?: string;
  /**
   * @remarks
   * The internal names of the explicitly associated digital employees. The names are deduplicated and sorted. If the mode is ALL, an empty array is returned. If the mode is SPECIFIED, an empty array indicates that no employees are associated.
   */
  operatingObjectNames?: string[];
  /**
   * @remarks
   * The request tracking ID. You can use this ID to troubleshoot issues related to this call.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      changeRecordEnabled: 'changeRecordEnabled',
      code: 'code',
      directoryId: 'directoryId',
      message: 'message',
      ooVisibilityMode: 'ooVisibilityMode',
      operatingObjectNames: 'operatingObjectNames',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changeRecordEnabled: 'boolean',
      code: 'string',
      directoryId: 'string',
      message: 'string',
      ooVisibilityMode: 'string',
      operatingObjectNames: { 'type': 'array', 'itemType': 'string' },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.operatingObjectNames)) {
      $dara.Model.validateArray(this.operatingObjectNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

