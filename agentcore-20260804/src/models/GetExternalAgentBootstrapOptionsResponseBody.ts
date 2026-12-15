// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetExternalAgentBootstrapOptionsResponseBodyDataNetworkOptions extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the access network is available.
   */
  available?: boolean;
  /**
   * @remarks
   * The access network type. Valid values: INTRANET (internal network) and INTERNET (public network).
   * 
   * @example
   * INTERNET
   */
  networkType?: string;
  /**
   * @remarks
   * The CMS reason code when the network is unavailable.
   * 
   * @example
   * CMS_ENDPOINT_UNAVAILABLE
   */
  unavailableReasonCode?: string;
  static names(): { [key: string]: string } {
    return {
      available: 'available',
      networkType: 'networkType',
      unavailableReasonCode: 'unavailableReasonCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      available: 'boolean',
      networkType: 'string',
      unavailableReasonCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetExternalAgentBootstrapOptionsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the managed agent.
   * 
   * @example
   * agent-1
   */
  agentId?: string;
  /**
   * @remarks
   * The list of available access networks.
   */
  networkOptions?: GetExternalAgentBootstrapOptionsResponseBodyDataNetworkOptions[];
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * ws-1
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      networkOptions: 'networkOptions',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      networkOptions: { 'type': 'array', 'itemType': GetExternalAgentBootstrapOptionsResponseBodyDataNetworkOptions },
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.networkOptions)) {
      $dara.Model.validateArray(this.networkOptions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetExternalAgentBootstrapOptionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. The value is SUCCESS if the request is successful.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The available access network information for the managed agent.
   */
  data?: GetExternalAgentBootstrapOptionsResponseBodyData;
  /**
   * @remarks
   * The HTTP status code. The value is 200 if the request is successful.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The message about the request processing result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1a2b3c4d-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetExternalAgentBootstrapOptionsResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

