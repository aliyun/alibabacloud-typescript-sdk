// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PreviewAiModelSourceModelEndpointsResponseBodyDataItemsAdded extends $dara.Model {
  /**
   * @remarks
   * The conversion target path. Populated with /v1/chat/completions only during new Messages conversion.
   * 
   * @example
   * /v1/chat/completions
   */
  convertTo?: string;
  /**
   * @remarks
   * The request path added relative to the current declaration of the model card.
   * 
   * @example
   * /v1/messages
   */
  path?: string;
  /**
   * @remarks
   * The client-facing protocol type of the added endpoint.
   * 
   * @example
   * AnthropicCompatible
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      convertTo: 'convertTo',
      path: 'path',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      convertTo: 'string',
      path: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PreviewAiModelSourceModelEndpointsResponseBodyDataItemsAvailablePaths extends $dara.Model {
  /**
   * @remarks
   * The conversion target path. Populated with /v1/chat/completions only during new Messages conversion.
   * 
   * @example
   * /v1/chat/completions
   */
  convertTo?: string;
  /**
   * @remarks
   * The request path supported by the current model and connection.
   * 
   * @example
   * /v1/messages
   */
  path?: string;
  /**
   * @remarks
   * The protocol type used by the client when calling this endpoint.
   * 
   * @example
   * AnthropicCompatible
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      convertTo: 'convertTo',
      path: 'path',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      convertTo: 'string',
      path: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PreviewAiModelSourceModelEndpointsResponseBodyDataItemsReferences extends $dara.Model {
  /**
   * @remarks
   * The ID of the API that references this model card.
   * 
   * @example
   * api-d00000000000000000000
   */
  apiId?: string;
  /**
   * @remarks
   * The ID of the logical model that references this model card.
   * 
   * @example
   * vm-d00000000000000000000
   */
  logicalModelId?: string;
  /**
   * @remarks
   * The ID of the referenced model card from the model source.
   * 
   * @example
   * msc-d00000000000000000000
   */
  modelCardId?: string;
  /**
   * @remarks
   * The ID of the referenced object. When objectType is LogicalModel, the value is the logical model ID.
   * 
   * @example
   * vm-d00000000000000000000
   */
  objectId?: string;
  /**
   * @remarks
   * The object type used to locate new LogicalModel references. Omitted for legacy API references.
   * 
   * @example
   * LogicalModel
   */
  objectType?: string;
  /**
   * @remarks
   * The role of the model card in the reference. SelectedModel indicates a directly selected model, Target indicates the target of a logical model, Fallback indicates a fallback model, and Service indicates a service reference.
   * 
   * @example
   * Target
   */
  role?: string;
  /**
   * @remarks
   * The ID of the publish route entry for the published routing that references this model card.
   * 
   * @example
   * route-d00000000000000000000
   */
  routeId?: string;
  /**
   * @remarks
   * The ID of the corresponding service when the model is referenced through a service.
   * 
   * @example
   * svc-d00000000000000000000
   */
  serviceId?: string;
  /**
   * @remarks
   * The configuration state of the reference. Draft indicates a draft state, and Published indicates a published state.
   * 
   * @example
   * Published
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      apiId: 'apiId',
      logicalModelId: 'logicalModelId',
      modelCardId: 'modelCardId',
      objectId: 'objectId',
      objectType: 'objectType',
      role: 'role',
      routeId: 'routeId',
      serviceId: 'serviceId',
      state: 'state',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiId: 'string',
      logicalModelId: 'string',
      modelCardId: 'string',
      objectId: 'string',
      objectType: 'string',
      role: 'string',
      routeId: 'string',
      serviceId: 'string',
      state: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PreviewAiModelSourceModelEndpointsResponseBodyDataItemsRemoved extends $dara.Model {
  /**
   * @remarks
   * The conversion target path. Populated with /v1/chat/completions only during new Messages conversion.
   * 
   * @example
   * /v1/chat/completions
   */
  convertTo?: string;
  /**
   * @remarks
   * The request path declared in the model card that is no longer available.
   * 
   * @example
   * /v1/messages
   */
  path?: string;
  /**
   * @remarks
   * The client protocol type originally used by the endpoint that is no longer available.
   * 
   * @example
   * AnthropicCompatible
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      convertTo: 'convertTo',
      path: 'path',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      convertTo: 'string',
      path: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PreviewAiModelSourceModelEndpointsResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The candidate endpoints added compared to the current model card.
   */
  added?: PreviewAiModelSourceModelEndpointsResponseBodyDataItemsAdded[];
  /**
   * @remarks
   * The candidate endpoints available for the current model and connection. Only converted endpoints include convertTo.
   */
  availablePaths?: PreviewAiModelSourceModelEndpointsResponseBodyDataItemsAvailablePaths[];
  /**
   * @remarks
   * The basis for capability confirmation after binding the model source. Pass expectedEndpointBasis as is when saving the new declaration. Re-preview if it expires.
   * 
   * @example
   * c3a9ef417bd28e6081f502db7a3649eaf2b804cd93a16f7e48d5b03cb7926ef1
   */
  endpointBasis?: string;
  /**
   * @remarks
   * The endpoint declaration version generated during preview. Version 2 distinguishes between native and converted calls.
   * 
   * @example
   * 2
   */
  endpointSchemaVersion?: number;
  /**
   * @remarks
   * The invocation mode for Messages. native indicates native mode, and convert indicates conversion mode. Omitted when unavailable.
   * 
   * @example
   * convert
   */
  messagesMode?: string;
  /**
   * @remarks
   * Indicates whether a declaration version upgrade or invocation mode change occurred when both the old and new declarations include Messages.
   */
  messagesModeChanged?: boolean;
  /**
   * @remarks
   * The reason why Messages is unavailable or connection information is pending confirmation.
   * 
   * @example
   * messages_binding_unconfirmed
   */
  messagesReason?: string;
  /**
   * @remarks
   * The ID of the existing model card. Omitted when previewing by model name.
   * 
   * @example
   * msc-d00000000000000000000
   */
  modelCardId?: string;
  /**
   * @remarks
   * The name of the model.
   * 
   * @example
   * doubao-seed-2-1-lite-260915
   */
  modelName?: string;
  /**
   * @remarks
   * The API routes that reference this model card and their statuses, used to confirm the impact of changes.
   */
  references?: PreviewAiModelSourceModelEndpointsResponseBodyDataItemsReferences[];
  /**
   * @remarks
   * The endpoints declared in the current model card that are no longer available.
   */
  removed?: PreviewAiModelSourceModelEndpointsResponseBodyDataItemsRemoved[];
  /**
   * @remarks
   * The version number of the existing model card during preview. Used for concurrency validation during updates.
   * 
   * @example
   * 1
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      added: 'added',
      availablePaths: 'availablePaths',
      endpointBasis: 'endpointBasis',
      endpointSchemaVersion: 'endpointSchemaVersion',
      messagesMode: 'messagesMode',
      messagesModeChanged: 'messagesModeChanged',
      messagesReason: 'messagesReason',
      modelCardId: 'modelCardId',
      modelName: 'modelName',
      references: 'references',
      removed: 'removed',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      added: { 'type': 'array', 'itemType': PreviewAiModelSourceModelEndpointsResponseBodyDataItemsAdded },
      availablePaths: { 'type': 'array', 'itemType': PreviewAiModelSourceModelEndpointsResponseBodyDataItemsAvailablePaths },
      endpointBasis: 'string',
      endpointSchemaVersion: 'number',
      messagesMode: 'string',
      messagesModeChanged: 'boolean',
      messagesReason: 'string',
      modelCardId: 'string',
      modelName: 'string',
      references: { 'type': 'array', 'itemType': PreviewAiModelSourceModelEndpointsResponseBodyDataItemsReferences },
      removed: { 'type': 'array', 'itemType': PreviewAiModelSourceModelEndpointsResponseBodyDataItemsRemoved },
      version: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.added)) {
      $dara.Model.validateArray(this.added);
    }
    if(Array.isArray(this.availablePaths)) {
      $dara.Model.validateArray(this.availablePaths);
    }
    if(Array.isArray(this.references)) {
      $dara.Model.validateArray(this.references);
    }
    if(Array.isArray(this.removed)) {
      $dara.Model.validateArray(this.removed);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PreviewAiModelSourceModelEndpointsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether this is a draft preview. Draft results are for display only. Re-preview after binding the model source.
   */
  draft?: boolean;
  /**
   * @remarks
   * The model endpoint preview results returned in the order of the request.
   */
  items?: PreviewAiModelSourceModelEndpointsResponseBodyDataItems[];
  static names(): { [key: string]: string } {
    return {
      draft: 'draft',
      items: 'items',
    };
  }

  static types(): { [key: string]: any } {
    return {
      draft: 'boolean',
      items: { 'type': 'array', 'itemType': PreviewAiModelSourceModelEndpointsResponseBodyDataItems },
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

export class PreviewAiModelSourceModelEndpointsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code for the request.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The preview results. Previewing does not modify model cards or publish APIs.
   */
  data?: PreviewAiModelSourceModelEndpointsResponseBodyData;
  /**
   * @remarks
   * The description of the request processing result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 01234567-89AB-4CDE-8F01-23456789ABCD
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: PreviewAiModelSourceModelEndpointsResponseBodyData,
      message: 'string',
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

