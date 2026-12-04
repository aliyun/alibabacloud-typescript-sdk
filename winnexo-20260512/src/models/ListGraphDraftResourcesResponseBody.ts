// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGraphDraftResourcesResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The hash of the draft content itself. The value is a 64-character SHA-256 hexadecimal string.
   * 
   * @example
   * e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
   */
  baseContentHash?: string;
  /**
   * @remarks
   * The version number of the active schema on which the draft is based.
   * 
   * @example
   * 1.2.0
   */
  baseSchemaVersion?: string;
  /**
   * @remarks
   * The unique ID of the draft change, which is referenced when revoking or publishing the draft.
   * 
   * This parameter is required.
   * 
   * @example
   * 401001
   */
  draftChangeId?: number;
  /**
   * @remarks
   * The online content hash on which the draft was based when it was saved, which serves as the starting point of the draft. The value is a 64-character SHA-256 hexadecimal string.
   * 
   * @example
   * a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e
   */
  draftContentHash?: string;
  /**
   * @remarks
   * The edit mode. The current implementation is always YAML, which corresponds to sourceType.
   * 
   * @example
   * ADVANCED
   */
  editMode?: string;
  /**
   * @remarks
   * The actual publishing effect relative to the current online state. After a draft is saved, the online graph may have changed, and the operation intent is adjusted based on the current online state.
   * 
   * @example
   * UPDATE
   */
  effectiveOperation?: string;
  /**
   * @remarks
   * The element type. Only text is supported.
   * 
   * This parameter is required.
   * 
   * @example
   * indicator
   */
  elementType?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-09-07T09:00:00+00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The update time in ISO 8601 format.
   * 
   * @example
   * 2026-09-08T10:30:00+00:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * Specifies whether the draft baseline has expired. If the online content hash when the draft was saved is inconsistent with the current active content hash, the value is true, which indicates an ONLINE_CHANGED risk during publishing. Valid values:
   * - true: The draft baseline has expired.
   * - false: The draft baseline has not expired.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  hasOnlineChanged?: boolean;
  /**
   * @remarks
   * The operation type.
   * 
   * @example
   * UPDATE
   */
  operationType?: string;
  /**
   * @remarks
   * The resource name in the agent runtime.
   * 
   * This parameter is required.
   * 
   * @example
   * customer_contract_amount
   */
  resourceName?: string;
  /**
   * @remarks
   * The resource type.
   * 
   * This parameter is required.
   * 
   * @example
   * element
   */
  resourceType?: string;
  /**
   * @remarks
   * The aggregated JSON text of online risks, including risk_code and risk_message. If no risk exists, the value is null.
   * 
   * @example
   * {"risk_code": "ONLINE_CHANGED", "risk_message": "The online content has changed"}
   */
  risk?: string;
  /**
   * @remarks
   * The skill source type.
   * 
   * @example
   * YAML
   */
  sourceType?: string;
  static names(): { [key: string]: string } {
    return {
      baseContentHash: 'baseContentHash',
      baseSchemaVersion: 'baseSchemaVersion',
      draftChangeId: 'draftChangeId',
      draftContentHash: 'draftContentHash',
      editMode: 'editMode',
      effectiveOperation: 'effectiveOperation',
      elementType: 'elementType',
      gmtCreate: 'gmtCreate',
      gmtModified: 'gmtModified',
      hasOnlineChanged: 'hasOnlineChanged',
      operationType: 'operationType',
      resourceName: 'resourceName',
      resourceType: 'resourceType',
      risk: 'risk',
      sourceType: 'sourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      baseContentHash: 'string',
      baseSchemaVersion: 'string',
      draftChangeId: 'number',
      draftContentHash: 'string',
      editMode: 'string',
      effectiveOperation: 'string',
      elementType: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      hasOnlineChanged: 'boolean',
      operationType: 'string',
      resourceName: 'string',
      resourceType: 'string',
      risk: 'string',
      sourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGraphDraftResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of MCP cards.
   */
  items?: ListGraphDraftResourcesResponseBodyItems[];
  /**
   * @remarks
   * The message.
   * 
   * @example
   * ok
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      items: 'items',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      items: { 'type': 'array', 'itemType': ListGraphDraftResourcesResponseBodyItems },
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

